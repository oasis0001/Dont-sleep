// Keep Awake Toggle - background service worker (Manifest V3)
// Uses chrome.power to prevent display sleep when enabled.

let isEnabled = false;

function applyPowerState(enabled) {
  if (enabled) {
    chrome.power.requestKeepAwake('display');
  } else {
    chrome.power.releaseKeepAwake();
  }
}

function updateBadge(enabled) {
  if (enabled) {
    chrome.action.setBadgeText({ text: 'ON' });
    chrome.action.setBadgeBackgroundColor({ color: '#2ecc71' }); // green
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
}

function setEnabled(enabled) {
  isEnabled = enabled;
  applyPowerState(enabled);
  updateBadge(enabled);
}

function initializeState() {
  // Restore state from the badge text (persists across service worker restarts).
  chrome.action.getBadgeText({}, (text) => {
    const enabled = text === 'ON';
    setEnabled(enabled);
  });
}

chrome.action.onClicked.addListener(() => {
  setEnabled(!isEnabled);
});

chrome.runtime.onStartup.addListener(initializeState);
chrome.runtime.onInstalled.addListener(initializeState);

// Initialize immediately when the service worker starts.
initializeState();
