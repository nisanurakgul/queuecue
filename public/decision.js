export const CANDIDATES = [
  { id: "design", title: "Why Great Design Feels Effortless", channel: "The Futur", duration: "12:48", tags: ["learn", "creative", "short"], mood: "curious", color: "#ee765d", views: "248K views", glyph: "✳" },
  { id: "earth", title: "A Quiet Walk Through Iceland", channel: "Jacob + Katie", duration: "18:22", tags: ["relax", "nature", "long"], mood: "calm", color: "#8db9a8", views: "1.2M views", glyph: "↗" },
  { id: "pasta", title: "The 15-Minute Pasta I Make Every Week", channel: "Claire Saffitz", duration: "15:06", tags: ["food", "learn", "medium"], mood: "cozy", color: "#e7ae55", views: "892K views", glyph: "◒" },
  { id: "jazz", title: "Late Night Jazz in a Tokyo Listening Bar", channel: "Channel 13", duration: "32:10", tags: ["music", "relax", "long"], mood: "calm", color: "#7968a9", views: "3.4M views", glyph: "♫" },
  { id: "mars", title: "Could We Actually Live on Mars?", channel: "Kurzgesagt", duration: "10:34", tags: ["learn", "science", "short"], mood: "curious", color: "#d66b47", views: "6.1M views", glyph: "◉" },
  { id: "studio", title: "Make Your Desk a Place You Love", channel: "Alexandra Gater", duration: "21:51", tags: ["creative", "home", "medium"], mood: "cozy", color: "#d795aa", views: "529K views", glyph: "⌂" }
];

// A tiny, deterministic reflex: score only the fixed pool from explicit intent,
// candidate interest clicks, and hesitation. No generative model or network call.
export function chooseVideo({ intent = "surprise", interests = {}, hesitation = 0, dismissed = [] } = {}) {
  const available = CANDIDATES.filter(v => !dismissed.includes(v.id));
  if (!available.length) return null;
  const intentTags = { learn: ["learn", "science"], relax: ["relax", "nature", "music"], quick: ["short"], creative: ["creative", "food", "home"], surprise: [] }[intent] ?? [];
  const intentMood = { learn: "curious", relax: "calm", quick: null, creative: "cozy", surprise: null }[intent];
  const ranked = available.map((video, index) => {
    const interest = Number(interests[video.id] || 0);
    const tagScore = video.tags.reduce((n, tag) => n + (intentTags.includes(tag) ? 3 : 0), 0);
    const moodScore = intentMood && video.mood === intentMood ? 1 : 0;
    const quickBonus = intent === "quick" && video.tags.includes("short") ? 2 : 0;
    // Hesitation raises the value of prior interest; it never invents a candidate.
    return { video, score: tagScore + moodScore + quickBonus + interest * (1 + Math.min(3, Math.max(0, hesitation)) * 0.35), index };
  });
  ranked.sort((a, b) => b.score - a.score || a.index - b.index);
  return ranked[0].video;
}
