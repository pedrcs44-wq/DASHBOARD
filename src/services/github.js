import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.github.com',
  headers: { Accept: 'application/vnd.github.v3+json' },
});

export const githubService = {
  getUser: (username) => api.get(`/users/${username}`),
  getRepos: (username) => api.get(`/users/${username}/repos?per_page=100&sort=updated`),
  getEvents: (username) => api.get(`/users/${username}/events/public?per_page=100`),
};
