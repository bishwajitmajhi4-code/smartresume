# ⚡ ResumeIQ — Smart Resume Analyzer

AI-powered resume analysis platform that compares resumes against job descriptions and provides actionable ATS scoring, skill gap analysis, grammar feedback, and improvement suggestions.

![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?logo=node.js)
![React](https://img.shields.io/badge/React-v19-61DAFB?logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-v9-47A248?logo=mongodb)

## 🚀 Features

- **ATS Score** — TF-IDF cosine similarity match percentage
- **Skill Gap Analysis** — Matched, missing, and extra skills
- **Grammar & Tone** — Passive voice, filler words, tone classification
- **Keyword Density** — Optimize keyword usage for ATS scanners
- **AI Suggestions** — LLM-powered bullet improvements (OpenAI fallback)
- **Industry Benchmark** — Compare your score vs. role averages
- **Skill Radar Chart** — 6-axis visual breakdown (SVG spider chart)
- **Score History Chart** — Canvas-based trend tracking
- **Cover Letter Generator** — AI-generated cover letters
- **PDF Export** — Download full analysis report
- **Dark/Light Theme** — Glassmorphism design with theme toggle
- **Recruiter Summary** — Auto-generated candidate assessment

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, Vite, Lucide Icons |
| Backend | Node.js, Express 5, JWT Auth |
| Database | MongoDB (Mongoose 9) |
| NLP | TF-IDF, Cosine Similarity, Natural.js |
| AI | OpenAI GPT (with local fallback) |
| Security | Helmet, CORS, Rate Limiting, bcrypt |

## 📦 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (or use built-in in-memory fallback)

### Installation

```bash
# Clone the repo
git clone https://github.com/bishwajitmajhi4-code/smartresume.git
cd smartresume

# Install server dependencies
cd server
npm install
cp .env.example .env    # Edit with your values

# Install client dependencies
cd ../client
npm install
```

### Running

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Environment Variables

```env
MONGO_URI=mongodb://localhost:27017/smart-resume
JWT_SECRET=your_secret_key
OPENAI_API_KEY=sk-your-key      # Optional
CLIENT_URL=http://localhost:5173
```

## 📁 Project Structure

```
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── BenchmarkBar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ScoreChart.jsx
│   │   │   ├── ScoreGauge.jsx
│   │   │   ├── SkillRadar.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── pages/          # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Analysis.jsx
│   │   │   └── Results.jsx
│   │   ├── api.js          # Axios client
│   │   └── index.css       # Design system
│   └── index.html
├── server/                 # Express Backend
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/           # NLP, Scoring, LLM, Parser
│   ├── utils/
│   └── server.js
└── README.md
```

## 📄 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/resumes/upload` | Upload resume (PDF) |
| POST | `/api/analyze` | Run ATS analysis |
| GET | `/api/analyze` | Get all analyses |
| GET | `/api/results/:id` | Get analysis by ID |

## 👥 Architecture

Built with a 4-agent modular design:
1. **Frontend Agent** — React UI with premium glassmorphism design
2. **Backend Agent** — Express API with JWT auth & security middleware
3. **AI/NLP Agent** — TF-IDF scoring, grammar analysis, LLM integration
4. **DevOps Agent** — MongoDB models, environment config, error handling

---

Built with ❤️ using ResumeIQ
