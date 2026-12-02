/*
 * Scroll Zero — UI strings for the popup and the on-page notice.
 *
 * "$1" is replaced with a site or feed name. Those are brand names
 * (YouTube, Instagram, TikTok, Shorts, Reels) and are never translated.
 *
 * To add a language: add it to LANGUAGES and add a block with the same code
 * to STRINGS. Missing keys fall back to English.
 */
(() => {
  'use strict';
  if (globalThis.__scrollZeroI18n) return;

  const LANGUAGES = [
    { code: 'en', name: 'English' },
    { code: 'pt-BR', name: 'Português (Brasil)' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'it', name: 'Italiano' },
    { code: 'ru', name: 'Русский' },
    { code: 'ja', name: '日本語' },
    { code: 'zh-CN', name: '简体中文' },
  ];

  const STRINGS = {
    en: {
      tagline: "The feed is gone. The linked video plays, the next one doesn't.",
      youtubeTitle: 'YouTube Shorts',
      youtubeDesc: 'Hidden from home, search and menus. Shorts links open in the regular player.',
      instagramTitle: 'Instagram Reels',
      instagramDesc: "Hides the Reels tab. A Reel from a link plays, but you can't scroll to the next.",
      tiktokTitle: 'TikTok',
      tiktokDesc: "Blocks the feed. A video from a link plays, but you can't scroll to the next.",
      language: 'Language',
      languageAuto: 'Automatic',
      footer: 'Changes apply right away, even in open tabs.',
      nextTitle: 'Just the linked video',
      nextText:
        "You opened a short video from a link, so that's the only one you can watch. Moving on to the next one is blocked.",
      backToLinked: 'Back to the linked video',
      leave: 'Leave',
      feedTitle: '$1 feed blocked',
      feedText: 'Videos people send you as links still open normally, one at a time.',
      goHome: 'Go to the $1 home page',
      back: 'Go back',
    },
    'pt-BR': {
      tagline: 'O feed some. O vídeo do link toca, o próximo não.',
      youtubeDesc: 'Some da home, busca e menu. Link de Short abre no player normal.',
      instagramDesc: 'Esconde a aba Reels. Reel de link toca sem rolar para o próximo.',
      tiktokDesc: 'Bloqueia o feed. Vídeo de link toca sem rolar para o próximo.',
      language: 'Idioma',
      languageAuto: 'Automático',
      footer: 'Vale na hora, inclusive nas abas já abertas.',
      nextTitle: 'Só o vídeo do link',
      nextText:
        'Você abriu um vídeo curto por link, então só ele pode ser assistido. Ir para o próximo está bloqueado.',
      backToLinked: 'Voltar ao vídeo do link',
      leave: 'Sair',
      feedTitle: 'Feed de $1 bloqueado',
      feedText: 'Vídeos que mandarem para você por link continuam abrindo normalmente, um de cada vez.',
      goHome: 'Ir para o início do $1',
      back: 'Voltar',
    },
    es: {
      tagline: 'El feed desaparece. El video del enlace se reproduce, el siguiente no.',
      youtubeDesc: 'Desaparecen del inicio, la búsqueda y el menú. Los enlaces de Shorts se abren en el reproductor normal.',
      instagramDesc: 'Oculta la pestaña Reels. Un Reel de un enlace se reproduce, pero no puedes pasar al siguiente.',
      tiktokDesc: 'Bloquea el feed. Un video de un enlace se reproduce, pero no puedes pasar al siguiente.',
      language: 'Idioma',
      languageAuto: 'Automático',
      footer: 'Los cambios se aplican al instante, incluso en las pestañas abiertas.',
      nextTitle: 'Solo el video del enlace',
      nextText:
        'Abriste un video corto desde un enlace, así que solo puedes ver ese. Pasar al siguiente está bloqueado.',
      backToLinked: 'Volver al video del enlace',
      leave: 'Salir',
      feedTitle: 'Feed de $1 bloqueado',
      feedText: 'Los videos que te envíen por enlace se siguen abriendo normalmente, uno a la vez.',
      goHome: 'Ir al inicio de $1',
      back: 'Volver',
    },
    fr: {
      tagline: 'Le fil disparaît. La vidéo du lien se lance, la suivante non.',
      youtubeDesc: "Masqués de l'accueil, de la recherche et du menu. Les liens Shorts s'ouvrent dans le lecteur classique.",
      instagramDesc: "Masque l'onglet Reels. Un Reel ouvert par lien se lance, mais impossible de passer au suivant.",
      tiktokDesc: 'Bloque le fil. Une vidéo ouverte par lien se lance, mais impossible de passer à la suivante.',
      language: 'Langue',
      languageAuto: 'Automatique',
      footer: "Les changements s'appliquent tout de suite, même dans les onglets ouverts.",
      nextTitle: 'Seulement la vidéo du lien',
      nextText:
        'Vous avez ouvert une vidéo courte depuis un lien : vous ne pouvez regarder que celle-ci. Passer à la suivante est bloqué.',
      backToLinked: 'Revenir à la vidéo du lien',
      leave: 'Quitter',
      feedTitle: 'Fil $1 bloqué',
      feedText: "Les vidéos qu'on vous envoie par lien s'ouvrent toujours normalement, une à la fois.",
      goHome: "Aller à l'accueil de $1",
      back: 'Retour',
    },
    de: {
      tagline: 'Der Feed verschwindet. Das verlinkte Video läuft, das nächste nicht.',
      youtubeDesc: 'Verschwinden von Startseite, Suche und Menü. Shorts-Links öffnen sich im normalen Player.',
      instagramDesc: 'Blendet den Reels-Tab aus. Ein verlinktes Reel läuft, aber du kannst nicht zum nächsten wischen.',
      tiktokDesc: 'Blockiert den Feed. Ein verlinktes Video läuft, aber du kannst nicht zum nächsten wischen.',
      language: 'Sprache',
      languageAuto: 'Automatisch',
      footer: 'Änderungen gelten sofort, auch in offenen Tabs.',
      nextTitle: 'Nur das verlinkte Video',
      nextText:
        'Du hast ein kurzes Video über einen Link geöffnet, daher kannst du nur dieses ansehen. Das nächste ist gesperrt.',
      backToLinked: 'Zurück zum verlinkten Video',
      leave: 'Verlassen',
      feedTitle: '$1-Feed blockiert',
      feedText: 'Videos, die man dir als Link schickt, öffnen sich weiterhin normal, eins nach dem anderen.',
      goHome: 'Zur $1-Startseite',
      back: 'Zurück',
    },
    it: {
      tagline: 'Il feed sparisce. Il video del link parte, il successivo no.',
      youtubeDesc: 'Spariscono da home, ricerca e menu. I link agli Shorts si aprono nel player normale.',
      instagramDesc: 'Nasconde la scheda Reels. Un Reel aperto da link parte, ma non puoi passare al successivo.',
      tiktokDesc: 'Blocca il feed. Un video aperto da link parte, ma non puoi passare al successivo.',
      language: 'Lingua',
      languageAuto: 'Automatica',
      footer: 'Le modifiche valgono subito, anche nelle schede già aperte.',
      nextTitle: 'Solo il video del link',
      nextText:
        'Hai aperto un video breve da un link, quindi puoi guardare solo quello. Passare al successivo è bloccato.',
      backToLinked: 'Torna al video del link',
      leave: 'Esci',
      feedTitle: 'Feed di $1 bloccato',
      feedText: 'I video che ti mandano tramite link continuano ad aprirsi normalmente, uno alla volta.',
      goHome: 'Vai alla home di $1',
      back: 'Indietro',
    },
    ru: {
      tagline: 'Ленты больше нет. Видео по ссылке играет, следующее — нет.',
      youtubeDesc: 'Скрыты на главной, в поиске и в меню. Ссылки на Shorts открываются в обычном плеере.',
      instagramDesc: 'Скрывает вкладку Reels. Reel по ссылке воспроизводится, но перейти к следующему нельзя.',
      tiktokDesc: 'Блокирует ленту. Видео по ссылке воспроизводится, но перейти к следующему нельзя.',
      language: 'Язык',
      languageAuto: 'Автоматически',
      footer: 'Изменения применяются сразу, даже в открытых вкладках.',
      nextTitle: 'Только видео по ссылке',
      nextText:
        'Вы открыли короткое видео по ссылке, поэтому смотреть можно только его. Переход к следующему заблокирован.',
      backToLinked: 'Вернуться к видео по ссылке',
      leave: 'Выйти',
      feedTitle: 'Лента $1 заблокирована',
      feedText: 'Видео, которые вам присылают ссылкой, по-прежнему открываются как обычно, по одному.',
      goHome: 'На главную $1',
      back: 'Назад',
    },
    ja: {
      tagline: 'フィードは消えます。リンクの動画は再生され、次の動画は再生されません。',
      youtubeDesc: 'ホーム・検索・メニューから非表示。ショートのリンクは通常のプレーヤーで開きます。',
      instagramDesc: 'リール タブを非表示にします。リンクのリールは再生されますが、次へはスクロールできません。',
      tiktokDesc: 'フィードをブロックします。リンクの動画は再生されますが、次へはスクロールできません。',
      language: '言語',
      languageAuto: '自動',
      footer: '変更はすぐに反映されます。開いているタブにも適用されます。',
      nextTitle: 'リンクの動画だけ',
      nextText:
        'リンクからショート動画を開いたので、見られるのはその動画だけです。次の動画への移動はブロックされています。',
      backToLinked: 'リンクの動画に戻る',
      leave: '退出する',
      feedTitle: '$1 のフィードはブロックされています',
      feedText: 'リンクで送られてきた動画は、これまでどおり 1 本ずつ開けます。',
      goHome: '$1 のホームへ',
      back: '戻る',
    },
    'zh-CN': {
      tagline: '信息流消失了。链接里的视频照常播放，下一个不会。',
      youtubeDesc: '从首页、搜索和菜单中隐藏。Shorts 链接会在普通播放器中打开。',
      instagramDesc: '隐藏 Reels 标签。通过链接打开的 Reel 可以播放，但无法滑到下一个。',
      tiktokDesc: '屏蔽信息流。通过链接打开的视频可以播放，但无法滑到下一个。',
      language: '语言',
      languageAuto: '自动',
      footer: '更改立即生效，包括已打开的标签页。',
      nextTitle: '只能看链接里的视频',
      nextText: '你是通过链接打开这个短视频的，所以只能看这一个。切换到下一个已被阻止。',
      backToLinked: '返回链接里的视频',
      leave: '离开',
      feedTitle: '$1 信息流已屏蔽',
      feedText: '别人通过链接发给你的视频仍会正常打开，一次一个。',
      goHome: '前往 $1 首页',
      back: '返回',
    },
  };

  // "auto" follows the browser language; anything else must be a code from LANGUAGES.
  function resolve(preference) {
    if (preference && preference !== 'auto' && STRINGS[preference]) return preference;
    const candidates = [];
    try {
      candidates.push((globalThis.browser ?? globalThis.chrome)?.i18n?.getUILanguage?.());
    } catch {
      /* no extension i18n API (e.g. a test page) */
    }
    candidates.push(...(navigator.languages || []), navigator.language);
    const codes = Object.keys(STRINGS);
    for (const raw of candidates) {
      if (!raw) continue;
      const tag = raw.replace('_', '-');
      const exact = codes.find((c) => c.toLowerCase() === tag.toLowerCase());
      if (exact) return exact;
      const base = tag.split('-')[0].toLowerCase();
      const sameBase = codes.find((c) => c.split('-')[0].toLowerCase() === base);
      if (sameBase) return sameBase;
    }
    return 'en';
  }

  function t(lang, key, ...args) {
    const text = STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
    return args.reduce((out, arg, i) => out.replaceAll(`$${i + 1}`, arg), text);
  }

  globalThis.__scrollZeroI18n = { LANGUAGES, resolve, t };
})();
