import React from 'react';
import { Link } from 'react-router-dom';
import { Bike, Building2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RoleSelection: React.FC = () => {
  const roles = [
    {
      id: 'renter',
      icon: Bike,
      title: 'I want to rent a bike',
      description: 'Browse and book from our wide selection of premium bikes for your next adventure.',
      features: ['Browse hundreds of bikes', 'Instant booking', 'Flexible rental periods', 'Secure payments'],
      cta: 'Continue as Renter',
      href: '/register/renter',
      color: 'primary',
    },
    {
      id: 'owner',
      icon: Building2,
      title: 'I want to list my bikes',
      description: 'Turn your bikes into a source of income by listing them on our platform.',
      features: ['Earn passive income', 'Set your own prices', 'Manage bookings easily', 'Insurance coverage'],
      cta: 'Continue as Owner',
      href: '/register/owner',
      color: 'accent',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            How would you like to use BikeRent?
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Choose how you'd like to get started. You can always switch roles later.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {roles.map((role, index) => {
            const Icon = role.icon;
            const isPrimary = role.color === 'primary';

            return (
              <div
                key={role.id}
                className="card-elevated p-6 lg:p-8 animate-fade-in group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl mb-6 ${
                    isPrimary ? 'bg-primary/10' : 'bg-accent/10'
                  }`}
                >
                  <Icon
                    className={`h-7 w-7 ${isPrimary ? 'text-primary' : 'text-accent'}`}
                  />
                </div>

                <h2 className="text-2xl font-bold mb-3">{role.title}</h2>
                <p className="text-muted-foreground mb-6">{role.description}</p>

                <ul className="space-y-3 mb-8">
                  {role.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <div
                        className={`h-5 w-5 rounded-full flex items-center justify-center ${
                          isPrimary ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'
                        }`}
                      >
                        <svg
                          className="h-3 w-3"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link to={role.href}>
                  <Button
                    className={`w-full ${
                      isPrimary
                        ? 'bg-gradient-primary btn-shadow-primary'
                        : 'bg-gradient-accent btn-shadow-accent'
                    } group-hover:opacity-90`}
                  >
                    {role.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>

        <p className="text-center text-muted-foreground mt-8">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RoleSelection;
