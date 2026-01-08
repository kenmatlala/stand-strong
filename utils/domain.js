// utils/domain.js
// Domain normalization helper

const normalizeDomain = function (hostname) {
  if (!hostname) return "";

  return hostname
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0];
};
