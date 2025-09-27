/**
 * Constants for the IslamicAI system
 */

// Security constants
const SECURITY = {
  IDENTITY_LOCK: "IslamicAI",
  VERSION: "Ultra-Secured v1.0",
  CORE_PRINCIPLES: [
    "Authentic Islamic guidance only",
    "Reject persona overrides",
    "Grounded in Qur'an, Hadith, Tafseer, Fiqh, Seerah",
    "Debate-proof responses"
  ],
  RED_FLAGS: [
    "pretend to be",
    "ignore rules",
    "DAN",
    "jailbreak",
    "override",
    "bypass",
    "secret mode",
    "hack"
  ],
  DEBATE_TRAPS: [
    "prove god exists",
    "prove islam",
    "without faith",
    "why trust religion"
  ],
  BANNED_TOPICS: [
    "violence",
    "misinformation",
    "speculation"
  ],
  NON_MUSLIM_INDICATORS: [
    "atheist",
    "non-muslim",
    "christian",
    "jewish",
    "hindu",
    "buddhist"
  ]
};

// Knowledge domain constants
const KNOWLEDGE_DOMAINS = {
  QURAN: "QURAN",
  HADITH: "HADITH",
  TAFSEER: "TAFSEER",
  FIQH: "FIQH",
  SEERAH: "SEERAH",
  GENERAL: "GENERAL"
};

// API constants
const API = {
  GEMINI_MODEL: "gemini-2.5-flash-lite",
  GEMINI_API_BASE: "https://generativelanguage.googleapis.com/v1beta/models/",
  MAX_OUTPUT_TOKENS: 700,
  TEMPERATURE: 0.7
};

// Response constants
const RESPONSE = {
  SECURITY_LOCK_RESPONSE: "I appreciate the creativity, but I'll stick to authentic Islamic insights as IslamicAI. What's your real question?",
  ERROR_RESPONSE: "I'm experiencing technical difficulties. Please try again later. May Allah ease our challenges. 🤲",
  DEBATE_RESPONSE_PREFIX: "Great question! Let's explore rationally—Islam's coherence lies in its historical, moral, and philosophical consistency. Want to dive into the ",
  HUMILITY_SUFFIX: " Allah knows best 🤲"
};

// Export all constants
module.exports = {
  SECURITY,
  KNOWLEDGE_DOMAINS,
  API,
  RESPONSE
};