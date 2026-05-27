# ◈ GitPulse — GitHub Analytics Dashboard

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Recharts](https://img.shields.io/badge/Recharts-2.x-22C55E?style=flat-square)
![GitHub API](https://img.shields.io/badge/GitHub-REST%20API-181717?style=flat-square&logo=github)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

A modern GitHub analytics dashboard built with React. Search any GitHub user and instantly see their profile stats, top repositories, language distribution, and star rankings — all visualized with interactive charts.

## 📸 Preview

> Dark theme dashboard with animated cards, donut chart for languages, bar chart for stars, and repository cards with live GitHub links.

## 🚀 Features

- 🔍 Search any public GitHub profile in real time
- 📊 Interactive charts — language distribution (donut) and top repos by stars (bar)
- 📦 Top 6 repositories highlighted with direct GitHub links
- 📈 Summary stats: repositories, followers, following, total stars, total forks, languages used
- 💡 Suggestion buttons with popular profiles to explore
- 🌑 Elegant dark theme with smooth animations
- 📱 Fully responsive layout

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Recharts | Interactive charts (PieChart, BarChart) |
| Axios | HTTP requests to GitHub API |
| GitHub REST API v3 | Data source (public, no auth required) |
| CSS Variables | Design system and theming |

## 📁 Project Structure

```
github-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── StatCard.jsx        # Individual stat card
│   │   ├── RepoCard.jsx        # Repository card with language color
│   │   ├── LanguageChart.jsx   # Donut chart for languages
│   │   └── StarsChart.jsx      # Bar chart for top repos by stars
│   ├── hooks/
│   │   └── useGithub.js        # Custom hook — all GitHub logic
│   ├── services/
│   │   └── github.js           # Axios instance + API calls
│   ├── App.jsx                 # Main component + layout
│   └── index.css               # Global styles + dark theme
└── package.json
```

## ⚙️ How to Run Locally

### Prerequisites
- Node.js 18+

### 1. Clone the repository
```bash
git clone https://github.com/seu-usuario/github-dashboard.git
cd github-dashboard
```

### 2. Install and run
```bash
npm install
npm start
```

The app will open at `http://localhost:3000`

No API key needed — the GitHub public API works without authentication (rate limit: 60 requests/hour per IP).

## 🔌 GitHub API Endpoints Used

| Endpoint | Data |
|---|---|
| `GET /users/{username}` | Profile info (name, bio, followers, etc.) |
| `GET /users/{username}/repos` | All public repositories |

## 📊 Data Processing

The `useGithub` custom hook handles all data fetching and transformation:

- **Language stats**: aggregates language counts from all repos and picks the top 6
- **Top repos**: sorts by `stargazers_count` descending, picks top 6
- **Total stars/forks**: reduces all repos to compute cumulative totals
- **Parallel requests**: uses `Promise.all` to fetch user and repos simultaneously

## 🔐 API Rate Limit

The GitHub API allows 60 unauthenticated requests per hour per IP. If you hit the limit, the app shows a friendly error message. To increase the limit to 5,000 req/hour, you can add a Personal Access Token in `src/services/github.js`.

## 📄 License

This project is licensed under the MIT License.

---

Developed by **Pedro Henrique** · [LinkedIn](https://linkedin.com/in/pedro-henrique-04b062397) · [GitHub](https://github.com/pedrcs44-wq)
