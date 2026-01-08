// data/verses.js
console.log('Stand Strong: Loading verses.js');

// Use self for service worker compatibility, window for content scripts and HTML pages
const globalScope = typeof window !== 'undefined' ? window : self;

globalScope.VERSES = {
  //this category contains verses for when they are struggling and need conviction to resist temptation
  encouragement: [
    {
      ref: "Galatians 5:16",
      text: "Walk by the Spirit, and you will not gratify the desires of the flesh.",
    },

    {
      ref: "James 4:7",
      text: "Submit yourselves, then, to God. Resist the devil, and he will flee from you.",
    },

    {
      ref: "1 Corinthians 10:13",
      text: "God is faithful; He will not let you be tempted beyond what you can bear.",
    },

    {
      ref: "Matthew 5:28",
      text: "Anyone who looks at a woman lustfully has already committed adultery with her in his heart.",
    },

    {
      ref: "Psalm 51:10",
      text: "Create in me a pure heart, O God, and renew a steadfast spirit within me.",
    },

    {
      ref: "Psalm 34:18",
      text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
    },

    {
      ref: "2 Timothy 2:22",
      text: "Flee the evil desires of youth and pursue righteousness, faith, love and peace.",
    },

    {
      ref: "Psalm 119:9",
      text: "How can a young person stay on the path of purity? By living according to your word.",
    },

    {
      ref: "Philippians 4:13",
      text: "I can do all this through him who gives me strength.",
    },

    {
      ref: "Proverbs 4:23",
      text: "Above all else, guard your heart, for everything you do flows from it.",
    },

    {
      ref: "1 Peter 5:8-9",
      text: "Be alert and of sober mind. Your enemy the devil prowls around like a roaring lion looking for someone to devour. Resist him, standing firm in the faith.",
    },

    {
      ref: "Romans 12:1",
      text: "Offer your bodies as a living sacrifice, holy and pleasing to God.",
    },

    {
      ref: "1 Corinthians 10:13",
      text: "God is faithful; He will not let you be tempted beyond what you can bear.",
    },
  ],

  //this category contains verses for the milestones they cross to give them hope and assurance of
  victory: [
    {
      ref: "James 1:12",
      text: "Blessed is the one who perseveres under trial.",
    },

    {
      ref: "1 John 4:4",
      text: "You, dear children, are from God and have overcome them, because the one who is in you is greater than the one who is in the world.",
    },

    {
      ref: "Revelation 12:11",
      text: "They triumphed over him by the blood of the Lamb and by the word of their testimony.",
    },

    {
      ref: "John 16:33",
      text: "In this world you will have trouble. But take heart! I have overcome the world.",
    },

    {
      ref: "Romans 8:37",
      text: "In all these things we are more than conquerors.",
    },
  ],
};
