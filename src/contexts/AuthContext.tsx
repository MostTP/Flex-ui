import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authPhone, getCurrentUser } from '@/lib/api';

interface AuthUser {
  id: string;
  name: string;
  phone: string;
  department?: string;
  isVerified?: boolean;
  rating?: number;
  trustScore?: number;
  badges?: string[];
  profileImage?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (payload: { phone: string; name?: string; department?: string }) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'KSU_MARKETPLACE_TOKEN';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEY);
  });
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    if (!token) {
      setUser(null);
      return;
    }

    try {
      const response = await getCurrentUser();
      if (response?.data) {
        const currentUser = response.data;
        setUser({
          id: currentUser._id || currentUser.id,
          name: currentUser.name,
          phone: currentUser.phone,
          department: currentUser.department,
          isVerified: currentUser.isVerified,
          rating: currentUser.rating,
          trustScore: currentUser.trustScore,
          badges: currentUser.badges,
          profileImage: currentUser.profileImage
        });
      }
    } catch (error) {
      console.error('Unable to refresh user:', error);
      setUser(null);
      setToken(null);
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  };

  useEffect(() => {
    void refreshUser().finally(() => setLoading(false));
  }, [token]);

  const login = async (payload: { phone: string; name?: string; department?: string }) => {
    const response = await authPhone(payload);
    const receivedToken = response?.token;
    if (!receivedToken) {
      throw new Error('Authentication failed');
    }
    setToken(receivedToken);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, receivedToken);
    }
    await refreshUser();
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
