import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster as HotToaster } from "react-hot-toast";
import { AuthProvider } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import PublicLayout from "@/layouts/PublicLayout";
import DashboardLayout from "@/layouts/DashboardLayout";

// Public Pages
import Landing from "@/pages/Landing";
import RoleSelection from "@/pages/RoleSelection";
import Login from "@/pages/Login";
import RegisterRenter from "@/pages/RegisterRenter";
import RegisterOwner from "@/pages/RegisterOwner";
import BikeBrowse from "@/pages/BikeBrowse";
import NotFound from "@/pages/NotFound";

// Dashboard Pages
import RenterDashboard from "@/pages/dashboards/RenterDashboard";
import OwnerDashboard from "@/pages/dashboards/OwnerDashboard";
import AdminDashboard from "@/pages/dashboards/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <HotToaster position="top-right" toastOptions={{ duration: 3000 }} />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/bikes" element={<BikeBrowse />} />
              <Route path="/role-selection" element={<RoleSelection />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register/renter" element={<RegisterRenter />} />
              <Route path="/register/owner" element={<RegisterOwner />} />
              <Route path="/about" element={<Landing />} />
              <Route path="/contact" element={<Landing />} />
            </Route>

            {/* Renter Dashboard Routes */}
            <Route element={<ProtectedRoute allowedRoles={['renter']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/renter" element={<RenterDashboard />} />
                <Route path="/renter/bookings" element={<RenterDashboard />} />
                <Route path="/renter/favorites" element={<RenterDashboard />} />
                <Route path="/renter/profile" element={<RenterDashboard />} />
              </Route>
            </Route>

            {/* Owner Dashboard Routes */}
            <Route element={<ProtectedRoute allowedRoles={['owner']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/owner" element={<OwnerDashboard />} />
                <Route path="/owner/bikes" element={<OwnerDashboard />} />
                <Route path="/owner/bikes/new" element={<OwnerDashboard />} />
                <Route path="/owner/bookings" element={<OwnerDashboard />} />
                <Route path="/owner/earnings" element={<OwnerDashboard />} />
                <Route path="/owner/profile" element={<OwnerDashboard />} />
              </Route>
            </Route>

            {/* Admin Dashboard Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route element={<DashboardLayout />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminDashboard />} />
                <Route path="/admin/bikes" element={<AdminDashboard />} />
                <Route path="/admin/approvals" element={<AdminDashboard />} />
                <Route path="/admin/bookings" element={<AdminDashboard />} />
                <Route path="/admin/analytics" element={<AdminDashboard />} />
                <Route path="/admin/settings" element={<AdminDashboard />} />
              </Route>
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
