// ui/blocked.js
// Displays encouragement verse and prayer after a block

console.log("Stand Strong: blocked.js loaded");

// Wait for DOM to be ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initBlockedPage);
} else {
  initBlockedPage();
}

function initBlockedPage() {
  console.log("Stand Strong: Initializing blocked page...");
  console.log(
    "VERSES available:",
    typeof window.VERSES,
    window.VERSES ? "YES" : "NO"
  );
  console.log(
    "PRAYERS available:",
    typeof window.PRAYERS,
    window.PRAYERS ? "YES" : "NO"
  );

  const verseTextEl = document.getElementById("verse-text");
  const verseRefEl = document.getElementById("verse-ref");
  const prayerEl = document.getElementById("prayer");
  const logoEl = document.getElementById("logo");
  const crossEl = document.getElementById("cross");

  // Hide images if they fail to load
  if (logoEl) {
    logoEl.onerror = function () {
      console.log("Logo image not found, hiding...");
      this.style.display = "none";
    };
  }

  if (crossEl) {
    crossEl.onerror = function () {
      console.log("Cross image not found, hiding...");
      this.style.display = "none";
    };
  }

  // Check if data is loaded
  if (!window.VERSES || !window.PRAYERS) {
    console.warn("Stand Strong: verses or prayers missing, using fallback");

    // Fallback content
    if (verseTextEl) {
      verseTextEl.textContent =
        '"Be alert and of sober mind. Your enemy the devil prowls around like a roaring lion looking for someone to devour. Resist him, standing firm in the faith."';
    }
    if (verseRefEl) {
      verseRefEl.textContent = "— 1 Peter 5:8-9";
    }
    if (prayerEl) {
      prayerEl.textContent =
        "Lord, I stumbled today, but I choose to stand again. In Jesus Name, Amen.";
    }
    return;
  }

  // Get verses and prayers
  const verses = window.VERSES.encouragement || [];
  const prayers = window.PRAYERS.fail || [];

  console.log("Verses available:", verses.length);
  console.log("Prayers available:", prayers.length);

  // Display random verse
  if (verses.length > 0 && verseTextEl && verseRefEl) {
    const v = verses[Math.floor(Math.random() * verses.length)];
    verseTextEl.textContent = `"${v.text}"`;
    verseRefEl.textContent = `— ${v.ref}`;
    console.log("Verse displayed:", v.ref);
  } else if (verseTextEl && verseRefEl) {
    verseTextEl.textContent =
      '"Be alert and of sober mind - the scripture is here"';
    verseRefEl.textContent = "— Stand Strong";
  }

  // Display random prayer
  if (prayers.length > 0 && prayerEl) {
    const p = prayers[Math.floor(Math.random() * prayers.length)];
    prayerEl.textContent = p;
    console.log("Prayer displayed");
  } else if (prayerEl) {
    prayerEl.textContent =
      "Thank You for the strength to overcome. In Jesus Name, Amen.";
  }

  console.log("Stand Strong: Blocked page initialized successfully");
}
