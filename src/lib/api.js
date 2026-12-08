import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const allowedDomains = (
  import.meta.env.VITE_API_ALLOWED_DOMAINS ||
  'localhost,127.0.0.1'
)
  .split(',')
  .map((domain) => domain.trim().toLowerCase())
  .filter(Boolean);

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    if (!config.url || config.url.startsWith('/')) {
      return config;
    }

    const requestUrl = new URL(config.url, API_BASE_URL);
    const hostname = requestUrl.hostname.toLowerCase();

    const isAllowed = allowedDomains.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
    );

    if (!isAllowed) {
      return Promise.reject(
        new Error(`Blocked API request to unapproved domain: ${hostname}`)
      );
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
