# Scroll Zero

**English** · [Português (Brasil)](README.pt-BR.md)

A browser extension that gets short videos out of your way: it hides YouTube Shorts and
Instagram's Reels tab, and blocks the TikTok feed.

If someone sends you a link, the video opens and plays normally. You just can't scroll to the
next one.

Works on Chrome, Edge, Brave, Opera (and other Chromium-based browsers) and Firefox.
Collects no data. The interface is available in English, Português (Brasil), Español,
Français, Deutsch, Italiano, Русский, 日本語 and 简体中文.

## What it does

| Site | Feed / tab | Video opened from a link |
|---|---|---|
| **YouTube** | Shorts disappear from home, search, subscriptions, channels, the side menu and the column next to the video. `youtube.com/shorts` goes to the home page. | `/shorts/ID` opens in the regular player (`/watch?v=ID`), which has no endless scroll. |
| **Instagram** | The Reels tab disappears from the menu and from profiles. `instagram.com/reels/` is blocked. | `/reel/ID` plays. The page is locked, and moving on to the next Reel covers the screen with a notice. |
| **TikTok** | The feed (For You, Following, Explore, Friends) is blocked. | `/@user/video/ID` plays. The page is locked, and moving on to the next video covers the screen with a notice. |

Each site has its own switch in the extension's popup. Changes apply right away, even in tabs
that are already open.

### The "linked video" rule

- The first short video you open from a regular page (a link in WhatsApp, a Direct message, a
  profile) is allowed.
- On that page, scrolling, the arrow keys and swiping are locked. The comments still scroll.
- If the site still switches to another short video (through a "next" button, for example),
  the extension pauses it and covers the screen with a notice that has a **Back to the linked
  video** button.
- Went back to a regular page and opened another link? That new video is allowed too.

## Installation

The extension isn't in the stores yet, so installation is manual. It takes about a minute.

### Chrome, Edge, Brave, Opera

1. **Download the extension:** [scroll-zero-main.zip](https://github.com/IFafaa/scroll-zero/archive/refs/heads/main.zip)
   (or, on this page, the green **Code** button → **Download ZIP**).
2. **Unzip it into a folder that will stay where it is**, for example in `Documents`.
   The browser reads the extension straight from that folder: if the folder is deleted or
   moved, the extension stops working.
3. Open the browser's extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
   - Opera: `opera://extensions`
4. Turn on **Developer mode** (top-right corner in Chrome; left-hand menu in Edge).
5. Click **Load unpacked** and pick the unzipped folder, the one that has the `manifest.json`
   file inside (usually `scroll-zero-main`).
6. Optional: click the puzzle-piece icon in the toolbar and pin **Scroll Zero**.

Done. Open YouTube and the Shorts are gone.

> If you use git, you can clone instead of downloading the ZIP:
> `git clone https://github.com/IFafaa/scroll-zero.git`, then load the cloned folder.

### Firefox (128 or newer)

1. Download and unzip the ZIP, as in steps 1 and 2 above.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and pick the `manifest.json` file in the folder.

In regular Firefox, an add-on loaded this way is removed when the browser closes. In Firefox
Developer Edition or Nightly you can keep it installed by turning off signature enforcement in
`about:config` (`xpinstall.signatures.required = false`) and installing the ZIP from
`about:addons`.

### Safari

It doesn't load directly. It has to be converted with Xcode
(`xcrun safari-web-extension-converter`).

## Language

The popup and the on-page notice follow your browser's language. To pick one yourself, open
the extension's popup and choose it under **Language**.

## Updating

Download the ZIP again, replace the files in your old folder with the new ones, and click the
reload button (↻) on the extension in `chrome://extensions`. Then reload your YouTube,
Instagram and TikTok tabs. If you cloned it with git, run `git pull` and reload the same way.

## Privacy

The extension doesn't collect, send or store any of your data. It makes no network requests.
The only thing it saves, inside your own browser, is the position of its switches and your
language choice.

Permissions it asks for:

- **storage**: to remember the switches and the language.
- **Access to youtube.com, instagram.com and tiktok.com**: to hide short videos on those three
  sites. It doesn't run on any other site.

## When a site changes its layout

YouTube, Instagram and TikTok change their HTML often. If a Short or the Reels tab shows up
again, open an [issue](https://github.com/IFafaa/scroll-zero/issues) with a screenshot.
The fix is almost always a new selector in `content/youtube.css` or `content/instagram.css`.

The "next video" lock doesn't depend on the layout: it watches the page address, so it keeps
working even when the look changes.

## Adding a language

1. In `i18n/strings.js`, add the language to `LANGUAGES` and add a block with the same code to
   `STRINGS`, translating every key from the `en` block.
2. In `_locales/`, add a folder using the browser's locale code (for example `pt_BR`) with a
   `messages.json` holding the translated `extDescription`.

## Files

```
manifest.json          Manifest V3, the same for Chromium and Firefox
_locales/              Extension description in each language (browser and stores)
i18n/strings.js        Popup and on-page notice text in each language
content/common.js      Engine: detects URL changes, locks scrolling, shows the notice
content/common.css     Locks scrolling on the video page
content/youtube.js     Sends Shorts to the regular player, hides chips and menu items by text
content/youtube.css    Hides Shorts shelves and items
content/instagram.js   Recognizes /reel/ID, /reels/ID and the /reels/ feed
content/instagram.css  Hides the Reels tab
content/tiktok.js      Recognizes TikTok videos and the feed
popup/                 Per-site switches and language picker
icons/                 Icons
store/                 Store images and listing texts (not part of the extension)
PRIVACY.md             Privacy policy
```

## License

[MIT](LICENSE). You can use, copy, modify and redistribute it.
