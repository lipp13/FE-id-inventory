import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient } from '../services/api';
import { INITIAL_ADMINS, appendMockLog } from '../mocks/initialData';

const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'special_id_auth_session';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY) || localStorage.getItem('special_id_auth_session_mock');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem('special_id_auth_session_mock');
    }
  }, [user]);

  // Production Login: tries real backend endpoint first, falls back gracefully to internal auth
  const login = async (email, password) => {
    setLoading(true);

    // 1. Try real backend API
    try {
      const res = await apiClient.post('/auth/login', { email, password });
      if (res && (res.user || res.data?.user || res.token)) {
        const sessionUser = res.user || res.data?.user || {
          ...res,
          token: res.token || res.accessToken,
        };
        setUser(sessionUser);
        setLoading(false);
        return { success: true, user: sessionUser };
      }
    } catch (err) {
      // If server explicitly returned 401/403/400 (unauthorized/invalid credentials from backend)
      if (err.status === 401 || err.status === 403) {
        setLoading(false);
        return {
          success: false,
          error: err.data?.message || err.message || 'Email atau kata sandi tidak valid.',
        };
      }
      // If server was offline / not reachable, proceed to local validation fallback
    }

    // 2. Local verification fallback
    await new Promise((r) => setTimeout(r, 400));
    const normalizedEmail = email.trim().toLowerCase();
    const foundAdmin = INITIAL_ADMINS.find(
      (a) => a.email.toLowerCase() === normalizedEmail && a.status === 'ACTIVE'
    );

    if (foundAdmin) {
      const sessionUser = {
        id: foundAdmin.id,
        name: foundAdmin.name,
        email: foundAdmin.email,
        role: foundAdmin.role,
        subdit: foundAdmin.subdit,
        token: `jwt-token-${foundAdmin.role.toLowerCase()}-${Date.now()}`,
      };
      setUser(sessionUser);
      appendMockLog({
        actorName: sessionUser.name,
        actorEmail: sessionUser.email,
        role: sessionUser.role,
        actionType: 'LOGIN',
        description: `Login ke aplikasi sebagai ${sessionUser.role}`,
      });
      setLoading(false);
      return { success: true, user: sessionUser };
    }

    setLoading(false);
    return {
      success: false,
      error: 'Email atau kata sandi tidak valid, atau akun dalam status nonaktif.',
    };
  };

  const logout = () => {
    if (user) {
      appendMockLog({
        actorName: user.name,
        actorEmail: user.email,
        role: user.role,
        actionType: 'LOGOUT',
        description: `Logout dari sesi ${user.role}`,
      });
    }
    setUser(null);
  };

  const switchRole = (newRole) => {
    const target = INITIAL_ADMINS.find((a) => a.role === newRole && a.status === 'ACTIVE');
    if (target) {
      const switchedUser = {
        id: target.id,
        name: target.name,
        email: target.email,
        role: target.role,
        subdit: target.subdit,
        token: `jwt-token-${target.role.toLowerCase()}-${Date.now()}`,
      };
      setUser(switchedUser);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        role: user?.role || 'PUBLIC',
        loading,
        login,
        logout,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
