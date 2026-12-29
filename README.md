# DigiVault

> Know your digital self. Protect it.

**Hurricane Hackathon 2026 · University of Tulsa**
Built by Will · Solo · 24hrs

---

## What is DigiVault?

By 2030, every person will have a digital twin living online — across social platforms, data broker sites, news archives, and breach databases. Most people have never seen what their twin looks like, or what doors it leaves open.

**DigiVault** gives you a mirror and a shield.

Enter your name and email → DigiVault shows you exactly what the world sees when they search you, checks if your data has been exposed in known breaches, and gives you a **DigiScore** — a single threat-level rating showing how exposed you are.

---

## Features

- **Public Face Scan** — One-click links to your presence across LinkedIn, Twitter, Facebook, Instagram, Google, and data broker sites.
- **Exposure Report** — Checks your email with Have I Been Pwned. That service needs an API key, which this static demo does not have, so the page says "Breach check unavailable" and leaves breaches out of the score.
- **DigiScore** — Colour-coded threat level: LOW / MEDIUM / HIGH / CRITICAL.
- **AI Recommendations** — Personalised action plan from Google Gemini. Off until a Gemini API key is set.

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Vanilla JS, HTML5, CSS3 |
| AI | Google Gemini API |
| Breach Data | Have I Been Pwned API v3, through corsproxy.io |
| Deploy | GitHub Pages (static, no backend) |

---

## Privacy

DigiVault has no servers, no database and no accounts, and it does not store what you enter. Your details leave your browser in these cases:

- **Breach check:** your email address is sent to Have I Been Pwned through corsproxy.io, an outside service.
- **AI recommendations:** if a Gemini API key is set, your name, email address, score and breach results are sent to Google Gemini.
- **Search links:** when you open one, that site receives the name or handle in the link.

---

## Run Locally

No build step. No npm. Just open:

```
index.html
```

Or serve with any static file server:
```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

---

## Configuration

Edit `config.js` to add your Gemini API key:

```js
const CONFIG = {
  GEMINI_API_KEY: 'your-key-here',
  USE_MOCK_DATA: false,  // set true to show labelled sample breaches
  ...
};
```

**Note:** The API key is client-side, so anyone who opens the page can read it. Use it only on your own machine and never commit it. In production this would be handled server-side.

---

## Project Structure

```
digivault/
├── index.html          # Single page app
├── config.js           # API keys + feature flags
├── css/                # Styles (main, vault-score, animations)
├── js/
│   ├── app.js          # Main controller
│   ├── modules/        # recon, breach, vault-score, ai-report
│   └── utils/          # api helpers, math utils
└── data/
    └── mock-results.json  # Demo data
```

---

## Roadmap

- **V1 (this):** Recon + breach check + DigiScore + AI recommendations.
- **V2:** Profile sync — unified digital presence across platforms.
- **V3:** DigiAgent — continuous monitoring, breach alerts, identity protection.

---

*DigiVault · Hurricane Hackathon 2026 · University of Tulsa*
