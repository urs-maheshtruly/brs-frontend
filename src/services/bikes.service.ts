import { simulateDelay } from './axios';
import { mockVehicles, mockPendingVehicles, Vehicle, PendingVehicle } from './mockData';

export interface VehicleFilters {
  city?: string;
  area?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: string;
  search?: string;
  sortBy?: 'price_low' | 'price_high' | 'rating' | 'newest';
}

export interface CreateVehicleData {
  vehicle_name: string;
  model_year: string;
  price_per_hour: number;
  price_per_day: number;
  description: string;
  area: string;
  city: string;
  pin_code: string;
  location: string;
  building?: string;
  door_number?: string;
  vehicle_image?: File;
  vehicle_document?: File;
  features?: string[];
}

const bikesService = {
  // Get all available bikes
  async getAllBikes(filters?: VehicleFilters): Promise<Vehicle[]> {
    await simulateDelay(400, 800);

    let bikes = [...mockVehicles];

    if (filters) {
      // Filter by city
      if (filters.city) {
        bikes = bikes.filter((b) =>
          b.city.toLowerCase().includes(filters.city!.toLowerCase())
        );
      }

      // Filter by area
      if (filters.area) {
        bikes = bikes.filter((b) =>
          b.area.toLowerCase().includes(filters.area!.toLowerCase())
        );
      }

      // Filter by price range
      if (filters.minPrice !== undefined) {
        bikes = bikes.filter((b) => b.price_per_hour >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        bikes = bikes.filter((b) => b.price_per_hour <= filters.maxPrice!);
      }

      // Filter by status
      if (filters.status) {
        bikes = bikes.filter((b) => b.status === filters.status);
      }

      // Search by name or description
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        bikes = bikes.filter(
          (b) =>
            b.vehicle_name.toLowerCase().includes(searchLower) ||
            b.description.toLowerCase().includes(searchLower)
        );
      }

      // Sort
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'price_low':
            bikes.sort((a, b) => a.price_per_hour - b.price_per_hour);
            break;
          case 'price_high':
            bikes.sort((a, b) => b.price_per_hour - a.price_per_hour);
            break;
          case 'rating':
            bikes.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            break;
          case 'newest':
            bikes.sort(
              (a, b) =>
                new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
            );
            break;
        }
      }
    }

    return bikes;
  },

  // Get bike by ID
  async getBikeById(vehicleId: string): Promise<Vehicle | null> {
    await simulateDelay(300, 600);

    const bike = mockVehicles.find((v) => v.vehicle_id === vehicleId);
    return bike || null;
  },

  // Get bikes by provider (owner)
  async getBikesByProvider(providerId: number): Promise<Vehicle[]> {
    await simulateDelay(400, 700);

    return mockVehicles.filter((v) => v.provider_id === providerId);
  },

  // Get featured bikes (for homepage)
  async getFeaturedBikes(): Promise<Vehicle[]> {
    await simulateDelay(300, 500);

    return mockVehicles
      .filter((v) => v.status === 'available')
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 4);
  },

  // Get nearby bikes (mock implementation)
  async getNearbyBikes(lat: number, lng: number, radius: number = 10): Promise<Vehicle[]> {
    await simulateDelay(400, 800);

    // In real implementation, this would use geospatial queries
    // For mock, just return available bikes
    return mockVehicles.filter((v) => v.status === 'available').slice(0, 6);
  },

  // Create new vehicle listing (for owners)
  async createVehicle(data: CreateVehicleData): Promise<PendingVehicle> {
    await simulateDelay(600, 1000);

    const newVehicle: PendingVehicle = {
      vehicle_id: 'PV' + Date.now(),
      provider_id: 1, // Would come from auth context in real app
      vehicle_name: data.vehicle_name,
      model_year: data.model_year,
      price_per_hour: data.price_per_hour,
      price_per_day: data.price_per_day,
      vehicle_image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      description: data.description,
      area: data.area,
      building: data.building,
      door_number: data.door_number,
      city: data.city,
      pin_code: data.pin_code,
      location: data.location,
      created_at: new Date().toISOString(),
      approval_status: 'pending',
      features: data.features || [],
    };

    return newVehicle;
  },

  // Update vehicle
  async updateVehicle(vehicleId: string, data: Partial<Vehicle>): Promise<Vehicle> {
    await simulateDelay(500, 800);

    const vehicleIndex = mockVehicles.findIndex((v) => v.vehicle_id === vehicleId);
    if (vehicleIndex === -1) {
      throw new Error('Vehicle not found');
    }

    const updatedVehicle = { ...mockVehicles[vehicleIndex], ...data };
    return updatedVehicle;
  },

  // Delete vehicle
  async deleteVehicle(vehicleId: string): Promise<void> {
    await simulateDelay(400, 700);

    const vehicleIndex = mockVehicles.findIndex((v) => v.vehicle_id === vehicleId);
    if (vehicleIndex === -1) {
      throw new Error('Vehicle not found');
    }

    // In real implementation, this would delete from database
    return;
  },

  // Get pending vehicles (for admin)
  async getPendingVehicles(): Promise<PendingVehicle[]> {
    await simulateDelay(400, 700);

    return mockPendingVehicles;
  },

  // Approve vehicle (admin)
  async approveVehicle(vehicleId: string): Promise<void> {
    await simulateDelay(400, 700);

    const vehicle = mockPendingVehicles.find((v) => v.vehicle_id === vehicleId);
    if (!vehicle) {
      throw new Error('Vehicle not found');
    }

    // In real implementation, this would move to approved vehicles
    return;
  },

  // Reject vehicle (admin)
  async rejectVehicle(vehicleId: string, reason: string): Promise<void> {
    await simulateDelay(400, 700);

    const vehicle = mockPendingVehicles.find((v) => v.vehicle_id === vehicleId);
    if (!vehicle) {
      throw new Error('Vehicle not found');
    }

    // In real implementation, this would update rejection status
    return;
  },

  // Get available cities (for filters)
  async getAvailableCities(): Promise<string[]> {
    await simulateDelay(200, 400);

    const cities = [...new Set(mockVehicles.map((v) => v.city))];
    return cities;
  },

  // Get available areas (for filters)
  async getAvailableAreas(city?: string): Promise<string[]> {
    await simulateDelay(200, 400);

    let vehicles = mockVehicles;
    if (city) {
      vehicles = vehicles.filter((v) => v.city === city);
    }

    const areas = [...new Set(vehicles.map((v) => v.area))];
    return areas;
  },
};

export default bikesService;
