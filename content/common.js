/*
 * Scroll Zero — engine shared by the three sites.
 *
 * Each site tells the engine how to classify the current URL:
 *   { type: 'short', id }  -> page of ONE short video (a Reel, a TikTok video...)
 *   { type: 'feed' }       -> endless feed of short videos
 *   { type: 'other' }      -> any other page
 *   + optional `redirect`  -> send the browser to another URL (e.g. Shorts -> regular player)
 *
 * The "linked video" rule: the first short video opened from a regular page
 * (or on a fresh page load, i.e. from a link) may be watched. On that page
 * scrolling is locked. If the URL still changes from it to ANOTHER short video
 * without going through a regular page, that is "moving on to the next one":
 * the engine pauses everything and covers the screen with a notice.
 */
(() => {
  'use strict';
  if (globalThis.__scrollZero) return;

  const api = globalThis.browser ?? globalThis.chrome;
  const i18n = globalThis.__scrollZeroI18n;
  const DEFAULTS = Object.freeze({ youtube: true, instagram: true, tiktok: true, language: 'auto' });
  const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End']);
  const POLL_MS = 200;

  async function loadSettings() {
    try {
      return { ...DEFAULTS, ...(await api.storage.local.get(DEFAULTS)) };
    } catch {
      return { ...DEFAULTS };
    }
  }

  function onSettingsChanged(cb) {
    try {
      api.storage.onChanged.addListener((_changes, area) => {
        if (area === 'local') cb();
      });
    } catch {
      /* no storage API: keep the defaults */
    }
  }

  function isEditable(el) {
    return (
      el instanceof Element &&
      !!el.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="textbox"]')
    );
  }

  function parentAcrossShadow(el) {
    if (el.parentElement) return el.parentElement;
    const root = el.getRootNode();
    return root instanceof ShadowRoot ? root.host : null;
  }

  // Walk up from the gesture target to the first container that actually scrolls.
  // If it holds a <video>, scrolling it switches videos (it's the feed): block.
  // If it doesn't (comments, description), let it scroll.
  // No scrollable container on the way = the whole page scrolls: block.
  function scrollsTheFeed(target) {
    let el = target instanceof Element ? target : null;
    while (el && el !== document.body && el !== document.documentElement) {
      const { overflowY } = getComputedStyle(el);
      const scrollable = overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay';
      if (scrollable && el.scrollHeight > el.clientHeight + 1) {
        return el.querySelector('video') !== null;
      }
      el = parentAcrossShadow(el);
    }
    return true;
  }

  // Builds elements without innerHTML: YouTube enforces Trusted Types.
  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.append(...children);
    return el;
  }

  const OVERLAY_CSS = `
    .backdrop {
      position: fixed; inset: 0; display: grid; place-items: center; padding: 24px;
      background: rgba(10, 10, 12, 0.95);
      -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      color: #f4f4f5; box-sizing: border-box;
    }
    .card { max-width: 420px; text-align: center; }
    .brand {
      margin: 0 0 14px; font-size: 11px; font-weight: 600;
      letter-spacing: 0.14em; text-transform: uppercase; color: #a1a1aa;
    }
    h1 { margin: 0 0 10px; font-size: 24px; line-height: 1.25; font-weight: 650; }
    p { margin: 0 0 24px; font-size: 15px; line-height: 1.55; color: #d4d4d8; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
    button {
      font: inherit; font-size: 14px; font-weight: 600; cursor: pointer;
      padding: 10px 18px; border-radius: 999px; border: 1px solid transparent;
    }
    .primary { background: #fafafa; color: #18181b; }
    .primary:hover { background: #e4e4e7; }
    .secondary { background: transparent; color: #f4f4f5; border-color: #52525b; }
    .secondary:hover { border-color: #a1a1aa; }
    button:focus-visible { outline: 2px solid #60a5fa; outline-offset: 2px; }
  `;

  function createOverlay() {
    // Own element name + Shadow DOM: the site's CSS can't reach the notice.
    const host = document.createElement('scroll-zero-overlay');
    host.style.cssText =
      'all: initial !important; display: block !important; position: fixed !important;' +
      'inset: 0 !important; z-index: 2147483647 !important;';
    const shadow = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = OVERLAY_CSS;
    const title = h('h1', { id: 'sz-title' });
    const text = h('p');
    const actions = h('div', { class: 'actions' });
    const card = h('div', { class: 'card' }, h('div', { class: 'brand' }, 'Scroll Zero'), title, text, actions);
    shadow.append(
      style,
      h('div', { class: 'backdrop', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'sz-title' }, card),
    );
    return { host, title, text, actions };
  }

  function pauseAllMedia() {
    document.querySelectorAll('video, audio').forEach((m) => {
      try {
        m.pause();
      } catch {
        /* ignore */
      }
    });
  }

  function createEngine(cfg) {
    const root = document.documentElement;
    const onClass = `sz-on-${cfg.key}`;
    let enabled = true;
    let language = 'auto';
    let ready = false;
    let lastHref = '';
    let prevType = null; // type of the previous page in this tab (null = fresh load)
    let allowed = null; // { id, url } of the video that came from a link
    let mode = 'idle'; // 'idle' | 'locked' | 'blocked'
    let blockKind = null; // 'next' | 'feed'
    let overlay = null;
    let redirectingTo = null;

    // Assume enabled until settings load, so the CSS hides everything without a flash.
    root.classList.add(onClass);

    const t = (key, ...args) => i18n.t(i18n.resolve(language), key, ...args);

    function classifyNow() {
      try {
        return cfg.classify(new URL(location.href)) || { type: 'other' };
      } catch {
        return { type: 'other' };
      }
    }

    function evaluate() {
      lastHref = location.href;
      if (!enabled) {
        allowed = null;
        prevType = null;
        setMode('idle');
        return;
      }
      const info = classifyNow();
      if (info.redirect) {
        const target = new URL(info.redirect, location.href).href;
        if (target !== location.href && target !== redirectingTo) {
          redirectingTo = target;
          location.replace(target);
        }
        return;
      }
      if (info.type === 'short') {
        if (allowed && allowed.id === info.id) {
          setMode('locked');
        } else if (prevType === null || prevType === 'other') {
          allowed = { id: info.id, url: location.href };
          setMode('locked');
        } else {
          setMode('blocked', 'next');
        }
      } else if (info.type === 'feed') {
        setMode('blocked', 'feed');
      } else {
        allowed = null;
        setMode('idle');
      }
      prevType = info.type;
    }

    function setMode(next, kind = null) {
      mode = next;
      root.classList.toggle('sz-locked', next !== 'idle');
      if (next === 'blocked') {
        blockKind = kind;
        showOverlay();
        pauseAllMedia();
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      } else {
        blockKind = null;
        if (overlay) overlay.host.remove();
      }
    }

    function overlayContent() {
      const go = (url) => () => location.assign(url);
      const buttons = [];
      if (blockKind === 'feed') {
        if (cfg.exitUrl) buttons.push({ label: t('goHome', cfg.siteName), run: go(cfg.exitUrl) });
        if (history.length > 1) buttons.push({ label: t('back'), run: () => history.back() });
        return { title: t('feedTitle', cfg.feedName), text: t('feedText'), buttons };
      }
      if (allowed) buttons.push({ label: t('backToLinked'), run: go(allowed.url) });
      if (cfg.exitUrl) buttons.push({ label: t('leave'), run: go(cfg.exitUrl) });
      return { title: t('nextTitle'), text: t('nextText'), buttons };
    }

    function mountOverlay() {
      (document.body || root).appendChild(overlay.host);
    }

    function showOverlay() {
      if (!overlay) overlay = createOverlay();
      const { title, text, buttons } = overlayContent();
      overlay.host.setAttribute('lang', i18n.resolve(language));
      overlay.title.textContent = title;
      overlay.text.textContent = text;
      overlay.actions.replaceChildren(
        ...buttons.map((b, i) => {
          const btn = h('button', { type: 'button', class: i === 0 ? 'primary' : 'secondary' }, b.label);
          btn.addEventListener('click', b.run);
          return btn;
        }),
      );
      if (!overlay.host.isConnected) mountOverlay();
      overlay.actions.querySelector('button')?.focus({ preventScroll: true });
    }

    // ---- scroll gestures -----------------------------------------------------

    const realTarget = (e) => e.composedPath()[0] || e.target;
    const fromOverlay = (e) => !!overlay && e.composedPath().includes(overlay.host);
    function stop(e) {
      if (e.cancelable) e.preventDefault();
      e.stopImmediatePropagation();
    }

    function onScrollGesture(e) {
      if (mode === 'blocked') return stop(e);
      if (mode === 'locked' && scrollsTheFeed(realTarget(e))) stop(e);
    }

    function onKeyDown(e) {
      if (mode === 'idle' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (mode === 'blocked') {
        // While the notice is up, the keyboard only drives its buttons.
        if (fromOverlay(e)) e.stopImmediatePropagation();
        else if (!/^F\d{1,2}$/.test(e.key)) stop(e);
        return;
      }
      if (SCROLL_KEYS.has(e.key) && !isEditable(realTarget(e))) stop(e);
    }

    // Registered at document_start, in the window's capture phase: they run
    // before any of the site's own listeners.
    window.addEventListener('wheel', onScrollGesture, { capture: true, passive: false });
    window.addEventListener('touchmove', onScrollGesture, { capture: true, passive: false });
    window.addEventListener('keydown', onKeyDown, true);
    document.addEventListener(
      'play',
      (e) => {
        if (mode === 'blocked' && e.target instanceof HTMLMediaElement) e.target.pause();
      },
      true,
    );

    // ---- URL change detection (all three sites are SPAs) ---------------------

    const onMaybeNavigated = () => {
      if (ready && location.href !== lastHref) evaluate();
    };
    setInterval(() => {
      onMaybeNavigated();
      if (mode === 'blocked' && overlay && !overlay.host.isConnected) mountOverlay();
    }, POLL_MS);
    window.addEventListener('popstate', onMaybeNavigated);
    try {
      globalThis.navigation?.addEventListener('currententrychange', onMaybeNavigated);
    } catch {
      /* no Navigation API: polling covers it */
    }

    // ---- settings ------------------------------------------------------------

    const apply = (settings) => {
      enabled = settings[cfg.key] !== false;
      language = settings.language || 'auto';
      root.classList.toggle(onClass, enabled);
    };
    loadSettings().then((s) => {
      apply(s);
      ready = true;
      evaluate();
    });
    onSettingsChanged(async () => {
      const wasEnabled = enabled;
      const oldLanguage = language;
      apply(await loadSettings());
      if (!ready) return;
      if (enabled !== wasEnabled) evaluate();
      else if (language !== oldLanguage && mode === 'blocked') showOverlay();
    });

    return {
      isEnabled: () => enabled,
      get mode() {
        return mode;
      },
    };
  }

  globalThis.__scrollZero = { createEngine };
})();
