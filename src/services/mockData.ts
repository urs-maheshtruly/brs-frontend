// Mock data for the bike rental system

export interface User {
  user_id: number;
  username: string;
  mobile_number: string;
  email?: string;
  role: 'admin' | 'owner' | 'renter';
  created_at: string;
  avatar?: string;
}

export interface Provider {
  provider_id: number;
  name: string;
  mobile_number: string;
  email: string;
  door_number: string;
  colony?: string;
  area: string;
  landmark?: string;
  city: string;
  latitude: number;
  longitude: number;
  current_picture_base64?: string;
  imagetype?: string;
  imagename?: string;
  created_at: string;
  total_vehicles?: number;
  total_bookings?: number;
  rating?: number;
}

export interface Vehicle {
  vehicle_id: string;
  provider_id: number;
  provider_name?: string;
  vehicle_name: string;
  model_year: string;
  price_per_hour: number;
  price_per_day: number;
  vehicle_image: string;
  vehicle_document?: string;
  description: string;
  area: string;
  building?: string;
  door_number?: string;
  city: string;
  pin_code: string;
  location: string;
  vehicle_image_name?: string;
  vehicle_image_type?: string;
  created_at: string;
  status?: 'available' | 'booked' | 'maintenance';
  rating?: number;
  total_bookings?: number;
  features?: string[];
}

export interface Booking {
  booking_id: number;
  user_id: number;
  vehicle_id: string;
  provider_id: number;
  start_date: string;
  end_date: string;
  total_price: number;
  created_at: string;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  vehicle?: Vehicle;
  user?: User;
  provider?: Provider;
}

export interface PendingVehicle extends Vehicle {
  approval_status: 'pending' | 'approved' | 'rejected';
  rejection_reason?: string;
}

// Mock Users
export const mockUsers: User[] = [
  {
    user_id: 1,
    username: 'john_renter',
    mobile_number: '+1234567890',
    email: 'john@example.com',
    role: 'renter',
    created_at: '2024-01-15T10:00:00Z',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
  },
  {
    user_id: 2,
    username: 'sarah_rider',
    mobile_number: '+1234567891',
    email: 'sarah@example.com',
    role: 'renter',
    created_at: '2024-01-20T14:30:00Z',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
  },
  {
    user_id: 3,
    username: 'mike_cycles',
    mobile_number: '+1234567892',
    email: 'mike@example.com',
    role: 'renter',
    created_at: '2024-02-01T09:15:00Z',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
  },
];

// Mock Providers (Owners)
export const mockProviders: Provider[] = [
  {
    provider_id: 1,
    name: 'City Bikes Hub',
    mobile_number: '+1987654321',
    email: 'citybikes@example.com',
    door_number: '123',
    colony: 'Downtown',
    area: 'Central District',
    landmark: 'Near Central Park',
    city: 'New York',
    latitude: 40.7128,
    longitude: -74.006,
    created_at: '2024-01-01T00:00:00Z',
    total_vehicles: 15,
    total_bookings: 248,
    rating: 4.8,
  },
  {
    provider_id: 2,
    name: 'Green Wheels',
    mobile_number: '+1987654322',
    email: 'greenwheels@example.com',
    door_number: '456',
    colony: 'Midtown',
    area: 'Business District',
    landmark: 'Opposite Metro Station',
    city: 'New York',
    latitude: 40.7549,
    longitude: -73.984,
    created_at: '2024-01-10T00:00:00Z',
    total_vehicles: 22,
    total_bookings: 189,
    rating: 4.6,
  },
  {
    provider_id: 3,
    name: 'Urban Riders',
    mobile_number: '+1987654323',
    email: 'urbanriders@example.com',
    door_number: '789',
    colony: 'Brooklyn Heights',
    area: 'Residential Area',
    landmark: 'Next to Library',
    city: 'Brooklyn',
    latitude: 40.6892,
    longitude: -73.9857,
    created_at: '2024-01-15T00:00:00Z',
    total_vehicles: 8,
    total_bookings: 97,
    rating: 4.9,
  },
];

