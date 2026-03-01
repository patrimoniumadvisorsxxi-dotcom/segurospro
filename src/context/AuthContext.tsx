'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect, useRef } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  isPremium: boolean;
  subscriptionDate?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isPremium: boolean;
  login: (email: string, name: string) => void;
  logout: () => void;
  upgradeToPremium: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getInitialState(): User | null {
  if (typeof window === 'undefined') return null;
  try {
    const savedUser = localStorage.getItem('segurospro_user');
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    if (!hasLoadedRef.current) {
      hasLoadedRef.current = true;
      const savedUser = getInitialState();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(savedUser);
      setIsInitialized(true);
    }
  }, []);

  const login = useCallback((email: string, name: string) => {
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      isPremium: false,
    };
    setUser(newUser);
    localStorage.setItem('segurospro_user', JSON.stringify(newUser));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('segurospro_user');
  }, []);

  const upgradeToPremium = useCallback(() => {
    setUser((currentUser) => {
      if (currentUser) {
        const updatedUser: User = {
          ...currentUser,
          isPremium: true,
          subscriptionDate: new Date().toISOString(),
        };
        localStorage.setItem('segurospro_user', JSON.stringify(updatedUser));
        return updatedUser;
      }
      return currentUser;
    });
  }, []);

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isPremium: user?.isPremium || false,
        login,
        logout,
        upgradeToPremium,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
