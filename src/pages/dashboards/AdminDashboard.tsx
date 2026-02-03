import React from 'react';
import { Users, Bike, Calendar, DollarSign, CheckCircle, TrendingUp } from 'lucide-react';
import StatCard from '@/components/StatCard';
import { mockDashboardStats } from '@/services/mockData';

const AdminDashboard: React.FC = () => {
  const stats = mockDashboardStats.admin;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Overview of the entire platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} title="Total Users" value={stats.totalUsers} variant="primary" trend={{ value: stats.monthlyGrowth, isPositive: true }} />
        <StatCard icon={Bike} title="Total Vehicles" value={stats.totalVehicles} variant="success" />
        <StatCard icon={Calendar} title="Total Bookings" value={stats.totalBookings} />
        <StatCard icon={DollarSign} title="Revenue" value={`$${stats.revenue.toLocaleString()}`} variant="warning" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card-elevated p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-warning/10 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.pendingApprovals}</p>
              <p className="text-sm text-muted-foreground">Pending Approvals</p>
            </div>
          </div>
        </div>
        <div className="card-elevated p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.activeBookings}</p>
              <p className="text-sm text-muted-foreground">Active Bookings</p>
            </div>
          </div>
        </div>
        <div className="card-elevated p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-success/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalProviders}</p>
              <p className="text-sm text-muted-foreground">Active Providers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
