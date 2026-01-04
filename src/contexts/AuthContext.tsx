import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for each role
const demoUsers: Record<UserRole, User> = {
  candidate: {
    id: '1',
    name: 'Dido Raso',
    email: 'candidate@campaign.org',
    role: 'candidate',
  },
  secretary: {
    id: '2',
    name: 'Sarah Wanjiku',
    email: 'secretary@campaign.org',
    role: 'secretary',
  },
  field_officer: {
    id: '3',
    name: 'James Ochieng',
    email: 'field@campaign.org',
    role: 'field_officer',
  },
  volunteer: {
    id: '4',
    name: 'Mary Njeri',
    email: 'volunteer@campaign.org',
    role: 'volunteer',
  },
  admin: {
    id: '5',
    name: 'Admin User',
    email: 'admin@campaign.org',
    role: 'admin',
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem('campaign_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const demoUser = demoUsers[role];
    if (demoUser) {
      setUser(demoUser);
      localStorage.setItem('campaign_user', JSON.stringify(demoUser));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campaign_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, isLoading }}>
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
