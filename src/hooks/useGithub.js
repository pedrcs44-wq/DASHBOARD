import { useState, useCallback } from 'react';
import { githubService } from '../services/github';

export function useGithub() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const search = useCallback(async (username) => {
    if (!username.trim()) return;
    setLoading(true);
    setError('');
    setUser(null);
    setRepos([]);

    try {
      const [userRes, reposRes] = await Promise.all([
        githubService.getUser(username),
        githubService.getRepos(username),
      ]);
      setUser(userRes.data);
      setRepos(reposRes.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Usuário não encontrado.');
      } else if (err.response?.status === 403) {
        setError('Limite da API do GitHub atingido. Tente novamente em alguns minutos.');
      } else {
        setError('Erro ao buscar dados. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);

  const languageStats = repos.reduce((acc, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {});

  const languageData = Object.entries(languageStats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, value]) => ({ name, value }));

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);

  return { user, repos, topRepos, languageData, totalStars, totalForks, loading, error, search };
}
