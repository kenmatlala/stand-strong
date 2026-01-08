console.log("Stand Strong: Content script loaded");

// ==============================
// IMMEDIATE BLOCKING CHECK
// ==============================
(function immediateCheck() {
  // Don't run on chrome:// or extension pages
  if (
    location.protocol === "chrome:" ||
    location.protocol === "chrome-extension:"
  ) {
    console.log("Stand Strong: Skipping chrome/extension page");
    return;
  }

  // Check if this domain is already blocked
  chrome.storage.local.get("blockedDomains", (data) => {
    const list = data.blockedDomains || [];
    const domain = normalizeDomain(location.hostname);

    if (list.includes(domain)) {
      console.log(
        "Stand Strong: Domain already blocked, redirecting to blocked page"
      );
      // Stop everything and redirect immediately - no questions asked
      window.stop();
      location.replace(chrome.runtime.getURL("ui/blocked.html"));
    }
  });
})();

// ==============================
// LISTEN FOR BLOCK MESSAGE
// ==============================
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "BLOCK_SITE") {
    redirectToBlocked();
  }
});

// ==============================
// CHECK FOR CELEBRATION
// ==============================
chrome.storage.local.get("pendingCelebration", (data) => {
  if (data.pendingCelebration) {
    redirectToCelebration(data.pendingCelebration);
    chrome.storage.local.remove("pendingCelebration");
  }
});

// ==============================
// CHECK FOR EXPLICIT SEARCHES ON GOOGLE
// ==============================
function checkExplicitSearch() {
  console.log("Stand Strong: Checking for explicit search...");

  // Only run on Google
  const hostname = location.hostname.toLowerCase();
  if (!hostname.includes("google.")) {
    return;
  }

  // Only run on search pages
  if (!location.pathname.includes("/search")) {
    return;
  }

  // Get the search query
  const urlParams = new URLSearchParams(location.search);
  const searchQuery = (urlParams.get("q") || "").toLowerCase().trim();

  console.log("Stand Strong: Search query:", searchQuery);

  if (!searchQuery) {
    return;
  }

  // Check if user allowed explicit search in this session
  if (
    sessionStorage.getItem("stand-strong-explicit-search-allowed") === "true"
  ) {
    console.log("Stand Strong: User allowed explicit search in this session");
    return;
  }

  // Check if query contains explicit keywords
  if (!window.PORN_KEYWORDS || !Array.isArray(window.PORN_KEYWORDS)) {
    return;
  }

  const hasExplicitKeyword = window.PORN_KEYWORDS.some((keyword) =>
    searchQuery.includes(keyword)
  );

  if (hasExplicitKeyword) {
    const matchedKeyword = window.PORN_KEYWORDS.find((kw) =>
      searchQuery.includes(kw)
    );
    console.log("Stand Strong: EXPLICIT KEYWORD FOUND:", matchedKeyword);
    console.log("Stand Strong: Showing warning!");
    showExplicitSearchWarning(searchQuery);
  } else {
    console.log("Stand Strong: No explicit keywords");
  }
}

// Run checks at strategic times (SUPER lightweight)
let lastUrl = location.href;

// Initial check
checkExplicitSearch();

// Check after page loads
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", checkExplicitSearch);
} else {
  setTimeout(checkExplicitSearch, 500);
}

// ONLY check when URL changes (very lightweight)
setInterval(() => {
  if (location.href !== lastUrl) {
    console.log("Stand Strong: URL changed, rechecking...");
    lastUrl = location.href;
    checkExplicitSearch();
  }
}, 1000);

// Remove the blockImagesTabClick function - we don't need it anymore

// ==============================
// EXPLICIT SEARCH WARNING
// ==============================
function showExplicitSearchWarning(query) {
  console.log("Stand Strong: Redirecting to explicit search warning page");

  // Redirect to warning page instead of inline HTML
  const warningUrl =
    chrome.runtime.getURL("ui/search-warning.html") +
    `?url=${encodeURIComponent(location.href)}&query=${encodeURIComponent(
      query
    )}`;

  window.stop();
  location.replace(warningUrl);
}

