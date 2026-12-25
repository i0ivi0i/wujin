// Keep existing browser saves under their original keys and origin.
try {
  window.__erLocalStorage = window.localStorage;
} catch (error) {
  console.warn("Local saves unavailable", error);
}
window.__erSetDocumentLanguage = function (language) {
  document.documentElement.lang = language;
};