// Mock Vehicles
export const mockVehicles: Vehicle[] = [
  {
    vehicle_id: 'VH001',
    provider_id: 1,
    provider_name: 'City Bikes Hub',
    vehicle_name: 'Mountain Explorer Pro',
    model_year: '2024',
    price_per_hour: 8,
    price_per_day: 45,
    vehicle_image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    description: 'Premium mountain bike with 21-speed gears, hydraulic disc brakes, and comfortable suspension. Perfect for both city commutes and trail adventures.',
    area: 'Central District',
    building: 'Bike Station A',
    door_number: '123',
    city: 'New York',
    pin_code: '10001',
    location: 'Central Park West',
    created_at: '2024-01-05T00:00:00Z',
    status: 'available',
    rating: 4.9,
    total_bookings: 56,
    features: ['21-Speed Gears', 'Disc Brakes', 'Suspension', 'LED Lights'],
  },
  {
    vehicle_id: 'VH002',
    provider_id: 1,
    provider_name: 'City Bikes Hub',
    vehicle_name: 'City Cruiser Classic',
    model_year: '2023',
    price_per_hour: 5,
    price_per_day: 30,
    vehicle_image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800',
    description: 'Comfortable city bike with basket and bell. Ideal for leisurely rides and daily commutes. Step-through frame for easy mounting.',
    area: 'Central District',
    building: 'Bike Station A',
    door_number: '123',
    city: 'New York',
    pin_code: '10001',
    location: 'Central Park West',
    created_at: '2024-01-06T00:00:00Z',
    status: 'available',
    rating: 4.7,
    total_bookings: 89,
    features: ['Basket', 'Bell', 'Comfortable Seat', 'Kickstand'],
  },
  {
    vehicle_id: 'VH003',
    provider_id: 2,
    provider_name: 'Green Wheels',
    vehicle_name: 'E-Bike Thunder',
    model_year: '2024',
    price_per_hour: 15,
    price_per_day: 75,
    vehicle_image: 'https://images.unsplash.com/photo-1593764592116-bfb2a97c642a?w=800',
    description: 'Powerful electric bike with 50km range. Features pedal assist and throttle modes. Perfect for long commutes without breaking a sweat.',
    area: 'Business District',
    building: 'Green Hub',
    door_number: '456',
    city: 'New York',
    pin_code: '10002',
    location: 'Times Square',
    created_at: '2024-01-10T00:00:00Z',
    status: 'available',
    rating: 4.8,
    total_bookings: 34,
    features: ['Electric Motor', '50km Range', 'LCD Display', 'USB Charging'],
  },
  {
    vehicle_id: 'VH004',
    provider_id: 2,
    provider_name: 'Green Wheels',
    vehicle_name: 'Road Racer Elite',
    model_year: '2024',
    price_per_hour: 12,
    price_per_day: 60,
    vehicle_image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800',
    description: 'Lightweight carbon fiber road bike for speed enthusiasts. Aerodynamic design with premium Shimano components.',
    area: 'Business District',
    building: 'Green Hub',
    door_number: '456',
    city: 'New York',
    pin_code: '10002',
    location: 'Times Square',
    created_at: '2024-01-12T00:00:00Z',
    status: 'booked',
    rating: 4.9,
    total_bookings: 28,
    features: ['Carbon Frame', 'Shimano Gears', 'Clipless Pedals', 'Drop Bars'],
  },
  {
    vehicle_id: 'VH005',
    provider_id: 3,
    provider_name: 'Urban Riders',
    vehicle_name: 'Kids Adventure',
    model_year: '2023',
    price_per_hour: 4,
    price_per_day: 20,
    vehicle_image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800',
    description: 'Safe and fun kids bike with training wheel option. Bright colors and adjustable seat height. Perfect for ages 6-12.',
    area: 'Residential Area',
    building: 'Urban Station',
    door_number: '789',
    city: 'Brooklyn',
    pin_code: '11201',
    location: 'Brooklyn Bridge Park',
    created_at: '2024-01-15T00:00:00Z',
    status: 'available',
    rating: 4.6,
    total_bookings: 67,
    features: ['Training Wheels', 'Bell', 'Reflectors', 'Adjustable Seat'],
  },
  {
    vehicle_id: 'VH006',
    provider_id: 3,
    provider_name: 'Urban Riders',
    vehicle_name: 'Tandem Fun',
    model_year: '2023',
    price_per_hour: 18,
    price_per_day: 90,
    vehicle_image: 'https://images.unsplash.com/photo-1505705694340-019e1e335916?w=800',
    description: 'Two-person tandem bike for couples or friends. Synchronized pedaling system with comfortable dual seats.',
    area: 'Residential Area',
    building: 'Urban Station',
    door_number: '789',
    city: 'Brooklyn',
    pin_code: '11201',
    location: 'Brooklyn Bridge Park',
    created_at: '2024-01-18T00:00:00Z',
    status: 'available',
    rating: 4.7,
    total_bookings: 23,
    features: ['Two Seats', 'Dual Handlebars', 'Extra Storage', 'Bell'],
  },
  {
    vehicle_id: 'VH007',
    provider_id: 1,
    provider_name: 'City Bikes Hub',
    vehicle_name: 'Folding Compact',
    model_year: '2024',
    price_per_hour: 7,
    price_per_day: 40,
    vehicle_image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=800',
    description: 'Foldable bike perfect for commuters. Compact when folded, fits in car trunks and public transit.',
    area: 'Central District',
    building: 'Bike Station A',
    door_number: '123',
    city: 'New York',
    pin_code: '10001',
    location: 'Central Park West',
    created_at: '2024-01-20T00:00:00Z',
    status: 'maintenance',
    rating: 4.5,
    total_bookings: 45,
    features: ['Foldable', 'Lightweight', 'Carry Bag', 'Quick Release'],
  },
  {
    vehicle_id: 'VH008',
    provider_id: 2,
    provider_name: 'Green Wheels',
    vehicle_name: 'Cargo Master',
    model_year: '2023',
    price_per_hour: 10,
    price_per_day: 55,
    vehicle_image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=800',
    description: 'Heavy-duty cargo bike with large front basket. Great for grocery runs and moving small loads around the city.',
    area: 'Business District',
    building: 'Green Hub',
    door_number: '456',
    city: 'New York',
    pin_code: '10002',
    location: 'Times Square',
    created_at: '2024-01-22T00:00:00Z',
    status: 'available',
    rating: 4.4,
    total_bookings: 31,
    features: ['Large Cargo Box', 'Electric Assist', 'Sturdy Frame', 'Parking Brake'],
  },
];

