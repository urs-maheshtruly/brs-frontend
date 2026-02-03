import { simulateDelay } from './axios';
import {
  mockUsers,
  mockProviders,
  mockVehicles,
  mockBookings,
  mockPendingVehicles,
  mockDashboardStats,
  User,
  Provider,
  Vehicle,
  Booking,
  PendingVehicle,
} from './mockData';

export interface AdminStats {
  totalUsers: number;
  totalProviders: number;
  totalVehicles: number;
  totalBookings: number;
  revenue: number;
  pendingApprovals: number;
  activeBookings: number;
  monthlyGrowth: number;
}

export interface UserFilters {
  role?: string;
  search?: string;
  status?: string;
}

export interface ProviderFilters {
  search?: string;
  city?: string;
  status?: string;
}

const adminService = {
  // Get admin dashboard stats
  async getDashboardStats(): Promise<AdminStats> {
    await simulateDelay(400, 800);
    return mockDashboardStats.admin;
  },

  // Get all users
  async getAllUsers(filters?: UserFilters): Promise<User[]> {
    await simulateDelay(400, 700);

    let users = [...mockUsers];

    if (filters) {
      if (filters.role) {
        users = users.filter((u) => u.role === filters.role);
      }

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        users = users.filter(
          (u) =>
            u.username.toLowerCase().includes(searchLower) ||
            u.email?.toLowerCase().includes(searchLower) ||
            u.mobile_number.includes(filters.search!)
        );
      }
    }

    return users;
  },

  // Get user by ID
  async getUserById(userId: number): Promise<User | null> {
    await simulateDelay(300, 500);
    return mockUsers.find((u) => u.user_id === userId) || null;
  },

  // Update user status
  async updateUserStatus(userId: number, status: 'active' | 'suspended' | 'banned'): Promise<User> {
    await simulateDelay(400, 700);

    const user = mockUsers.find((u) => u.user_id === userId);
    if (!user) {
      throw new Error('User not found');
    }

    return { ...user };
  },

  // Delete user
  async deleteUser(userId: number): Promise<void> {
    await simulateDelay(400, 700);

    const user = mockUsers.find((u) => u.user_id === userId);
    if (!user) {
      throw new Error('User not found');
    }
  },

  // Get all providers
  async getAllProviders(filters?: ProviderFilters): Promise<Provider[]> {
    await simulateDelay(400, 700);

    let providers = [...mockProviders];

    if (filters) {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        providers = providers.filter(
          (p) =>
            p.name.toLowerCase().includes(searchLower) ||
            p.email.toLowerCase().includes(searchLower)
        );
      }

      if (filters.city) {
        providers = providers.filter((p) =>
          p.city.toLowerCase().includes(filters.city!.toLowerCase())
        );
      }
    }

    return providers;
  },

  // Get provider by ID
  async getProviderById(providerId: number): Promise<Provider | null> {
    await simulateDelay(300, 500);
    return mockProviders.find((p) => p.provider_id === providerId) || null;
  },

  // Update provider status
  async updateProviderStatus(
    providerId: number,
    status: 'active' | 'suspended' | 'banned'
  ): Promise<Provider> {
    await simulateDelay(400, 700);

    const provider = mockProviders.find((p) => p.provider_id === providerId);
    if (!provider) {
      throw new Error('Provider not found');
    }

    return { ...provider };
  },

  // Get all vehicles (admin view)
  async getAllVehicles(): Promise<Vehicle[]> {
    await simulateDelay(400, 700);
    return [...mockVehicles];
  },

  // Get pending vehicle approvals
  async getPendingVehicles(): Promise<PendingVehicle[]> {
    await simulateDelay(400, 700);
    return [...mockPendingVehicles];
  },

  // Approve vehicle
  async approveVehicle(vehicleId: string): Promise<void> {
    await simulateDelay(400, 700);

    const vehicle = mockPendingVehicles.find((v) => v.vehicle_id === vehicleId);
    if (!vehicle) {
      throw new Error('Pending vehicle not found');
    }
  },

  // Reject vehicle
  async rejectVehicle(vehicleId: string, reason: string): Promise<void> {
    await simulateDelay(400, 700);

    const vehicle = mockPendingVehicles.find((v) => v.vehicle_id === vehicleId);
    if (!vehicle) {
      throw new Error('Pending vehicle not found');
    }
  },

  // Get all bookings (admin view)
  async getAllBookings(): Promise<Booking[]> {
    await simulateDelay(400, 700);

    return mockBookings.map((booking) => {
      const vehicle = mockVehicles.find((v) => v.vehicle_id === booking.vehicle_id);
      const user = mockUsers.find((u) => u.user_id === booking.user_id);
      const provider = mockProviders.find((p) => p.provider_id === booking.provider_id);

      return {
        ...booking,
        vehicle,
        user,
        provider,
      };
    });
  },

  // Get revenue analytics
  async getRevenueAnalytics(period: 'week' | 'month' | 'year' = 'month'): Promise<{
    labels: string[];
    revenue: number[];
    bookings: number[];
  }> {
    await simulateDelay(400, 700);

    // Mock data for charts
    if (period === 'week') {
      return {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        revenue: [1200, 1800, 1400, 2100, 2500, 3200, 2800],
        bookings: [8, 12, 10, 15, 18, 24, 20],
      };
    } else if (period === 'month') {
      return {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        revenue: [8500, 9200, 11000, 12500],
        bookings: [65, 72, 89, 95],
      };
    } else {
      return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        revenue: [28000, 32000, 35000, 38000, 42000, 45000, 48000, 52000, 55000, 58000, 62000, 68000],
        bookings: [210, 245, 268, 290, 320, 345, 368, 398, 420, 445, 475, 512],
      };
    }
  },

  // Get user growth analytics
  async getUserGrowthAnalytics(): Promise<{
    labels: string[];
    users: number[];
    providers: number[];
  }> {
    await simulateDelay(400, 700);

    return {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      users: [45, 68, 92, 115, 138, 156],
      providers: [5, 8, 12, 16, 20, 23],
    };
  },

  // Get vehicle statistics
  async getVehicleStats(): Promise<{
    total: number;
    available: number;
    booked: number;
    maintenance: number;
    pending: number;
  }> {
    await simulateDelay(300, 500);

    return {
      total: mockVehicles.length,
      available: mockVehicles.filter((v) => v.status === 'available').length,
      booked: mockVehicles.filter((v) => v.status === 'booked').length,
      maintenance: mockVehicles.filter((v) => v.status === 'maintenance').length,
      pending: mockPendingVehicles.length,
    };
  },

  // Get recent activity
  async getRecentActivity(): Promise<
    {
      id: number;
      type: 'booking' | 'user' | 'vehicle' | 'provider';
      message: string;
      timestamp: string;
    }[]
  > {
    await simulateDelay(300, 500);

    return [
      {
        id: 1,
        type: 'booking',
        message: 'New booking #5 created by john_renter',
        timestamp: '2024-02-15T10:30:00Z',
      },
      {
        id: 2,
        type: 'vehicle',
        message: 'Speed Demon X submitted for approval by Green Wheels',
        timestamp: '2024-02-15T09:45:00Z',
      },
      {
        id: 3,
        type: 'user',
        message: 'New renter mike_cycles registered',
        timestamp: '2024-02-14T16:20:00Z',
      },
      {
        id: 4,
        type: 'provider',
        message: 'Urban Riders updated their profile',
        timestamp: '2024-02-14T14:15:00Z',
      },
      {
        id: 5,
        type: 'booking',
        message: 'Booking #3 marked as completed',
        timestamp: '2024-02-14T12:00:00Z',
      },
    ];
  },

  // Export data (mock)
  async exportData(type: 'users' | 'providers' | 'bookings' | 'vehicles'): Promise<Blob> {
    await simulateDelay(600, 1000);

    // In real implementation, this would generate CSV/Excel
    const mockCsv = `id,name,email,created_at\n1,John,john@example.com,2024-01-15`;
    return new Blob([mockCsv], { type: 'text/csv' });
  },
};

export default adminService;
