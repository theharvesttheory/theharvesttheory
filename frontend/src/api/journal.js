const BASE = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

export const apiFetchArticles = () =>
  fetch(`${BASE}/api/journal`).then((r) => {
    if (!r.ok) throw new Error('Failed to fetch articles');
    return r.json();
  });

export const apiFetchArticle = (slug) =>
  fetch(`${BASE}/api/journal/${slug}`).then((r) => {
    if (!r.ok) throw new Error('Failed to fetch article');
    return r.json();
  });

export const apiCreateArticle = (data) =>
  fetch(`${BASE}/api/journal`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then((r) => {
    if (!r.ok) return r.json().then((e) => Promise.reject(e));
    return r.json();
  });

export const apiUpdateArticle = (slug, data) =>
  fetch(`${BASE}/api/journal/${slug}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then((r) => {
    if (!r.ok) return r.json().then((e) => Promise.reject(e));
    return r.json();
  });

export const apiDeleteArticle = (slug) =>
  fetch(`${BASE}/api/journal/${slug}`, { method: 'DELETE' }).then((r) => {
    if (!r.ok) return r.json().then((e) => Promise.reject(e));
    return r.json();
  });

export const apiSeedArticles = () =>
  fetch(`${BASE}/api/journal/seed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  }).then((r) => r.json());
