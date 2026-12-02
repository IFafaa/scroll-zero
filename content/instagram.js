/*
 * Instagram: the Reels tab disappears (instagram.css). A Reel opened from a
 * link (/reel/ID, /reels/ID or /username/reel/ID) plays, but the page is
 * locked and moving on to the next Reel covers the screen. The /reels/ feed
 * is blocked.
 */
(() => {
  'use strict';
  const REEL_PATH = /^\/(?:[\w.]+\/)?reels?\/([A-Za-z0-9_-]+)/;
  const NOT_A_REEL = new Set(['audio']); // /reels/audio/ID is an audio page

  function classify(url) {
    const path = url.pathname;
    if (/^\/reels\/?$/.test(path)) return { type: 'feed' };
    const m = path.match(REEL_PATH);
    if (m && !NOT_A_REEL.has(m[1])) return { type: 'short', id: m[1] };
    return { type: 'other' };
  }

  globalThis.__scrollZero.createEngine({
    key: 'instagram',
    siteName: 'Instagram',
    feedName: 'Reels',
    exitUrl: '/',
    classify,
  });
})();
