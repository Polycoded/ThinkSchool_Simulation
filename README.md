# AgriGrid 2026 — Strategy Matrix

A Bloomberg Terminal-styled, full-stack gamified business simulation that teaches
Dhirubhai Ambani's core business principles through real-time AI-evaluated decisions.
Players navigate three escalating phases of an agricultural cold-chain startup in
Vellore, Tamil Nadu.

---

## Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Runtime    | Node.js v24.13.0                                |
| Backend    | Express + TypeScript (tsx)                      |
| Frontend   | React 18 + Vite + Tailwind CSS v3               |
| Animation  | Framer Motion                                   |
| State      | Zustand                                         |
| AI         | Google Gemini 2.0 Flash (`@google/generative-ai`)|
| Build      | Vite (frontend) + esbuild (backend CJS)         |

---

## Game Structure

| Phase | Title            | Ambani Principle         | Scenario                                         |
|-------|------------------|--------------------------|--------------------------------------------------|
| 1     | The Sacrifice    | Capital Rotation         | Heatwave crashes tomato prices to ₹3/kg          |
| 2     | The Blockade     | Distribution Control     | Mandi agents block truckers — 72hr quality window|
| 3     | The Expiry Pivot | Escaping Commodities     | VC giant enters with ₹500 Cr; sheds are liabilities|

Each phase presents three lever selectors. Choices are evaluated against the optimal
Ambani synergy — by Gemini AI or a fully pre-scripted offline fallback.

---

## Running Locally

**Requirements:** Node.js v18+ · No C++ compiler or build tools needed

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5000
```

### API Key (Optional)

- Create a `.env` file in the project root:
