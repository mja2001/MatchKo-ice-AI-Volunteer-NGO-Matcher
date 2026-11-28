# MatchKošice — AI Volunteer & NGO Matcher

**Connecting regional talent with community impact across Eastern Slovakia.**

MatchKošice is an AI-powered web platform that matches volunteers in the Košice / Eastern Slovakia region with local NGOs and community organizations by skills, availability, and location.

Built for the **DTIT Hackathon 2026** (Deutsche Telekom IT Solutions Slovakia).

---

## Live Demo

**Try it here:** [https://ai-volunteer-ngo-mat-lu1r.bolt.host](https://ai-volunteer-ngo-mat-lu1r.bolt.host)

---

## Problem

Local NGOs in Košice struggle to find volunteers with the right skills. Willing people face fragmented channels (Facebook groups, spreadsheets), and there is no unified way to track impact. Matching on skills, availability, and proximity is still mostly manual.

## Solution

A simple, focused platform where:

- **NGOs** post needs (e.g. “3 people who speak English for a weekend event”)
- **Volunteers** create short profiles with skills, availability, and location
- The system suggests the best matches using AI
- Organizations can track basic impact metrics

## Key Features

- AI-powered skill + availability + location matching
- Fast volunteer onboarding
- NGO need posting and ranked recommendations
- Basic impact counter / hours tracking
- Clean, mobile-friendly interface
- Regional focus on Košice and Eastern Slovakia

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js, React, Tailwind CSS |
| Backend | FastAPI (Python) / Node.js |
| AI Matching | Vector embeddings + cosine similarity (or LLM-assisted ranking) |
| Database | PostgreSQL + PostGIS (optional for geo) |
| Deployment | Vercel / containerized cloud |

## Demo Flow

1. Volunteer signs up and selects skills + availability (≈30 seconds)
2. System shows top-ranked NGO opportunities in Košice with compatibility scores
3. One-click apply → NGO coordinator is notified
4. After the activity, hours are verified and added to the volunteer’s impact profile

## How to Run Locally

```bash
# Clone the repo
git clone https://github.com/mja2001/MatchKo-ice-AI-Volunteer-NGO-Matcher.git
cd MatchKo-ice-AI-Volunteer-NGO-Matcher

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> Note: The current repository contains the core frontend components. The live demo is deployed via Bolt.

## Project Story

See the full project narrative on the Devpost submission page.

## What’s Next

- Pilot with 5–10 real Košice NGOs
- Slovak language support
- Notifications & simple messaging
- Mobile PWA with urgent volunteer alerts
- Corporate CSR / team volunteering portal

## License

MIT (or as required by the hackathon).

## Acknowledgments

- DTIT Hackathon 2026
- Deutsche Telekom IT Solutions Slovakia
- Local NGOs and volunteers in the Košice region

---

*Empowering Eastern Slovakia, one match at a time.*
