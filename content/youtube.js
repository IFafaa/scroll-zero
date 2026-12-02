/*
 * YouTube: Shorts disappear from home, search, subscriptions, channels and
 * menus (youtube.css). A Shorts link (/shorts/ID) opens in the regular player
 * (/watch?v=ID), which plays that video and has no endless scroll to the next.
 */
(() => {
  'use strict';
  const SHORT_PATH = /^\/shorts\/([A-Za-z0-9_-]{6,})/;
  // What YouTube calls Shorts in its own UI ("ショート" in Japanese, "Shorts" elsewhere).
  const SHORTS_LABELS = new Set(['Shorts', 'ショート']);

  function classify(url) {
    const m = url.pathname.match(SHORT_PATH);
    if (m) {
      const t = url.searchParams.get('t');
      return { type: 'other', redirect: `/watch?v=${m[1]}${t ? `&t=${encodeURIComponent(t)}` : ''}` };
    }
    if (/^\/shorts\/?$/.test(url.pathname)) return { type: 'feed', redirect: '/' };
    return { type: 'other' };
  }

  const engine = globalThis.__scrollZero.createEngine({
    key: 'youtube',
    siteName: 'YouTube',
    feedName: 'Shorts',
    exitUrl: '/',
    classify,
  });

  // A click on a Shorts link that slipped past the CSS (description, comment...):
  // go straight to the regular player without loading the Shorts screen at all.
  document.addEventListener(
    'click',
    (e) => {
      if (!engine.isEnabled() || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const link = e.composedPath().find((n) => n instanceof HTMLAnchorElement && n.href.includes('/shorts/'));
      if (!link) return;
      const m = new URL(link.href, location.href).pathname.match(SHORT_PATH);
      if (!m) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      location.assign(`/watch?v=${m[1]}`);
    },
    true,
  );

  // Items that can only be recognized by their text (filter chips, menu entries).
  const TEXT_TARGETS = [
    'yt-chip-cloud-chip-renderer',
    'ytd-guide-entry-renderer',
    'ytd-mini-guide-entry-renderer',
    'yt-tab-shape',
    'ytm-pivot-bar-item-renderer',
  ].join(',');

  function hideByText() {
    if (!engine.isEnabled()) return;
    for (const el of document.querySelectorAll(TEXT_TARGETS)) {
      if (!el.hasAttribute('data-sz-hidden') && SHORTS_LABELS.has(el.textContent.trim())) {
        el.setAttribute('data-sz-hidden', '');
      }
    }
  }

  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    setTimeout(() => {
      pending = false;
      hideByText();
    }, 300);
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
