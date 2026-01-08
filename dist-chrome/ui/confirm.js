// ui/confirm.js
// Handles confirmation modal logic for suspected explicit sites

(function () {
  const yesBtn = document.getElementById("yes");
  const noBtn = document.getElementById("no");

  if (!yesBtn || !noBtn) {
    console.error("Stand Strong: confirm buttons not found");
    return;
  }

  // Helper: get current tab domain via message to background
  function requestCurrentDomain(callback) {
    chrome.runtime.sendMessage({ action: "GET_CURRENT_DOMAIN" }, (response) => {
      if (response && response.domain) {
        callback(response.domain);
      } else {
        console.warn("Stand Strong: could not determine domain");
      }
    });
  }

  // User confirms this is a pornographic site
  yesBtn.addEventListener("click", () => {
    requestCurrentDomain((domain) => {
      if (!domain) return;

      // Add domain to blocked list
      Storage.get("blockedDomains", [], (list) => {
        if (!list.includes(domain)) {
          list.push(domain);
          Storage.set("blockedDomains", list);
        }

        // Reset streak on failure
        Storage.set("streak", {
          days: 0,
          milestoneIndex: 0,
          lastIncrementDate: null,
        });

        // Notify background to block immediately
        chrome.runtime.sendMessage({
          action: "CONFIRM_BLOCK",
          domain,
        });

        // Close modal
        window.close();
      });
    });
  });

  // User says this is NOT a pornographic site
  noBtn.addEventListener("click", () => {
    // Simply close modal and allow browsing
    window.close();
  });
})();
