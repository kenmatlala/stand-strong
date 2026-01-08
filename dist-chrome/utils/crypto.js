// utils/crypto.js
// Cryptographic helpers (password protection)
// Use self for service worker compatibility, window for content scripts
const globalScope = typeof window !== "undefined" ? window : self;

globalScope.hashPassword = async function (password) {
  if (!password) return null;

  const encoder = new TextEncoder();
  const data = encoder.encode(password);

  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));

  return hashArray.map((byte) => byte.toString(16).padStart(2, "0")).join("");
};

/**
 * Verify password against stored hash
 * @param {string} inputPassword
 * @param {string} storedHash
 * @returns {Promise<boolean>}
 */
globalScope.verifyPassword = async function (inputPassword, storedHash) {
  if (!inputPassword || !storedHash) return false;
  const inputHash = await globalScope.hashPassword(inputPassword);
  return inputHash === storedHash;
};
