import { simulateDelay } from './axios';
import { mockUsers, mockProviders, mockAdminUser, User, Provider } from './mockData';

export interface LoginCredentials {
  email: string;
  password: string;
  role: 'admin' | 'owner' | 'renter';
}

export interface RegisterRenterData {
  username: string;
  mobile_number: string;
  email: string;
  pin: string;
}

export interface RegisterOwnerData {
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
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User | Provider | typeof mockAdminUser;
  role: 'admin' | 'owner' | 'renter';
  message?: string;
}

const authService = {
  // Login
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await simulateDelay(500, 1000);

    // Simulate authentication logic
    const { email, password, role } = credentials;

    // Mock validation
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // Simulate different role logins
    let user: User | Provider | typeof mockAdminUser;
    let token: string;

    switch (role) {
      case 'admin':
        if (email === 'admin@bikerent.com' && password === 'admin123') {
          user = mockAdminUser;
          token = 'mock-jwt-token-admin-' + Date.now();
        } else {
          throw new Error('Invalid admin credentials');
        }
        break;

      case 'owner':
        const provider = mockProviders.find((p) => p.email === email);
        if (provider && password === 'password123') {
          user = provider;
          token = 'mock-jwt-token-owner-' + Date.now();
        } else {
          throw new Error('Invalid owner credentials');
        }
        break;

      case 'renter':
        const renter = mockUsers.find((u) => u.email === email);
        if (renter && password === 'password123') {
          user = renter;
          token = 'mock-jwt-token-renter-' + Date.now();
        } else {
          throw new Error('Invalid renter credentials');
        }
        break;

      default:
        throw new Error('Invalid role');
    }

    // Store token and user data
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify({ ...user, role }));
    localStorage.setItem('userRole', role);

    return {
      success: true,
      token,
      user,
      role,
      message: 'Login successful',
    };
  },

  // Register Renter
  async registerRenter(data: RegisterRenterData): Promise<AuthResponse> {
    await simulateDelay(500, 1000);

    // Validate required fields
    if (!data.username || !data.email || !data.mobile_number || !data.pin) {
      throw new Error('All fields are required');
    }

    // Check if email already exists
    const existingUser = mockUsers.find((u) => u.email === data.email);
    if (existingUser) {
      throw new Error('Email already registered');
    }

    // Create new user
    const newUser: User = {
      user_id: mockUsers.length + 1,
      username: data.username,
      mobile_number: data.mobile_number,
      email: data.email,
      role: 'renter',
      created_at: new Date().toISOString(),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.username}`,
    };

    const token = 'mock-jwt-token-renter-' + Date.now();

    // Store auth data
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(newUser));
    localStorage.setItem('userRole', 'renter');

    return {
      success: true,
      token,
      user: newUser,
      role: 'renter',
      message: 'Registration successful',
    };
  },

  // Register Owner
  async registerOwner(data: RegisterOwnerData): Promise<AuthResponse> {
    await simulateDelay(500, 1000);

    // Validate required fields
    if (!data.name || !data.email || !data.password) {
      throw new Error('All fields are required');
    }

    // Check if email already exists
    const existingProvider = mockProviders.find((p) => p.email === data.email);
    if (existingProvider) {
      throw new Error('Email already registered');
    }

    // Create new provider
    const newProvider: Provider = {
      provider_id: mockProviders.length + 1,
      name: data.name,
      email: data.email,
      mobile_number: data.mobile_number,
      door_number: data.door_number,
      colony: data.colony,
      area: data.area,
      landmark: data.landmark,
      city: data.city,
      latitude: data.latitude || 40.7128,
      longitude: data.longitude || -74.006,
      created_at: new Date().toISOString(),
      total_vehicles: 0,
      total_bookings: 0,
      rating: 0,
    };

    const token = 'mock-jwt-token-owner-' + Date.now();

    // Store auth data
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify({ ...newProvider, role: 'owner' }));
    localStorage.setItem('userRole', 'owner');

    return {
      success: true,
      token,
      user: newProvider,
      role: 'owner',
      message: 'Registration successful',
    };
  },

  // Logout
  async logout(): Promise<void> {
    await simulateDelay(200, 400);
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
  },

  // Get current user
  getCurrentUser(): (User & { role: string }) | null {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  },

  // Get current role
  getCurrentRole(): string | null {
    return localStorage.getItem('userRole');
  },

  // Check if authenticated
  isAuthenticated(): boolean {
    return !!localStorage.getItem('authToken');
  },

  // Verify token (mock)
  async verifyToken(): Promise<boolean> {
    await simulateDelay(100, 300);
    const token = localStorage.getItem('authToken');
    return !!token;
  },
};

export default authService;
