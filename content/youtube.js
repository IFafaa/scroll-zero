/*
 * YouTube: os Shorts somem da home, busca, inscrições, canal e menu (youtube.css).
 * Um link de Short (/shorts/ID) abre no player normal (/watch?v=ID), que toca
 * aquele vídeo e não tem rolagem infinita para o próximo Short.
 */
(() => {
  'use strict';
  const SHORT_PATH = /^\/shorts\/([A-Za-z0-9_-]{6,})/;

  function classify(url) {
    const m = url.pathname.match(SHORT_PATH);
    if (m) {
      const t = url.searchParams.get('t');
      return { type: 'other', redirect: `/watch?v=${m[1]}${t ? `&t=${encodeURIComponent(t)}` : ''}` };
    }
    if (/^\/shorts\/?$/.test(url.pathname)) return { type: 'feed', redirect: '/' };
    return { type: 'other' };
  }

  const engine = globalThis.__svc.createEngine({
    key: 'youtube',
    siteName: 'YouTube',
    feedName: 'Shorts',
    exitUrl: '/',
    classify,
  });

  // Clique num link de Short que escapou do CSS (descrição, comentário...):
  // vai direto para o player normal, sem nem carregar a tela de Shorts.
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

  // Itens que só dá para reconhecer pelo texto (chips de filtro, entradas de menu).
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
      if (!el.hasAttribute('data-svc-hidden') && el.textContent.trim() === 'Shorts') {
        el.setAttribute('data-svc-hidden', '');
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
