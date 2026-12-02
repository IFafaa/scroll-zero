# Publishing Scroll Zero

Everything needed to submit Scroll Zero to the Chrome Web Store, Microsoft Edge Add-ons and
Firefox Add-ons (AMO). The same ZIP works in all three.

| Store | Account | Cost | Typical review |
|---|---|---|---|
| [Chrome Web Store](https://chrome.google.com/webstore/devconsole) | Google account | US$ 5, one time | A few days. Host permissions can add an in-depth review. |
| [Microsoft Edge Add-ons](https://partner.microsoft.com/dashboard/microsoftedge/overview) | Microsoft account | Free | Up to 7 business days |
| [Firefox Add-ons](https://addons.mozilla.org/developers/) | Firefox account | Free | Automatic checks first; a human review may follow |

## 1. Build the package

From the repository root, with everything committed:

```sh
git archive --format=zip --output dist/scroll-zero-<version>.zip HEAD manifest.json _locales i18n content popup icons
```

Replace `<version>` with the `version` in `manifest.json`. The ZIP has `manifest.json` at its
root and only the files the extension uses (no README, no store images, no git files).

For every update: bump `version` in `manifest.json`, commit, rebuild the ZIP and upload it as a
new version in each store.

## 2. Images

All in [`store/assets/`](assets/). Screenshots are 24-bit PNG without transparency, as the
Chrome Web Store requires. There is an English set (`-en`) and a Portuguese set (`-pt-BR`)
for the localized listing.

| File | Size | Use |
|---|---|---|
| `store-icon-128.png` | 128×128 (96×96 artwork + padding) | Chrome Web Store icon |
| `logo-300.png` | 300×300 | Edge Add-ons logo |
| `screenshot-1-*.png` | 1280×800 | Popup with the three switches |
| `screenshot-2-*.png` | 1280×800 | The notice shown when you try to move on to the next video |
| `screenshot-3-*.png` | 1280×800 | The 9 interface languages |
| `screenshot-4-*.png` | 1280×800 | No data, no tracking |
| `promo-tile-440x280-*.png` | 440×280 | Small promo tile (Chrome and Edge) |

Firefox uses the icon from the package; upload the same screenshots there if you like.

## 3. Shared texts

### Name

```text
Scroll Zero
```

### Short description

Chrome and Edge take it from the package (`_locales/*/messages.json`), already translated into
9 languages. For Firefox, paste it as the **Summary**:

```text
Hides YouTube Shorts, Instagram Reels and the TikTok feed. A video someone sends you as a link still plays, but you can't scroll on to the next one. No data collected.
```

```text
Esconde os Shorts do YouTube, os Reels do Instagram e o feed do TikTok. O vídeo que te mandarem por link toca normalmente, mas não dá para rolar para o próximo. Não coleta nenhum dado.
```

### Detailed description — English

```text
Scroll Zero gets short-video feeds out of your way without cutting you off from the videos people actually send you.

WHAT IT DOES
• YouTube: Shorts disappear from the home page, search, subscriptions, channels, the side menu and the column next to videos. A Shorts link opens in the regular player, which has no endless scroll.
• Instagram: the Reels tab disappears. A Reel opened from a link plays, but you can't scroll on to the next one.
• TikTok: the feed (For You, Following, Explore) is blocked. A video opened from a link plays, but you can't scroll on to the next one.

THE "LINKED VIDEO" RULE
The first short video you open from a regular page (a chat, a message, a profile) plays normally. On that page, scrolling, the arrow keys and swiping are locked; comments still scroll. If the site still tries to move you on to another short video, Scroll Zero pauses it and shows a notice with a button that takes you back to your video.

ALSO
• One switch per site, applied instantly, even in tabs that are already open.
• Interface in English, Português (Brasil), Español, Français, Deutsch, Italiano, Русский, 日本語 and 简体中文.
• No data collected, no network requests, no account. It runs only on YouTube, Instagram and TikTok.
• Open source (MIT): https://github.com/IFafaa/scroll-zero

Scroll Zero is not affiliated with YouTube, Google, Instagram, Meta or TikTok.
```

### Detailed description — Português (Brasil)

```text
O Scroll Zero tira os feeds de vídeos curtos da sua frente, sem te impedir de ver os vídeos que as pessoas te mandam.

O QUE ELE FAZ
• YouTube: os Shorts somem da página inicial, da busca, das inscrições, dos canais, do menu lateral e da coluna ao lado dos vídeos. Um link de Short abre no player normal, que não tem rolagem infinita.
• Instagram: a aba Reels some. Um Reel aberto por link toca, mas não dá para rolar para o próximo.
• TikTok: o feed (Para Você, Seguindo, Explorar) fica bloqueado. Um vídeo aberto por link toca, mas não dá para rolar para o próximo.

A REGRA DO "VÍDEO DO LINK"
O primeiro vídeo curto que você abre a partir de uma página normal (uma conversa, uma mensagem, um perfil) toca normalmente. Nessa página, a rolagem, as setas do teclado e o gesto de arrastar ficam travados; os comentários continuam rolando. Se mesmo assim o site tentar te levar para outro vídeo curto, o Scroll Zero pausa o vídeo e mostra um aviso com um botão para voltar ao seu vídeo.

E MAIS
• Um interruptor por site, que vale na hora, inclusive nas abas já abertas.
• Interface em English, Português (Brasil), Español, Français, Deutsch, Italiano, Русский, 日本語 e 简体中文.
• Não coleta nenhum dado, não faz requisições de rede e não precisa de conta. Roda só no YouTube, Instagram e TikTok.
• Código aberto (MIT): https://github.com/IFafaa/scroll-zero

O Scroll Zero não tem vínculo com YouTube, Google, Instagram, Meta ou TikTok.
```

### Links

| Field | Value |
|---|---|
| Homepage / website | `https://github.com/IFafaa/scroll-zero` |
| Support | `https://github.com/IFafaa/scroll-zero/issues` |
| Privacy policy | `https://github.com/IFafaa/scroll-zero/blob/main/PRIVACY.md` |

### Notes for the reviewer

Edge calls this **Notes for certification**; Firefox calls it **Notes to Reviewer**.

```text
No account or setup needed for YouTube.

How to test:
1. Open https://www.youtube.com/results?search_query=music — the Shorts shelves and the "Shorts" filter chip are hidden; regular videos still show.
2. Open any https://www.youtube.com/shorts/<id> link — it opens as https://www.youtube.com/watch?v=<id>.
3. On instagram.com (login required), the Reels tab is hidden. Opening a /reel/<id> link plays that Reel; scrolling to the next one is blocked and a notice appears.
4. On tiktok.com, the home feed shows a "feed blocked" notice; a /@user/video/<id> link plays, and moving on to the next video shows a notice.
5. The toolbar popup has one switch per site and a language picker.

The extension makes no network requests and collects no data. Source: https://github.com/IFafaa/scroll-zero
```

## 4. Chrome Web Store

Developer Dashboard → **Add new item** → upload the ZIP.

**Store listing**

- Description: the English detailed description above.
- Category: **Lifestyle → Well-being** (or **Productivity → Tools**).
- Language: **English**. Then add **Portuguese (Brazil)** as an extra language and paste the
  Portuguese description and the `-pt-BR` images there.
- Store icon: `store-icon-128.png`.
- Screenshots: `screenshot-1-en.png` to `screenshot-4-en.png`.
- Small promo tile: `promo-tile-440x280-en.png`.
- Homepage URL and Support URL: see **Links**. Leave **Official URL** empty (it requires a
  verified domain).
- Mature content: **No**.

**Privacy practices**

- Single purpose:

  ```text
  Scroll Zero stops endless short-video feeds: it hides YouTube Shorts, Instagram Reels and the TikTok feed, and keeps a short video opened from a link from scrolling on to the next one.
  ```

- Justification for `storage`:

  ```text
  Saves, locally in the browser, the on/off switch for each site and the interface language the user picked.
  ```

- Justification for host permissions (youtube.com, instagram.com, tiktok.com, used by content
  scripts):

  ```text
  Content scripts run only on these three sites, to hide short-video feeds and lock scrolling on short-video pages. Nothing from these pages is collected or sent anywhere.
  ```

- Are you using remote code? **No, I am not using remote code.**
- Data usage: check **none** of the data types, then tick the three certifications (not sold to
  third parties, not used for unrelated purposes, not used for creditworthiness or lending).
- Privacy policy URL: see **Links**.

**Distribution**

- Payments: **Free**. Visibility: **Public**. Regions: **All regions**.

Then **Submit for review**.

## 5. Microsoft Edge Add-ons

Partner Center → **Create new extension** → upload the ZIP.

- **Availability:** Public, all markets.
- **Properties:**
  - Category: **Productivity**.
  - "Does your extension access, collect, or transmit personal information?" **No**.
  - Privacy policy URL, website and support: see **Links**.
  - Mature content: **No**.
- **Store listings:** add **English** and **Portuguese (Brazil)**. For each one:
  - Description: the detailed description in that language.
  - Extension Store logo: `logo-300.png`.
  - Small promotional tile: `promo-tile-440x280-<lang>.png`.
  - Screenshots: `screenshot-1-<lang>.png` to `screenshot-4-<lang>.png`.
  - Search terms (up to 7):

    ```text
    shorts blocker, reels blocker, tiktok blocker, short videos, doomscrolling, focus, digital wellbeing
    ```

- **Submit:** paste **Notes for the reviewer** into **Notes for certification**.

## 6. Firefox Add-ons (AMO)

Developer Hub → **Submit a New Add-on** → **On this site** → upload the ZIP.

- Compatibility: **Firefox for desktop**.
- Source code: **No** (the code is not minified, bundled or transpiled).
- Name: `Scroll Zero`. Add-on URL: `scroll-zero`.
- Summary: the English short description above (250 characters max).
- Description: the English detailed description above.
- Categories: **Social & Communication** and **Photos, Music & Videos**.
- Support website: the issues link. License: **MIT License**.
- Privacy policy: AMO asks for the text itself; paste the contents of
  [`PRIVACY.md`](../PRIVACY.md).
- Notes to Reviewer: paste **Notes for the reviewer**.

The validator may warn that `data_collection_permissions` needs Firefox 140 while the manifest
says 128. It is only a warning. To silence it, raise `strict_min_version` to `140.0`.

## After it's live

Add the store links to the **Installation** section of `README.md` and `README.pt-BR.md`, so
people can install with one click instead of loading the folder by hand.
