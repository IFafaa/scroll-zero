/*
 * Instagram: a aba Reels some (instagram.css). Um Reel aberto por link
 * (/reel/ID, /reels/ID ou /usuario/reel/ID) toca, mas a página fica travada e
 * ir para o próximo Reel cobre a tela. O feed /reels/ fica bloqueado.
 */
(() => {
  'use strict';
  const REEL_PATH = /^\/(?:[\w.]+\/)?reels?\/([A-Za-z0-9_-]+)/;
  const NOT_A_REEL = new Set(['audio']); // /reels/audio/ID é página de áudio

  function classify(url) {
    const path = url.pathname;
    if (/^\/reels\/?$/.test(path)) return { type: 'feed' };
    const m = path.match(REEL_PATH);
    if (m && !NOT_A_REEL.has(m[1])) return { type: 'short', id: m[1] };
    return { type: 'other' };
  }

  globalThis.__svc.createEngine({
    key: 'instagram',
    siteName: 'Instagram',
    feedName: 'Reels',
    exitUrl: '/',
    classify,
  });
})();
