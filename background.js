// Smartschool Mod – background service worker (minimaal, vereist door MV3)
// De popup communiceert rechtstreeks met het content script via chrome.tabs.sendMessage.

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    chrome.tabs.create({ url: 'https://codevictorini.github.io/Smartschool-Mod/' });
  }
});
