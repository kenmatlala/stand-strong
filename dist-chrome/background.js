// ============================================
// CROSS-BROWSER COMPATIBILITY
// ============================================

// Detect browser type
const isFirefox = typeof browser !== "undefined" && browser.runtime;
const browserAPI = isFirefox ? browser : chrome;

console.log(
  "Stand Strong: Initializing...",
  isFirefox ? "Firefox" : "Chromium"
);

// ============================================
// LOAD DEPENDENCIES
// ============================================

// Chromium uses importScripts in service worker
// Firefox loads scripts via manifest
if (typeof importScripts === "function") {
  try {
    importScripts("data/milestones.js", "utils/storage.js", "utils/domain.js");
    console.log("Stand Strong: Dependencies loaded via importScripts");
  } catch (error) {
    console.error("Stand Strong: Error loading scripts:", error);
  }
} else {
  console.log("Stand Strong: Dependencies loaded via manifest");
}

console.log("Stand Strong: Background service worker started");

// ============================================
// STARTUP LISTENERS
// ============================================

// Run once per browser start / install
browserAPI.runtime.onStartup.addListener(dailyStreakCheck);
browserAPI.runtime.onInstalled.addListener(dailyStreakCheck);

// ============================================
// FAST BLOCKING: Check before page loads
// ============================================

browserAPI.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!tab.url || changeInfo.status !== "loading") return;

  // Skip if extension is disabled
  isDisabled((disabled) => {
    if (disabled) return;

    Storage.get("blockedDomains", [], (list) => {
      try {
        const url = new URL(tab.url);
        const domain = normalizeDomain(url.hostname);

        if (list.includes(domain)) {
          console.log(
            "Stand Strong: Blocked domain detected, sending block message"
          );

          // Send message to content script to block immediately
          const sendMessage = isFirefox
            ? browserAPI.tabs.sendMessage(tabId, { action: "BLOCK_SITE" })
            : new Promise((resolve, reject) => {
                browserAPI.tabs.sendMessage(
                  tabId,
                  { action: "BLOCK_SITE" },
                  (response) => {
                    if (browserAPI.runtime.lastError) {
                      reject(browserAPI.runtime.lastError);
                    } else {
                      resolve(response);
                    }
                  }
                );
              });

          sendMessage.catch(() => {
            // If content script not ready yet, redirect directly
            browserAPI.tabs.update(tabId, {
              url: browserAPI.runtime.getURL("ui/blocked.html"),
            });
          });
        }
      } catch (err) {
        // Invalid URL (chrome:// etc)
      }
    });
  });
});

// ============================================
// DAILY STREAK CHECK
// ============================================

function dailyStreakCheck() {
  const today = new Date().toISOString().slice(0, 10);

  Storage.get(
    "streak",
    {
      days: 0,
      milestoneIndex: 0,
      lastIncrementDate: null,
      startDate: today,
    },
    (streak) => {
      Storage.get("lastFailureDate", null, (lastFail) => {
        // Don't increment if already incremented today
        if (streak.lastIncrementDate === today) return;
        // Don't increment if failed today
        if (lastFail === today) return;

        // If this is the first day (no lastIncrementDate), don't increment yet
        // This keeps it at 0 on day 1
        if (streak.lastIncrementDate !== null) {
          streak.days += 1;
        }

        streak.lastIncrementDate = today;

        const milestone = MILESTONES[streak.milestoneIndex];
        if (milestone && streak.days >= milestone.days) {
          Storage.set("pendingCelebration", milestone);
          streak.milestoneIndex += 1;
        }

        Storage.set("streak", streak);
        console.log("Stand Strong: Streak updated to", streak.days, "days");
      });
    }
  );
}

// ============================================
// HELPER FUNCTIONS
// ============================================

// Check if extension is disabled
function isDisabled(callback) {
  Storage.get("extensionDisabled", false, callback);
}
