import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import authService from '@/services/auth.service';
import { User, Provider } from '@/services/mockData';

type UserRole = 'admin' | 'owner' | 'renter' | null;

interface AuthUser extends Partial<User>, Partial<Provider> {
  role: UserRole;
}

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role: 'admin' | 'owner' | 'renter') => Promise<void>;
  registerRenter: (data: {
    username: string;
    mobile_number: string;
    email: string;
    pin: string;
  }) => Promise<void>;
  registerOwner: (data: {
    name: string;
    email: string;
    mobile_number: string;
    password: string;
    door_number: string;
    colony?: string;
    area: string;
    landmark?: string;
    city: string;
    latitude: number;
    longitude: number;
  }) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    const initAuth = async () => {
      try {
        const isValid = await authService.verifyToken();
        if (isValid) {
          const currentUser = authService.getCurrentUser();
          const currentRole = authService.getCurrentRole() as UserRole;
          if (currentUser && currentRole) {
            setUser({ ...currentUser, role: currentRole });
            setRole(currentRole);
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string, loginRole: 'admin' | 'owner' | 'renter') => {
    setIsLoading(true);
    try {
      const response = await authService.login({ email, password, role: loginRole });
      setUser({ ...response.user, role: response.role } as AuthUser);
      setRole(response.role);
    } finally {
      setIsLoading(false);
    }
  };

  const registerRenter = async (data: {
    username: string;
    mobile_number: string;
    email: string;
    pin: string;
  }) => {
    setIsLoading(true);
    try {
      const response = await authService.registerRenter(data);
      setUser({ ...response.user, role: response.role } as AuthUser);
      setRole(response.role);
    } finally {
      setIsLoading(false);
    }
  };

  const registerOwner = async (data: {
    name: string;
    email: string;
    mobile_number: string;
    password: string;
    door_number: string;
    colony?: string;
    area: string;
    landmark?: string;
    city: string;
    latitude: number;
    longitude: number;
  }) => {
    setIsLoading(true);
    try {
      const response = await authService.registerOwner(data);
      setUser({ ...response.user, role: response.role } as AuthUser);
      setRole(response.role);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await authService.logout();
      setUser(null);
      setRole(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated: !!user,
        isLoading,
        login,
        registerRenter,
        registerOwner,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
