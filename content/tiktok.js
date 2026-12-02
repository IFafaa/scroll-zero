/*
 * TikTok: o feed (Para Você, Seguindo, Explorar, Amigos) fica bloqueado.
 * Um vídeo aberto por link (/@usuario/video/ID) toca, mas a página fica
 * travada e ir para o próximo vídeo cobre a tela.
 */
(() => {
  'use strict';
  const FEED_PATH = /^\/(?:foryou|following|friends|explore)?\/?$/;
  const VIDEO_PATH = /^\/@[^/]+\/(?:video|photo)\/(\d+)/;

  function classify(url) {
    const path = url.pathname;
    if (FEED_PATH.test(path)) return { type: 'feed' };
    const m = path.match(VIDEO_PATH);
    if (m) return { type: 'short', id: m[1] };
    return { type: 'other' };
  }

  globalThis.__svc.createEngine({
    key: 'tiktok',
    siteName: 'TikTok',
    feedName: 'vídeos do TikTok',
    exitUrl: null, // a home do TikTok é o próprio feed
    classify,
  });
})();