// Mock Bookings
export const mockBookings: Booking[] = [
  {
    booking_id: 1,
    user_id: 1,
    vehicle_id: 'VH001',
    provider_id: 1,
    start_date: '2024-02-10T09:00:00Z',
    end_date: '2024-02-10T17:00:00Z',
    total_price: 64,
    created_at: '2024-02-08T14:30:00Z',
    status: 'completed',
  },
  {
    booking_id: 2,
    user_id: 1,
    vehicle_id: 'VH003',
    provider_id: 2,
    start_date: '2024-02-15T10:00:00Z',
    end_date: '2024-02-15T18:00:00Z',
    total_price: 120,
    created_at: '2024-02-12T11:00:00Z',
    status: 'confirmed',
  },
  {
    booking_id: 3,
    user_id: 2,
    vehicle_id: 'VH002',
    provider_id: 1,
    start_date: '2024-02-14T08:00:00Z',
    end_date: '2024-02-14T20:00:00Z',
    total_price: 60,
    created_at: '2024-02-11T16:45:00Z',
    status: 'active',
  },
  {
    booking_id: 4,
    user_id: 3,
    vehicle_id: 'VH005',
    provider_id: 3,
    start_date: '2024-02-16T11:00:00Z',
    end_date: '2024-02-16T15:00:00Z',
    total_price: 16,
    created_at: '2024-02-14T09:20:00Z',
    status: 'pending',
  },
  {
    booking_id: 5,
    user_id: 1,
    vehicle_id: 'VH006',
    provider_id: 3,
    start_date: '2024-02-20T09:00:00Z',
    end_date: '2024-02-20T13:00:00Z',
    total_price: 72,
    created_at: '2024-02-15T10:00:00Z',
    status: 'cancelled',
  },
];

// Mock Pending Vehicles (for admin approval)
export const mockPendingVehicles: PendingVehicle[] = [
  {
    vehicle_id: 'PV001',
    provider_id: 2,
    provider_name: 'Green Wheels',
    vehicle_name: 'Speed Demon X',
    model_year: '2024',
    price_per_hour: 20,
    price_per_day: 100,
    vehicle_image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    description: 'High-performance racing bike for professional riders.',
    area: 'Business District',
    building: 'Green Hub',
    city: 'New York',
    pin_code: '10002',
    location: 'Times Square',
    created_at: '2024-02-01T00:00:00Z',
    approval_status: 'pending',
    features: ['Carbon Frame', 'Aero Wheels', 'Electronic Shifting'],
  },
  {
    vehicle_id: 'PV002',
    provider_id: 3,
    provider_name: 'Urban Riders',
    vehicle_name: 'Beach Cruiser Deluxe',
    model_year: '2023',
    price_per_hour: 6,
    price_per_day: 35,
    vehicle_image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800',
    description: 'Stylish beach cruiser with wide tires and comfortable ride.',
    area: 'Residential Area',
    building: 'Urban Station',
    city: 'Brooklyn',
    pin_code: '11201',
    location: 'Brooklyn Bridge Park',
    created_at: '2024-02-03T00:00:00Z',
    approval_status: 'pending',
    features: ['Wide Tires', 'Cup Holder', 'Rear Rack'],
  },
];

// Admin user for login
export const mockAdminUser = {
  user_id: 100,
  username: 'admin',
  email: 'admin@bikerent.com',
  role: 'admin' as const,
  created_at: '2024-01-01T00:00:00Z',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
};

// Dashboard statistics
export const mockDashboardStats = {
  admin: {
    totalUsers: 156,
    totalProviders: 23,
    totalVehicles: 89,
    totalBookings: 1247,
    revenue: 45890,
    pendingApprovals: 5,
    activeBookings: 34,
    monthlyGrowth: 12.5,
  },
  owner: {
    totalVehicles: 8,
    activeBookings: 5,
    totalEarnings: 2450,
    pendingVehicles: 1,
    monthlyBookings: 28,
    averageRating: 4.7,
    topVehicle: 'Mountain Explorer Pro',
    revenueGrowth: 8.3,
  },
  renter: {
    totalBookings: 12,
    activeBookings: 1,
    totalSpent: 485,
    favoriteVehicles: 3,
    upcomingBookings: 2,
    savedAmount: 65,
    memberSince: '2024-01-15',
    loyaltyPoints: 250,
  },
};
