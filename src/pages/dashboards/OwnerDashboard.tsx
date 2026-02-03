import React from 'react';
import { Bike, Calendar, DollarSign, Plus, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCard from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { mockDashboardStats } from '@/services/mockData';

const OwnerDashboard: React.FC = () => {
  const stats = mockDashboardStats.owner;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Owner Dashboard</h1>
          <p className="text-muted-foreground">Manage your bike listings and bookings</p>
        </div>
        <Link to="/owner/bikes/new">
          <Button className="bg-gradient-primary"><Plus className="mr-2 h-4 w-4" />Add Bike</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Bike} title="Total Bikes" value={stats.totalVehicles} variant="primary" />
        <StatCard icon={Calendar} title="Active Bookings" value={stats.activeBookings} variant="success" />
        <StatCard icon={DollarSign} title="Total Earnings" value={`$${stats.totalEarnings}`} variant="warning" />
        <StatCard icon={TrendingUp} title="Avg Rating" value={stats.averageRating} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link to="/owner/bikes" className="card-interactive p-6">
          <Bike className="h-8 w-8 text-primary mb-3" />
          <h3 className="font-semibold text-lg">Manage Bikes</h3>
          <p className="text-muted-foreground text-sm">View and edit your bike listings</p>
        </Link>
        <Link to="/owner/bookings" className="card-interactive p-6">
          <Calendar className="h-8 w-8 text-accent mb-3" />
          <h3 className="font-semibold text-lg">View Bookings</h3>
          <p className="text-muted-foreground text-sm">Manage incoming booking requests</p>
        </Link>
      </div>
    </div>
  );
};

export default OwnerDashboard;
