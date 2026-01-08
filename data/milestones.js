// data/milestones.js
// Changed from window.MILESTONES to self.MILESTONES for service worker compatibility

self.MILESTONES = [
  {
    days: 7,
    title: "7 Days Strong",
    message: "You chose discipline over impulse.",
    verse: "1 Corinthians 10:13",
  },
  {
    days: 14,
    title: "14 Days Strong",
    message: "You are building endurance.",
    verse: "Galatians 6:9",
  },
  {
    days: 30,
    title: "30 Days",
    message: "This is no longer accidental. This is growth.",
    verse: "Romans 12:2",
  },
  {
    days: 90,
    title: "3 Months",
    message: "You are walking in self-control.",
    verse: "2 Timothy 1:7",
  },
  {
    days: 180,
    title: "6 Months",
    message: "What once controlled you no longer does.",
    verse: "John 8:36",
  },
  {
    days: 365,
    title: "1 Year",
    message: "Well done. You endured and overcame.",
    verse: "James 1:12",
  },
];

// For content scripts compatibility (window context)
if (typeof window !== "undefined") {
  window.MILESTONES = self.MILESTONES;
}
