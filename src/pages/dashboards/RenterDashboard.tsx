import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bike, Calendar, DollarSign, Users, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import StatCard from '@/components/StatCard';
import BookingCard from '@/components/BookingCard';
import { StatCardSkeleton, BookingCardSkeleton } from '@/components/Skeleton';
import { Button } from '@/components/ui/button';
import bookingsService from '@/services/bookings.service';
import { mockDashboardStats } from '@/services/mockData';
import { Booking } from '@/services/mockData';

const RenterDashboard: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const stats = mockDashboardStats.renter;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await bookingsService.getRenterBookings(1);
        setBookings(data.slice(0, 3));
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Welcome back! 👋</h1>
        <p className="text-muted-foreground">Here's what's happening with your rentals</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard icon={Calendar} title="Total Bookings" value={stats.totalBookings} variant="primary" />
            <StatCard icon={Clock} title="Active Bookings" value={stats.activeBookings} variant="success" />
            <StatCard icon={DollarSign} title="Total Spent" value={`$${stats.totalSpent}`} />
            <StatCard icon={TrendingUp} title="Loyalty Points" value={stats.loyaltyPoints} variant="warning" />
          </>
        )}
      </div>

      {/* Recent Bookings */}
      <div className="card-elevated p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Bookings</h2>
          <Link to="/renter/bookings">
            <Button variant="ghost" size="sm">View All <ArrowRight className="ml-1 h-4 w-4" /></Button>
          </Link>
        </div>
        <div className="space-y-4">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => <BookingCardSkeleton key={i} />)
          ) : (
            bookings.map((booking) => <BookingCard key={booking.booking_id} booking={booking} showActions={false} />)
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Link to="/bikes" className="card-interactive p-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Bike className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">Browse Bikes</h3>
            <p className="text-sm text-muted-foreground">Find your next ride</p>
          </div>
        </Link>
        <Link to="/renter/bookings" className="card-interactive p-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <Calendar className="h-6 w-6 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold">My Bookings</h3>
            <p className="text-sm text-muted-foreground">Manage your reservations</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default RenterDashboard;
