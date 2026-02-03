import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/context/AuthContext';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';

const registerSchema = z.object({
  name: z.string().min(2, 'Business name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  mobile_number: z.string().min(10, 'Please enter a valid phone number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  door_number: z.string().min(1, 'Door/Building number is required'),
  area: z.string().min(2, 'Area is required'),
  city: z.string().min(2, 'City is required'),
  colony: z.string().optional(),
  landmark: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterOwner: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { registerOwner } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      await registerOwner({
        name: data.name,
        email: data.email,
        mobile_number: data.mobile_number,
        password: data.password,
        door_number: data.door_number,
        colony: data.colony,
        area: data.area,
        landmark: data.landmark,
        city: data.city,
        latitude: 40.7128,
        longitude: -74.006,
      });
      toast.success('Registration successful! Welcome to BikeRent Partner Program.');
      navigate('/owner');
    } catch (error: any) {
      toast.error(error.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8 animate-fade-in">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-accent shadow-glow-accent">
              <Building2 className="h-6 w-6 text-accent-foreground" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold mb-2">Become a Partner</h1>
          <p className="text-muted-foreground">List your bikes and start earning today</p>
        </div>

        <div className="card-elevated p-6 lg:p-8 animate-fade-in delay-100">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Business Info */}
            <div>
              <h3 className="font-semibold mb-4">Business Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Business Name</Label>
                  <Input
                    id="name"
                    placeholder="Your business name"
                    {...register('name')}
                    className="mt-1.5"
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="email">Business Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="business@example.com"
                    {...register('email')}
                    className="mt-1.5"
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="mobile">Phone Number</Label>
                  <Input
                    id="mobile"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    {...register('mobile_number')}
                    className="mt-1.5"
                  />
                  {errors.mobile_number && (
                    <p className="text-sm text-destructive mt-1">{errors.mobile_number.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative mt-1.5">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      {...register('password')}
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-destructive mt-1">{errors.password.message}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    {...register('confirmPassword')}
                    className="mt-1.5"
                  />
                  {errors.confirmPassword && (
                    <p className="text-sm text-destructive mt-1">{errors.confirmPassword.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <h3 className="font-semibold mb-4">Business Address</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="door_number">Door/Building Number</Label>
                  <Input
                    id="door_number"
                    placeholder="123"
                    {...register('door_number')}
                    className="mt-1.5"
                  />
                  {errors.door_number && (
                    <p className="text-sm text-destructive mt-1">{errors.door_number.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="colony">Colony/Street (Optional)</Label>
                  <Input
                    id="colony"
                    placeholder="Street name"
                    {...register('colony')}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="area">Area</Label>
                  <Input
                    id="area"
                    placeholder="Downtown"
                    {...register('area')}
                    className="mt-1.5"
                  />
                  {errors.area && (
                    <p className="text-sm text-destructive mt-1">{errors.area.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="New York"
                    {...register('city')}
                    className="mt-1.5"
                  />
                  {errors.city && (
                    <p className="text-sm text-destructive mt-1">{errors.city.message}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="landmark">Landmark (Optional)</Label>
                  <Input
                    id="landmark"
                    placeholder="Near Central Park"
                    {...register('landmark')}
                    className="mt-1.5"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms" className="mt-1 rounded border-border" required />
              <label htmlFor="terms" className="text-sm text-muted-foreground">
                I agree to the{' '}
                <Link to="/terms" className="text-primary hover:underline">
                  Partner Agreement
                </Link>
                ,{' '}
                <Link to="/terms" className="text-primary hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </label>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-accent btn-shadow-accent"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Partner Account'
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-muted-foreground mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">
            Sign in
          </Link>
        </p>

        <p className="text-center text-muted-foreground mt-2">
          Want to rent bikes instead?{' '}
          <Link to="/register/renter" className="text-primary font-medium hover:underline">
            Register as Renter
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterOwner;
