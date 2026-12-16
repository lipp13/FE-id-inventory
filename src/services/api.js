// Base Production API Client
// Seamlessly connects to backend endpoints with standard HTTP methods,
// Authorization Bearer token headers, and URL query handling.

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const apiClient = {
  baseUrl: BASE_URL,

  async request(endpoint, options = {}) {
    const url = endpoint.startsWith('http')
      ? endpoint
      : `${BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;

    // Retrieve authentication token if active
    let token = null;
    try {
      const session = localStorage.getItem('special_id_auth_session_mock');
      if (session) {
        const parsed = JSON.parse(session);
        token = parsed.token || parsed.accessToken;
      }
    } catch {
      // Ignore JSON parse errors
    }

    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    };

    const config = {
      ...options,
      headers,
    };

    if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
      config.body = JSON.stringify(config.body);
    }

    const response = await fetch(url, config);

    if (!response.ok) {
      let errData = {};
      try {
        errData = await response.json();
      } catch {
        errData = { message: response.statusText };
      }
      const error = new Error(errData.message || errData.error || `HTTP error ${response.status}`);
      error.status = response.status;
      error.data = errData;
      throw error;
    }

    if (response.status === 204) return null;
    return await response.json();
  },

  get(endpoint, params) {
    let url = endpoint;
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          searchParams.append(key, String(value));
        }
      });
      const qs = searchParams.toString();
      if (qs) url += (url.includes('?') ? '&' : '?') + qs;
    }
    return this.request(url, { method: 'GET' });
  },

  post(endpoint, body) {
    return this.request(endpoint, { method: 'POST', body });
  },

  put(endpoint, body) {
    return this.request(endpoint, { method: 'PUT', body });
  },

  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  },
};
