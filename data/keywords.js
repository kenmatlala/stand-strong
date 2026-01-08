// data/keywords.js
// Keywords and domains for detecting adult content sites

console.log("Stand Strong: Loading keywords and domains");

// Use self for service worker compatibility, window for content scripts
const globalScope = typeof window !== "undefined" ? window : self;

// Whitelisted domains that should NEVER be blocked (even if they have keywords)
globalScope.WHITELISTED_DOMAINS = [
  "google.com",
  "google.co.za",
  "google.co.uk",
  "bing.com",
  "duckduckgo.com",
  "yahoo.com",
  "wikipedia.org",
  "reddit.com",
  "youtube.com",
  "twitter.com",
  "facebook.com",
  "instagram.com",
];

// Full domain names for exact detection
globalScope.PORN_DOMAINS = [
  "pornhub.com",
  "xvideos.com",
  "xnxx.com",
  "xhamster.com",
  "redtube.com",
  "youporn.com",
  "tube8.com",
  "spankbang.com",
  "eporner.com",
  "txxx.com",
  "porntrex.com",
  "beeg.com",
  "xnxx.tv",
  "pornhd.com",
  "upornia.com",
];

// Keywords for URL scanning
globalScope.PORN_KEYWORDS = [
  "porn",
  "xxx",
  "sex",
  "nude",
  "nsfw",
  "fetish",
  "hentai",
  "onlyfans",
  "hardcore",
  "adult",
  "xvideos",
  "xnxx",
  "xhamster",
  "pornhub",
  "redtube",
  "youporn",
  "spankbang",
  "camgirl",
  "webcam",
  "livecam",
];

console.log(
  "Stand Strong: Loaded",
  globalScope.PORN_DOMAINS.length,
  "domains and",
  globalScope.PORN_KEYWORDS.length,
  "keywords"
);
