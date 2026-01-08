// utils/browser-polyfill.js
// Cross-browser compatibility layer

/**
 * Unified browser API that works across Chrome, Firefox, Edge, Brave, Opera
 * Automatically detects the correct API and provides consistent interface
 */

(function () {
  "use strict";

  // Check if we're in a browser extension environment
  if (typeof window === "undefined" && typeof self === "undefined") {
    return;
  }

  const globalScope = typeof window !== "undefined" ? window : self;

  // If browser API already exists (Firefox), use it
  if (
    typeof globalScope.browser !== "undefined" &&
    globalScope.browser.runtime
  ) {
    globalScope.browserAPI = globalScope.browser;
    console.log("Stand Strong: Using Firefox browser API");
    return;
  }

  // If chrome API exists (Chrome, Brave, Edge, Opera), wrap it with Promises
  if (typeof globalScope.chrome !== "undefined" && globalScope.chrome.runtime) {
    console.log("Stand Strong: Using Chrome API with Promise wrapper");

    // Create a promisified version of chrome API
    const browserAPI = {
      runtime: globalScope.chrome.runtime,
      tabs: globalScope.chrome.tabs,
      storage: {
        local: {
          get: (keys) => {
            return new Promise((resolve, reject) => {
              globalScope.chrome.storage.local.get(keys, (result) => {
                if (globalScope.chrome.runtime.lastError) {
                  reject(globalScope.chrome.runtime.lastError);
                } else {
                  resolve(result);
                }
              });
            });
          },
          set: (items) => {
            return new Promise((resolve, reject) => {
              globalScope.chrome.storage.local.set(items, () => {
                if (globalScope.chrome.runtime.lastError) {
                  reject(globalScope.chrome.runtime.lastError);
                } else {
                  resolve();
                }
              });
            });
          },
          remove: (keys) => {
            return new Promise((resolve, reject) => {
              globalScope.chrome.storage.local.remove(keys, () => {
                if (globalScope.chrome.runtime.lastError) {
                  reject(globalScope.chrome.runtime.lastError);
                } else {
                  resolve();
                }
              });
            });
          },
        },
      },
    };

    globalScope.browserAPI = browserAPI;

    // Also keep chrome API for backward compatibility
    globalScope.browser = globalScope.chrome;
    return;
  }

  console.warn("Stand Strong: No browser extension API found");
})();

// Export for use in other modules if needed
if (typeof module !== "undefined" && module.exports) {
  module.exports = (typeof window !== "undefined" ? window : self).browserAPI;
}
