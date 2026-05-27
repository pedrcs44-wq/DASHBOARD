const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  Java: '#b07219', 'C#': '#178600', Go: '#00ADD8', Rust: '#dea584',
  Ruby: '#701516', PHP: '#4F5D95', CSS: '#563d7c', HTML: '#e34c26',
  Swift: '#F05138', Kotlin: '#A97BFF',
};

export default function RepoCard({ repo, delay = 0 }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="repo-card"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="repo-card-header">
        <span className="repo-icon">📁</span>
        <span className="repo-name">{repo.name}</span>
      </div>
      {repo.description && (
        <p className="repo-description">{repo.description}</p>
      )}
      <div className="repo-footer">
        {repo.language && (
          <span className="repo-lang">
            <span
              className="lang-dot"
              style={{ background: LANG_COLORS[repo.language] || '#aaa' }}
            />
            {repo.language}
          </span>
        )}
        <span className="repo-stat">⭐ {repo.stargazers_count}</span>
        <span className="repo-stat">🍴 {repo.forks_count}</span>
      </div>
    </a>
  );
}
