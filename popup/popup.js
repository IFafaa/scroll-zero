const api = globalThis.browser ?? globalThis.chrome;
const { LANGUAGES, resolve, t } = globalThis.__scrollZeroI18n;
const DEFAULTS = { youtube: true, instagram: true, tiktok: true, language: 'auto' };

async function loadSettings() {
  try {
    return { ...DEFAULTS, ...(await api.storage.local.get(DEFAULTS)) };
  } catch {
    return { ...DEFAULTS };
  }
}

function save(patch) {
  Promise.resolve()
    .then(() => api.storage.local.set(patch))
    .catch(() => {});
}

function render(preference) {
  const lang = resolve(preference);
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll('[data-i18n]')) {
    el.textContent = t(lang, el.dataset.i18n);
  }
  document.querySelector('#language option[value="auto"]').textContent = t(lang, 'languageAuto');
}

(async () => {
  const settings = await loadSettings();

  const select = document.getElementById('language');
  select.append(new Option('', 'auto'), ...LANGUAGES.map((l) => new Option(l.name, l.code)));
  select.value = settings.language;
  select.addEventListener('change', () => {
    save({ language: select.value });
    render(select.value);
  });

  for (const input of document.querySelectorAll('input[data-key]')) {
    const key = input.dataset.key;
    input.checked = settings[key] !== false;
    input.addEventListener('change', () => save({ [key]: input.checked }));
  }

  render(settings.language);
})();
