// src/modules/auth/context.tsx
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import type { User, Business } from './types';
import { authStorage } from './storage';

type AuthContextType = {
  user: User | null;
  business: Business | null;
  token: string | null;
  login: (data: {
    token: string;
    user: User;
    business: Business;
  }) => void;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [business, setBusiness] = useState<Business | null>(null);
  const [token, setToken] = useState<string | null>(
    authStorage.get()
  );

  useEffect(() => {
    if (!token) {
      setUser(null);
      setBusiness(null);
    }
  }, [token]);

  useEffect(() => {
    if (business?.name) {
      document.title = `ColmApp - ${business.name}`;
    } else {
      document.title = 'ColmApp';
    }
  }, [business]);

  const login = ({
    token,
    user,
    business,
  }: {
    token: string;
    user: User;
    business: Business;
  }) => {
    authStorage.set(token);
    setToken(token);
    setUser(user);
    setBusiness(business);
  };

  const logout = () => {
    authStorage.clear();
    setToken(null);
    setUser(null);
    setBusiness(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        business,
        token,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};