// ==============================
// KEYWORD SCAN
// ==============================
(function scanURL() {
  console.log("Stand Strong: Scanning URL...");

  // Don't run on chrome:// or extension pages
  if (
    location.protocol === "chrome:" ||
    location.protocol === "chrome-extension:"
  ) {
    console.log("Stand Strong: Skipping chrome/extension page");
    return;
  }

  // Check if user allowed explicit search in this session
  if (
    sessionStorage.getItem("stand-strong-explicit-search-allowed") === "true"
  ) {
    console.log("Stand Strong: User allowed explicit search in this session");
    return;
  }

  // Check if user just declined (temporary flag for this session only)
  const sessionKey = "stand-strong-declined-" + location.hostname;
  if (sessionStorage.getItem(sessionKey) === "true") {
    console.log(
      "Stand Strong: User declined this domain in this session, allowing access"
    );
    return; // Allow this time, but don't remove flag (stays until tab closed)
  }

  // Check if PORN_KEYWORDS is loaded and valid
  if (!window.PORN_KEYWORDS || !Array.isArray(window.PORN_KEYWORDS)) {
    console.warn("Stand Strong: PORN_KEYWORDS not loaded");
    return;
  }

  if (!window.PORN_DOMAINS || !Array.isArray(window.PORN_DOMAINS)) {
    console.warn("Stand Strong: PORN_DOMAINS not loaded");
    return;
  }

  const url = location.href.toLowerCase();
  const hostname = location.hostname.toLowerCase();
  const normalizedHost = hostname.replace(/^www\./, "");

  console.log("Stand Strong: Checking hostname:", hostname);

  // WHITELIST CHECK - Never block these domains
  const whitelistedDomains = window.WHITELISTED_DOMAINS || [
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

  for (const whitelistedDomain of whitelistedDomains) {
    if (
      normalizedHost === whitelistedDomain ||
      normalizedHost.endsWith("." + whitelistedDomain)
    ) {
      console.log(
        "Stand Strong: Whitelisted domain detected, skipping:",
        whitelistedDomain
      );
      return; // Don't block whitelisted sites
    }
  }

  // First check against known porn domains
  for (const domain of window.PORN_DOMAINS) {
    if (normalizedHost === domain || normalizedHost.endsWith("." + domain)) {
      console.log("Stand Strong: Known adult site detected:", domain);
      // Show modal
      showConfirmModal();
      return;
    }
  }

  // Then check keywords in URL (but not if whitelisted)
  for (const keyword of window.PORN_KEYWORDS) {
    if (url.includes(keyword)) {
      console.log("Stand Strong: Adult keyword detected:", keyword);
      showConfirmModal();
      return;
    }
  }

  console.log("Stand Strong: No adult content detected");
})();

// ==============================
// CONFIRM MODAL (INLINE)
// ==============================
function showConfirmModal() {
  console.log("Stand Strong: Redirecting to confirmation modal");

  // Redirect to confirm page instead of inline HTML
  const confirmUrl =
    chrome.runtime.getURL("ui/confirm.html") +
    `?url=${encodeURIComponent(location.href)}&domain=${encodeURIComponent(
      location.hostname
    )}`;

  window.stop();
  location.replace(confirmUrl);
}

function attachModalHandlers() {
  const yesBtn = document.getElementById("stand-strong-yes");
  const noBtn = document.getElementById("stand-strong-no");

  if (yesBtn) yesBtn.onclick = () => confirmPorn(true);
  if (noBtn) noBtn.onclick = removeModal;

  console.log("Stand Strong: Modal handlers attached");
}

function confirmPorn(isPorn) {
  console.log("Stand Strong: User confirmed:", isPorn);

  if (!isPorn) {
    // User said no, go back
    history.back();
    return;
  }

  const domain = normalizeDomain(location.hostname);
  console.log("Stand Strong: Blocking domain:", domain);

  chrome.storage.local.get("blockedDomains", (data) => {
    const list = data.blockedDomains || [];

    if (!list.includes(domain)) list.push(domain);

    chrome.storage.local.set(
      {
        blockedDomains: list,
        lastFailureDate: today(),
        streak: {
          days: 0,
          milestoneIndex: 0,
          lastIncrementDate: null,
        },
      },
      () => {
        console.log("Stand Strong: Domain blocked, redirecting...");
        redirectToBlocked();
      }
    );
  });
}

// ==============================
// REDIRECTS (CLEAN UI)
// ==============================
function redirectToBlocked() {
  location.replace(chrome.runtime.getURL("ui/blocked.html"));
}

function redirectToCelebration(milestone) {
  const url =
    chrome.runtime.getURL("ui/celebrate.html") +
    `?label=${encodeURIComponent(milestone.label)}`;

  location.replace(url);
}

// ==============================
// HELPERS
// ==============================
function removeModal() {
  console.log(
    "Stand Strong: User declined, continuing to site (only for this tab session)"
  );

  // Store a per-domain flag that lasts only this tab session
  // When user closes tab or navigates away, flag is gone
  const sessionKey = "stand-strong-declined-" + location.hostname;
  sessionStorage.setItem(sessionKey, "true");

  // Reload the page to show the actual content
  location.reload();
}

function today() {
  return new Date().toISOString().slice(0, 10);
}
