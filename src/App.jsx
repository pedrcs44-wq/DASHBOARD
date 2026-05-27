import { useState } from 'react';
import { useGithub } from './hooks/useGithub';
import StatCard from './components/StatCard';
import RepoCard from './components/RepoCard';
import LanguageChart from './components/LanguageChart';
import StarsChart from './components/StarsChart';
import './index.css';

export default function App() {
  const [input, setInput] = useState('');
  const { user, repos, topRepos, languageData, totalStars, totalForks, loading, error, search } = useGithub();

  const handleSearch = (e) => {
    e.preventDefault();
    search(input.trim());
  };

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="brand">
            <span className="brand-icon">◈</span>
            <span className="brand-name">GitPulse</span>
          </div>
          <h1 className="hero-title">GitHub Analytics Dashboard</h1>
          <p className="hero-subtitle">Explore perfis e repositórios do GitHub com visualizações interativas</p>

          <form onSubmit={handleSearch} className="search-form">
            <div className="search-wrapper">
              <span className="search-at">@</span>
              <input
                type="text"
                className="search-input"
                placeholder="nome de usuário do GitHub..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? <span className="spinner" /> : 'Buscar'}
              </button>
            </div>
          </form>

          {error && <div className="error-msg">⚠️ {error}</div>}
        </div>
      </header>

      {user && (
        <main className="dashboard">
          {/* Profile */}
          <section className="profile-section">
            <div className="profile-card">
              <img src={user.avatar_url} alt={user.login} className="avatar" />
              <div className="profile-info">
                <h2 className="profile-name">{user.name || user.login}</h2>
                <span className="profile-login">@{user.login}</span>
                {user.bio && <p className="profile-bio">{user.bio}</p>}
                <div className="profile-meta">
                  {user.location && <span>📍 {user.location}</span>}
                  {user.company && <span>🏢 {user.company}</span>}
                  {user.blog && <a href={user.blog} target="_blank" rel="noreferrer">🔗 {user.blog}</a>}
                </div>
                <a href={user.html_url} target="_blank" rel="noreferrer" className="btn-github">
                  Ver no GitHub ↗
                </a>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="stats-section">
            <StatCard icon="📦" label="Repositórios" value={user.public_repos} delay={0} />
            <StatCard icon="👥" label="Seguidores" value={user.followers} delay={80} />
            <StatCard icon="👤" label="Seguindo" value={user.following} delay={160} />
            <StatCard icon="⭐" label="Total de Stars" value={totalStars} delay={240} />
            <StatCard icon="🍴" label="Total de Forks" value={totalForks} delay={320} />
            <StatCard icon="🗣️" label="Linguagens" value={Object.keys(repos.reduce((a, r) => r.language ? { ...a, [r.language]: 1 } : a, {})).length} delay={400} />
          </section>

          {/* Charts */}
          <section className="charts-section">
            <LanguageChart data={languageData} />
            <StarsChart repos={repos} />
          </section>

          {/* Top Repos */}
          <section className="repos-section">
            <h2 className="section-title">Repositórios em Destaque</h2>
            <div className="repos-grid">
              {topRepos.map((repo, i) => (
                <RepoCard key={repo.id} repo={repo} delay={i * 60} />
              ))}
            </div>
          </section>
        </main>
      )}

      {!user && !loading && !error && (
        <div className="empty-state">
          <span className="empty-icon">◈</span>
          <p>Digite um usuário do GitHub para começar</p>
          <div className="suggestions">
            <span>Tente: </span>
            {['torvalds', 'gaearon', 'sindresorhus'].map((u) => (
              <button key={u} className="suggestion-btn" onClick={() => { setInput(u); search(u); }}>
                @{u}
              </button>
            ))}
          </div>
        </div>
      )}

      <footer className="footer">
        <span>GitPulse · Desenvolvido por <a href="https://linkedin.com/in/pedro-henrique-04b062397" target="_blank" rel="noreferrer">Pedro Henrique</a></span>
      </footer>
    </div>
  );
}
