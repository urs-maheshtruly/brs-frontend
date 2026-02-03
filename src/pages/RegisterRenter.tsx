import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bike, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Please enter a valid email'),
  mobile_number: z.string().min(10, 'Please enter a valid phone number'),
  pin: z.string().min(4, 'PIN must be at least 4 characters'),
  confirmPin: z.string(),
}).refine((data) => data.pin === data.confirmPin, {
  message: "PINs don't match",
  path: ['confirmPin'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterRenter: React.FC = () => {
  const [showPin, setShowPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { registerRenter } = useAuth();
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
      await registerRenter({
        username: data.username,
        email: data.email,
        mobile_number: data.mobile_number,
        pin: data.pin,
      });
      toast.success('Registration successful! Welcome to BikeRent.');
      navigate('/renter');
    } catch (error: any) {
      toast.error(error.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <Bike className="h-6 w-6 text-primary-foreground" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold mb-2">Create Renter Account</h1>
          <p className="text-muted-foreground">Start renting bikes in minutes</p>
        </div>

        <div className="card-elevated p-6 lg:p-8 animate-fade-in delay-100">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="Choose a username"
                {...register('username')}
                className="mt-1.5"
              />
              {errors.username && (
                <p className="text-sm text-destructive mt-1">{errors.username.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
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
              <Label htmlFor="pin">Create PIN</Label>
              <div className="relative mt-1.5">
                <Input
                  id="pin"
                  type={showPin ? 'text' : 'password'}
                  placeholder="Create a secure PIN"
                  {...register('pin')}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.pin && (
                <p className="text-sm text-destructive mt-1">{errors.pin.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="confirmPin">Confirm PIN</Label>
              <Input
                id="confirmPin"
                type={showPin ? 'text' : 'password'}
                placeholder="Confirm your PIN"
                {...register('confirmPin')}
                className="mt-1.5"
              />
              {errors.confirmPin && (
                <p className="text-sm text-destructive mt-1">{errors.confirmPin.message}</p>
              )}
            </div>

            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms" className="mt-1 rounded border-border" required />
              <label htmlFor="terms" className="text-sm text-muted-foreground">
                I agree to the{' '}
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
              className="w-full bg-gradient-primary btn-shadow-primary"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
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
          Want to list bikes instead?{' '}
          <Link to="/register/owner" className="text-primary font-medium hover:underline">
            Register as Owner
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterRenter;
