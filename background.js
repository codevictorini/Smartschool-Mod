// Smartschool Mod – background service worker (minimaal, vereist door MV3)
// De popup communiceert rechtstreeks met het content script via chrome.tabs.sendMessage.

chrome.runtime.onInstalled.addListener((details) => {
  chrome.runtime.setUninstallURL(
    'https://codevictorini.github.io/portfolio/verwijderfeedback.html?extension=smartschool-mod'
  ).catch((error) => {
    console.warn('De feedbackpagina voor verwijderen kon niet worden ingesteld:', error);
  });

  if (details.reason === 'install') {
    chrome.tabs.create({ url: 'https://codevictorini.github.io/Smartschool-Mod/' });
  }
});
