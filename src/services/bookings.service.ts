import { simulateDelay } from './axios';
import { mockBookings, mockVehicles, mockUsers, mockProviders, Booking, Vehicle } from './mockData';

export interface CreateBookingData {
  vehicle_id: string;
  start_date: string;
  end_date: string;
}

export interface BookingFilters {
  status?: string;
  startDate?: string;
  endDate?: string;
}

// Helper to enrich booking with related data
const enrichBooking = (booking: Booking): Booking => {
  const vehicle = mockVehicles.find((v) => v.vehicle_id === booking.vehicle_id);
  const user = mockUsers.find((u) => u.user_id === booking.user_id);
  const provider = mockProviders.find((p) => p.provider_id === booking.provider_id);

  return {
    ...booking,
    vehicle: vehicle as Vehicle,
    user: user,
    provider: provider,
  };
};

const bookingsService = {
  // Get all bookings for current renter
  async getRenterBookings(userId?: number, filters?: BookingFilters): Promise<Booking[]> {
    await simulateDelay(400, 800);

    let bookings = mockBookings.filter((b) => !userId || b.user_id === userId);

    if (filters) {
      if (filters.status) {
        bookings = bookings.filter((b) => b.status === filters.status);
      }

      if (filters.startDate) {
        bookings = bookings.filter(
          (b) => new Date(b.start_date) >= new Date(filters.startDate!)
        );
      }

      if (filters.endDate) {
        bookings = bookings.filter(
          (b) => new Date(b.end_date) <= new Date(filters.endDate!)
        );
      }
    }

    return bookings.map(enrichBooking);
  },

  // Get all bookings for provider (owner)
  async getProviderBookings(providerId: number, filters?: BookingFilters): Promise<Booking[]> {
    await simulateDelay(400, 800);

    let bookings = mockBookings.filter((b) => b.provider_id === providerId);

    if (filters) {
      if (filters.status) {
        bookings = bookings.filter((b) => b.status === filters.status);
      }
    }

    return bookings.map(enrichBooking);
  },

  // Get all bookings (for admin)
  async getAllBookings(filters?: BookingFilters): Promise<Booking[]> {
    await simulateDelay(400, 800);

    let bookings = [...mockBookings];

    if (filters) {
      if (filters.status) {
        bookings = bookings.filter((b) => b.status === filters.status);
      }
    }

    return bookings.map(enrichBooking);
  },

  // Get booking by ID
  async getBookingById(bookingId: number): Promise<Booking | null> {
    await simulateDelay(300, 600);

    const booking = mockBookings.find((b) => b.booking_id === bookingId);
    return booking ? enrichBooking(booking) : null;
  },

  // Create new booking
  async createBooking(data: CreateBookingData): Promise<Booking> {
    await simulateDelay(600, 1000);

    const vehicle = mockVehicles.find((v) => v.vehicle_id === data.vehicle_id);
    if (!vehicle) {
      throw new Error('Vehicle not found');
    }

    if (vehicle.status !== 'available') {
      throw new Error('Vehicle is not available for booking');
    }

    // Calculate total price
    const startDate = new Date(data.start_date);
    const endDate = new Date(data.end_date);
    const hours = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60));
    const days = Math.ceil(hours / 24);

    let totalPrice: number;
    if (days >= 1) {
      totalPrice = days * vehicle.price_per_day;
    } else {
      totalPrice = hours * vehicle.price_per_hour;
    }

    const newBooking: Booking = {
      booking_id: mockBookings.length + 1,
      user_id: 1, // Would come from auth context
      vehicle_id: data.vehicle_id,
      provider_id: vehicle.provider_id,
      start_date: data.start_date,
      end_date: data.end_date,
      total_price: totalPrice,
      created_at: new Date().toISOString(),
      status: 'pending',
    };

    return enrichBooking(newBooking);
  },

  // Cancel booking
  async cancelBooking(bookingId: number): Promise<Booking> {
    await simulateDelay(400, 700);

    const booking = mockBookings.find((b) => b.booking_id === bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    if (booking.status === 'completed' || booking.status === 'cancelled') {
      throw new Error('Cannot cancel this booking');
    }

    const updatedBooking = { ...booking, status: 'cancelled' as const };
    return enrichBooking(updatedBooking);
  },

  // Confirm booking (for owner/admin)
  async confirmBooking(bookingId: number): Promise<Booking> {
    await simulateDelay(400, 700);

    const booking = mockBookings.find((b) => b.booking_id === bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    if (booking.status !== 'pending') {
      throw new Error('Booking cannot be confirmed');
    }

    const updatedBooking = { ...booking, status: 'confirmed' as const };
    return enrichBooking(updatedBooking);
  },

  // Complete booking
  async completeBooking(bookingId: number): Promise<Booking> {
    await simulateDelay(400, 700);

    const booking = mockBookings.find((b) => b.booking_id === bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    const updatedBooking = { ...booking, status: 'completed' as const };
    return enrichBooking(updatedBooking);
  },

  // Get booking statistics
  async getBookingStats(role: string, id?: number): Promise<{
    total: number;
    pending: number;
    confirmed: number;
    active: number;
    completed: number;
    cancelled: number;
    revenue: number;
  }> {
    await simulateDelay(300, 600);

    let bookings = mockBookings;

    if (role === 'renter' && id) {
      bookings = bookings.filter((b) => b.user_id === id);
    } else if (role === 'owner' && id) {
      bookings = bookings.filter((b) => b.provider_id === id);
    }

    return {
      total: bookings.length,
      pending: bookings.filter((b) => b.status === 'pending').length,
      confirmed: bookings.filter((b) => b.status === 'confirmed').length,
      active: bookings.filter((b) => b.status === 'active').length,
      completed: bookings.filter((b) => b.status === 'completed').length,
      cancelled: bookings.filter((b) => b.status === 'cancelled').length,
      revenue: bookings
        .filter((b) => b.status === 'completed')
        .reduce((sum, b) => sum + b.total_price, 0),
    };
  },

  // Check vehicle availability
  async checkAvailability(
    vehicleId: string,
    startDate: string,
    endDate: string
  ): Promise<boolean> {
    await simulateDelay(300, 500);

    const vehicle = mockVehicles.find((v) => v.vehicle_id === vehicleId);
    if (!vehicle || vehicle.status !== 'available') {
      return false;
    }

    // Check for conflicting bookings
    const conflictingBooking = mockBookings.find((b) => {
      if (b.vehicle_id !== vehicleId) return false;
      if (b.status === 'cancelled' || b.status === 'completed') return false;

      const bookingStart = new Date(b.start_date);
      const bookingEnd = new Date(b.end_date);
      const requestStart = new Date(startDate);
      const requestEnd = new Date(endDate);

      return requestStart < bookingEnd && requestEnd > bookingStart;
    });

    return !conflictingBooking;
  },

  // Calculate booking price
  async calculatePrice(
    vehicleId: string,
    startDate: string,
    endDate: string
  ): Promise<{ hourlyRate: number; dailyRate: number; hours: number; days: number; total: number }> {
    await simulateDelay(200, 400);

    const vehicle = mockVehicles.find((v) => v.vehicle_id === vehicleId);
    if (!vehicle) {
      throw new Error('Vehicle not found');
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const hours = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60));
    const days = Math.ceil(hours / 24);

    let total: number;
    if (days >= 1) {
      total = days * vehicle.price_per_day;
    } else {
      total = hours * vehicle.price_per_hour;
    }

    return {
      hourlyRate: vehicle.price_per_hour,
      dailyRate: vehicle.price_per_day,
      hours,
      days,
      total,
    };
  },
};

export default bookingsService;
