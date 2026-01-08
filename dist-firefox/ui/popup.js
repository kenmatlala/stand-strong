// popup/popup.js

document.addEventListener("DOMContentLoaded", () => {
  Storage.get(
    "streak",
    { days: 0, milestoneIndex: 0, lastIncrementDate: null },
    (streak) => {
      const daysEl = document.getElementById("days");
      const goalEl = document.getElementById("goal");
      const barEl = document.getElementById("bar");
      const verseEl = document.getElementById("verse");
      const prayerEl = document.getElementById("prayer");

      // Display streak count (starts from 0)
      if (streak.days === 0) {
        daysEl.textContent = "0 days";
      } else if (streak.days === 1) {
        daysEl.textContent = "1 day";
      } else {
        daysEl.textContent = `${streak.days} days`;
      }

      const nextMilestone = MILESTONES[streak.milestoneIndex];

      let prayerType = "pass";

      if (nextMilestone) {
        goalEl.textContent = nextMilestone.title;

        const prev = MILESTONES[streak.milestoneIndex - 1];
        const prevDays = prev ? prev.days : 0;
        const range = nextMilestone.days - prevDays;
        const progress = streak.days - prevDays;

        const percent = Math.min(100, Math.max(0, (progress / range) * 100));

        barEl.style.width = percent + "%";

        // Fixed: Using textContent and createElement instead of innerHTML
        verseEl.textContent = "";
        verseEl.appendChild(
          document.createTextNode(`"${nextMilestone.message}"`)
        );
        verseEl.appendChild(document.createElement("br"));
        const strong = document.createElement("strong");
        strong.textContent = `— ${nextMilestone.verse}`;
        verseEl.appendChild(strong);

        // If user has just hit the milestone
        if (streak.days === nextMilestone.days) {
          prayerType = "milestone";
        }
      } else {
        goalEl.textContent = "All milestones achieved 🎉";
        barEl.style.width = "100%";

        // Fixed: Using textContent and createElement instead of innerHTML
        verseEl.textContent = "";
        verseEl.appendChild(
          document.createTextNode('"Well done. You have endured and overcome."')
        );
        verseEl.appendChild(document.createElement("br"));
        const strong = document.createElement("strong");
        strong.textContent = "— James 1:12";
        verseEl.appendChild(strong);

        prayerType = "milestone";
      }

      // Add prayer (safe, optional)
      if (window.getRandomPrayer) {
        const prayer = getRandomPrayer(prayerType);
        prayerEl.textContent = prayer;
      }
    }
  );
});
