// utils/storage.js
// Local-first storage helper for Stand Strong

const Storage = {
  /**
   * Get a value from chrome.storage.local
   * @param {string} key
   * @param {*} fallback
   * @param {function} callback
   */
  get(key, fallback, callback) {
    try {
      chrome.storage.local.get([key], result => {
        if (chrome.runtime.lastError) {
          console.warn("Storage get error:", chrome.runtime.lastError);
          callback(fallback);
          return;
        }
        callback(result[key] !== undefined ? result[key] : fallback);
      });
    } catch (err) {
      console.warn("Storage get exception:", err);
      callback(fallback);
    }
  },

  /**
   * Set a value in chrome.storage.local
   * @param {string} key
   * @param {*} value
   * @param {function=} callback
   */
  set(key, value, callback) {
    try {
      chrome.storage.local.set({ [key]: value }, () => {
        if (chrome.runtime.lastError) {
          console.warn("Storage set error:", chrome.runtime.lastError);
        }
        if (callback) callback();
      });
    } catch (err) {
      console.warn("Storage set exception:", err);
      if (callback) callback();
    }
  },

  /**
   * Remove a key from storage
   * @param {string} key
   * @param {function=} callback
   */
  remove(key, callback) {
    try {
      chrome.storage.local.remove(key, () => {
        if (chrome.runtime.lastError) {
          console.warn("Storage remove error:", chrome.runtime.lastError);
        }
        if (callback) callback();
      });
    } catch (err) {
      console.warn("Storage remove exception:", err);
      if (callback) callback();
    }
  }
};
