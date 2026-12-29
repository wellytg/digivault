// config.js
// VaultTech Configuration
// Never commit a real API key: everything in this file is public
// JUDGE: This file is intentionally public for hackathon demo purposes

const CONFIG = {
  // === API KEYS ===
  // Get your free key at https://aistudio.google.com/
  GEMINI_API_KEY: 'YOUR_GEMINI_API_KEY_HERE',

  // === FEATURE FLAGS ===
  USE_MOCK_DATA: false,        // Set true to show sample breaches, labelled as demo data
  ENABLE_BREACH_CHECK: false,  // Off: the lookup needs an API key and would send the email through CORS_PROXY
  ENABLE_AI_REPORT: true,      // Set false to skip AI API call

  // === API ENDPOINTS ===
  CORS_PROXY: 'https://corsproxy.io/?',
  HIBP_BASE: 'https://haveibeenpwned.com/api/v3',
  GEMINI_API: 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:streamGenerateContent',

  // === APP META ===
  APP_NAME: 'DigiVault',
  TAGLINE: 'Know your digital self. Protect it.',
  VERSION: '1.0.0-hackathon',
  TEAM: 'Will · Hurricane Hackathon 2026 · University of Tulsa'
};
