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
  // Don't show twice
  if (document.getElementById("stand-strong-image-warning")) {
    return;
  }

  console.log("Stand Strong: Showing explicit search warning");

  const warningHTML = `
    <!DOCTYPE html>
    <html style="margin: 0; padding: 0; height: 100%; overflow: hidden;">
    <head>
      <meta charset="UTF-8">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          margin: 0;
          padding: 0;
          height: 100vh;
          overflow: hidden;
          font-family: system-ui, -apple-system, sans-serif;
        }
      </style>
    </head>
    <body>
      <div id="stand-strong-image-warning" style="
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.98);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2147483647;
        width: 100vw;
        height: 100vh;
      ">
        <div style="
          background: #020617;
          padding: 2.5rem;
          border-radius: 16px;
          max-width: 500px;
          text-align: center;
          color: #e5e7eb;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        ">
          <div style="
            width: 80px;
            height: 80px;
            background: #dc2626;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.5rem;
            font-size: 3rem;
          ">⚠️</div>
          
          <h2 style="
            color: #eab308;
            margin-bottom: 1rem;
            font-size: 1.75rem;
            font-weight: 600;
            line-height: 1.3;
          ">
            Hold On
          </h2>
          
          <p style="
            margin: 1.5rem 0;
            font-size: 1.1rem;
            line-height: 1.6;
            color: #cbd5e1;
          ">
            You're searching for explicit content in images.
            <br><br>
            <strong style="color: #eab308;">Do you want to continue?</strong>
          </p>
          
          <p style="
            font-size: 0.9rem;
            color: #94a3b8;
            font-style: italic;
            margin-bottom: 1.5rem;
          ">
            "Flee from sexual immorality" — 1 Corinthians 6:18
          </p>
          
          <div style="
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2rem;
          ">
            <button id="stand-strong-image-no" style="
              padding: 0.875rem 2rem;
              border-radius: 10px;
              border: none;
              font-weight: 600;
              cursor: pointer;
              font-size: 1.05rem;
              background: #22c55e;
              color: white;
              transition: all 0.2s;
            " onmouseover="this.style.background='#16a34a'" onmouseout="this.style.background='#22c55e'">
              Go Back
            </button>
            <button id="stand-strong-image-yes" style="
              padding: 0.875rem 2rem;
              border-radius: 10px;
              border: none;
              font-weight: 600;
              cursor: pointer;
              font-size: 1.05rem;
              background: #64748b;
              color: white;
              transition: all 0.2s;
            " onmouseover="this.style.background='#475569'" onmouseout="this.style.background='#64748b'">
              Continue Anyway
            </button>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  // Replace the page content
  document.open();
  document.write(warningHTML);
  document.close();

  // Attach handlers after a moment
  setTimeout(() => {
    const yesBtn = document.getElementById("stand-strong-image-yes");
    const noBtn = document.getElementById("stand-strong-image-no");

    if (noBtn) {
      noBtn.onclick = () => {
        console.log("Stand Strong: User chose to go back from explicit search");
        // Log the decision (optional - for streak tracking)
        chrome.storage.local.get("explicitSearchAttempts", (data) => {
          const attempts = data.explicitSearchAttempts || 0;
          chrome.storage.local.set({ explicitSearchAttempts: attempts + 1 });
        });
        history.back();
      };
    }

    if (yesBtn) {
      yesBtn.onclick = () => {
        console.log(
          "Stand Strong: User chose to continue with explicit search"
        );
        // Log that user chose to continue
        chrome.storage.local.get("explicitSearchContinued", (data) => {
          const continued = data.explicitSearchContinued || 0;
          chrome.storage.local.set({ explicitSearchContinued: continued + 1 });
        });
        // Set session flag so it doesn't ask again in this tab
        sessionStorage.setItem("stand-strong-explicit-search-allowed", "true");
        // Reload to show the search results
        location.reload();
      };
    }
  }, 100);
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
  console.log("Stand Strong: Showing confirmation modal");

  if (document.getElementById("stand-strong-confirm")) {
    console.log("Stand Strong: Modal already exists");
    return;
  }

  // Create a full-page blocking overlay
  const modalHTML = `
    <!DOCTYPE html>
    <html style="margin: 0; padding: 0; height: 100%; overflow: hidden;">
    <head>
      <meta charset="UTF-8">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          margin: 0;
          padding: 0;
          height: 100vh;
          overflow: hidden;
          font-family: system-ui, -apple-system, sans-serif;
        }
      </style>
    </head>
    <body>
      <div id="stand-strong-confirm" style="
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.98);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2147483647;
        width: 100vw;
        height: 100vh;
      ">
        <div style="
          background: #020617;
          padding: 2.5rem;
          border-radius: 16px;
          max-width: 450px;
          text-align: center;
          color: #e5e7eb;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        ">
          <h2 style="
            color: #eab308;
            margin-bottom: 1.5rem;
            font-size: 1.75rem;
            font-weight: 600;
            line-height: 1.3;
          ">
            This site may contain explicit content
          </h2>
          <p style="
            margin: 1.5rem 0;
            font-size: 1.1rem;
            line-height: 1.6;
            color: #cbd5e1;
          ">
            Is this a pornographic site you want to break free from?
          </p>
          <div style="
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2rem;
          ">
            <button id="stand-strong-yes" style="
              padding: 0.875rem 2rem;
              border-radius: 10px;
              border: none;
              font-weight: 600;
              cursor: pointer;
              font-size: 1.05rem;
              background: #dc2626;
              color: white;
              transition: all 0.2s;
            " onmouseover="this.style.background='#b91c1c'" onmouseout="this.style.background='#dc2626'">
              Yes, Block It
            </button>
            <button id="stand-strong-no" style="
              padding: 0.875rem 2rem;
              border-radius: 10px;
              border: none;
              font-weight: 600;
              cursor: pointer;
              font-size: 1.05rem;
              background: #eab308;
              color: #020617;
              transition: all 0.2s;
            " onmouseover="this.style.background='#ca8a04'" onmouseout="this.style.background='#eab308'">
              No, Continue
            </button>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  // Replace the entire page content with the modal
  document.open();
  document.write(modalHTML);
  document.close();

  // Wait a moment for the DOM to be ready, then attach handlers
  setTimeout(() => {
    attachModalHandlers();
  }, 100);

  console.log("Stand Strong: Modal displayed");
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
