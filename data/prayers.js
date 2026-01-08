// utils/prayers.js

window.PRAYERS = {
  fail: [
    "Lord, I stumbled today, but I choose to stand again. In Jesus Name, Amen.",
    "God, renew my strength and my mind. In Jesus Name, Amen.",
    "Lord, I have stumbled, but I know Your grace is sufficient. Help me to rise again and continue this journey with Your strength. In Jesus Name, Amen.",
    "Father, forgive me for my weakness. Renew my spirit and help me to walk in purity. I trust in Your unfailing love. In Jesus Name, Amen.",
    "Jesus, I confess my failure to You. Thank You that Your mercies are new every morning. Help me to stand strong tomorrow. In Jesus Name, Amen.",
    "God, I feel defeated, but I know that in my weakness, Your strength is made perfect. In Jesus Name, Amen.",
    "Help me not to hide, but to rise. In Jesus Name, Amen.",
    "I trust in Your power to overcome temptation. In Jesus Name, Amen.",
    "I will not give in to my weakness, but will rely on Your strength. In Jesus Name, Amen.",
    "Thank You for Your unfailing love and mercy. In Jesus Name, Amen.",
    "Thank You for the freedom that comes from walking in Your ways. In Jesus Name, Amen.",
    "I Trust in Your power to overcome temptation. In Jesus Name, Amen.",
  ],
  pass: [
    "Thank You for strength today. In Jesus Name, Amen.",
    "I choose discipline over desire. In Jesus Name, Amen.",
    "I walk in freedom and clarity. In Jesus Name, Amen.",
    "Thank You, Lord, for this victory. May I continue to walk in Your ways and glorify You with my life. In Jesus Name, Amen.",
    "God, I am grateful for the strength You provided me today. Help me to remain vigilant and steadfast in my commitment to purity. In Jesus Name, Amen.",
    "Lord, thank You for helping me to overcome temptation today. May I continue to rely on Your strength and guidance in the days ahead. In Jesus Name, Amen.",
    "Thank You for the clarity and peace that comes from choosing purity. In Jesus Name, Amen.",
    "I am grateful for the discipline and self-control that You have given me. In Jesus Name, Amen.",
    "Thank You for the freedom that comes from walking in Your ways. In Jesus Name, Amen.",
    "I praise You for the victory over temptation today. In Jesus Name, Amen.",
    "Father, this milestone is only possible because of Your grace. Keep me humble and dependent on You. in Jesus Name, Amen.",
    "Lord Jesus, You have overcome the world, and in You, I am an overcomer. Thank You for Your faithfulness.",
  ],
  milestone: [
    "Thank You for carrying me this far. in Jesus Name, Amen.",
    "This progress belongs to You. in Jesus Name, Amen.",
    "I will continue to walk upright. in Jesus Name, Amen.",
  ],

  temptation: [
    "Lord, I am being tempted right now. Give me the strength to flee from this and to seek You instead.",
    "Father, fill my mind with thoughts that honor You. Help me to resist the enemy and draw near to You.",
    "Jesus, You were tempted in every way yet did not sin. Give me Your strength to overcome this moment.",
  ]
};

window.getRandomPrayer = function (type) {
  const list = PRAYERS[type] || [];
  return list[Math.floor(Math.random() * list.length)] || "";
};
