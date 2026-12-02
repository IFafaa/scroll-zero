/*
 * TikTok: the feed (For You, Following, Explore, Friends) is blocked.
 * A video opened from a link (/@user/video/ID) plays, but the page is locked
 * and moving on to the next video covers the screen.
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

  globalThis.__scrollZero.createEngine({
    key: 'tiktok',
    siteName: 'TikTok',
    feedName: 'TikTok',
    exitUrl: null, // TikTok's home page is the feed itself
    classify,
  });
})();
