const api = globalThis.browser ?? globalThis.chrome;
const DEFAULTS = { youtube: true, instagram: true, tiktok: true };

(async () => {
  const settings = await api.storage.local.get(DEFAULTS);
  for (const input of document.querySelectorAll('input[data-key]')) {
    const key = input.dataset.key;
    input.checked = settings[key] !== false;
    input.addEventListener('change', () => api.storage.local.set({ [key]: input.checked }));
  }
})();
