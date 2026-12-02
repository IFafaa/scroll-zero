/*
 * Scroll Zero — motor compartilhado pelos três sites.
 *
 * Cada site informa como classificar a URL atual:
 *   { type: 'short', id }  -> página de UM vídeo curto (Reel, vídeo do TikTok...)
 *   { type: 'feed' }       -> feed infinito de vídeos curtos
 *   { type: 'other' }      -> qualquer outra página
 *   + `redirect` opcional  -> manda o navegador para outra URL (ex.: Shorts -> player normal)
 *
 * Regra do "vídeo do link": o primeiro vídeo curto aberto a partir de uma
 * página normal (ou num carregamento novo, vindo de um link) pode ser assistido.
 * Nessa página a rolagem fica travada. Se mesmo assim a URL mudar dele para
 * OUTRO vídeo curto sem passar por uma página normal, isso é "ir para o
 * próximo": a extensão pausa tudo e cobre a tela com um aviso.
 */
(() => {
  'use strict';
  if (globalThis.__svc) return;

  const api = globalThis.browser ?? globalThis.chrome;
  const DEFAULTS = Object.freeze({ youtube: true, instagram: true, tiktok: true });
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
      /* sem API de storage: fica com o padrão */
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

  // Sobe a partir do alvo do gesto até o primeiro container que rola de verdade.
  // Se ele contém um <video>, rolar ali troca de vídeo (é o feed): bloqueia.
  // Se não contém (comentários, descrição), deixa rolar normalmente.
  // Sem container rolável no caminho = rolagem da página inteira: bloqueia.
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
    // Nome de elemento próprio + Shadow DOM: o CSS do site não alcança o aviso.
    const host = document.createElement('svc-overlay');
    host.style.cssText =
      'all: initial !important; display: block !important; position: fixed !important;' +
      'inset: 0 !important; z-index: 2147483647 !important;';
    const shadow = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = OVERLAY_CSS;
    const title = h('h1', { id: 'svc-title' });
    const text = h('p');
    const actions = h('div', { class: 'actions' });
    const card = h('div', { class: 'card' }, h('div', { class: 'brand' }, 'Scroll Zero'), title, text, actions);
    shadow.append(style, h('div', { class: 'backdrop', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'svc-title' }, card));
    return { host, title, text, actions };
  }

  function pauseAllMedia() {
    document.querySelectorAll('video, audio').forEach((m) => {
      try {
        m.pause();
      } catch {
        /* ignora */
      }
    });
  }

  function createEngine(cfg) {
    const root = document.documentElement;
    const onClass = `svc-on-${cfg.key}`;
    let enabled = true;
    let ready = false;
    let lastHref = '';
    let prevType = null; // tipo da página anterior nesta aba (null = carregamento novo)
    let allowed = null; // { id, url } do vídeo que veio pelo link
    let mode = 'idle'; // 'idle' | 'locked' | 'blocked'
    let blockKind = null; // 'next' | 'feed'
    let overlay = null;
    let redirectingTo = null;

    // Assume ligado até ler as configurações, para o CSS já esconder tudo sem piscar.
    root.classList.add(onClass);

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
      root.classList.toggle('svc-locked', next !== 'idle');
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
      if (blockKind === 'feed') {
        const buttons = [];
        if (cfg.exitUrl) buttons.push({ label: `Ir para o início do ${cfg.siteName}`, run: go(cfg.exitUrl) });
        if (history.length > 1) buttons.push({ label: 'Voltar', run: () => history.back() });
        return {
          title: `Feed de ${cfg.feedName} bloqueado`,
          text: 'Vídeos que mandarem para você por link continuam abrindo normalmente, um de cada vez.',
          buttons,
        };
      }
      const buttons = [];
      if (allowed) buttons.push({ label: 'Voltar ao vídeo do link', run: go(allowed.url) });
      if (cfg.exitUrl) buttons.push({ label: 'Sair', run: go(cfg.exitUrl) });
      return {
        title: 'Só o vídeo do link',
        text: 'Você abriu um vídeo curto por link, então só ele pode ser assistido. Ir para o próximo está bloqueado.',
        buttons,
      };
    }

    function mountOverlay() {
      (document.body || root).appendChild(overlay.host);
    }

    function showOverlay() {
      if (!overlay) overlay = createOverlay();
      const { title, text, buttons } = overlayContent();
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

    // ---- gestos de rolagem -------------------------------------------------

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
        // Com o aviso na tela, o teclado só serve para os botões dele.
        if (fromOverlay(e)) e.stopImmediatePropagation();
        else if (!/^F\d{1,2}$/.test(e.key)) stop(e);
        return;
      }
      if (SCROLL_KEYS.has(e.key) && !isEditable(realTarget(e))) stop(e);
    }

    // Registrados em document_start, na fase de captura da window: rodam antes
    // de qualquer listener do site.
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

    // ---- detecção de troca de URL (os três sites são SPA) -------------------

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
      /* Navigation API indisponível: o polling cobre */
    }

    // ---- configurações -------------------------------------------------------

    const apply = (settings) => {
      enabled = settings[cfg.key] !== false;
      root.classList.toggle(onClass, enabled);
    };
    loadSettings().then((s) => {
      apply(s);
      ready = true;
      evaluate();
    });
    onSettingsChanged(async () => {
      const before = enabled;
      apply(await loadSettings());
      if (ready && enabled !== before) evaluate();
    });

    return {
      isEnabled: () => enabled,
      get mode() {
        return mode;
      },
    };
  }

  globalThis.__svc = { createEngine };
})();
