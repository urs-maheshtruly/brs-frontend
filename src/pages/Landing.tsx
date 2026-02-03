import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bike, Shield, Clock, MapPin, Star, Users, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BikeCard from '@/components/BikeCard';
import { BikeCardSkeleton } from '@/components/Skeleton';
import bikesService from '@/services/bikes.service';
import { Vehicle } from '@/services/mockData';

const Landing: React.FC = () => {
  const [featuredBikes, setFeaturedBikes] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedBikes = async () => {
      try {
        const bikes = await bikesService.getFeaturedBikes();
        setFeaturedBikes(bikes);
      } catch (error) {
        console.error('Error fetching featured bikes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedBikes();
  }, []);

  const features = [
    {
      icon: Bike,
      title: 'Premium Bikes',
      description: 'Choose from our curated selection of high-quality bikes for every need.',
    },
    {
      icon: Shield,
      title: 'Secure Booking',
      description: 'Your bookings and payments are protected with industry-standard security.',
    },
    {
      icon: Clock,
      title: 'Flexible Hours',
      description: 'Rent by the hour or day. Pick up and drop off at your convenience.',
    },
    {
      icon: MapPin,
      title: 'Multiple Locations',
      description: 'Find bikes near you with our extensive network of pickup points.',
    },
  ];

  const stats = [
    { value: '10,000+', label: 'Happy Riders' },
    { value: '500+', label: 'Premium Bikes' },
    { value: '50+', label: 'Locations' },
    { value: '4.9', label: 'Average Rating' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="section-container py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full mb-6">
                <Bike className="h-4 w-4" />
                <span>The #1 Bike Rental Platform</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Explore Your City
                <span className="block text-gradient-primary">On Two Wheels</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8">
                Rent premium bikes by the hour or day. Whether you're commuting, exploring, or exercising, we've got the perfect ride for you.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/bikes">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-primary hover:opacity-90 btn-shadow-primary text-lg px-8">
                    Browse Bikes
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/role-selection">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8">
                    List Your Bike
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative animate-fade-in delay-200">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800"
                  alt="Premium Bike"
                  className="w-full rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-foreground">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-primary-foreground/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose BikeRent?
            </h2>
            <p className="text-muted-foreground">
              We make bike rental simple, secure, and enjoyable. Here's what sets us apart.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="card-elevated p-6 text-center hover-lift"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Bikes Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="section-container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Featured Bikes
              </h2>
              <p className="text-muted-foreground">
                Our top-rated bikes loved by riders
              </p>
            </div>
            <Link to="/bikes" className="hidden md:inline-flex">
              <Button variant="outline" className="gap-2">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <BikeCardSkeleton key={i} />)
              : featuredBikes.map((bike) => (
                  <BikeCard key={bike.vehicle_id} bike={bike} />
                ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/bikes">
              <Button className="bg-gradient-primary">
                View All Bikes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 lg:py-24">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground">
              Renting a bike is easy. Just follow these simple steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Browse & Select',
                description: 'Explore our wide range of bikes and choose the perfect one for your needs.',
              },
              {
                step: '02',
                title: 'Book & Pay',
                description: 'Select your dates and times, then complete your secure booking.',
              },
              {
                step: '03',
                title: 'Ride & Enjoy',
                description: 'Pick up your bike and hit the road. Return when you\'re done!',
              },
            ].map((item, index) => (
              <div key={index} className="relative text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-primary text-primary-foreground text-2xl font-bold mb-6">
                  {item.step}
                </div>
                <h3 className="font-semibold text-xl mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-primary">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Start Riding?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Join thousands of happy riders who've discovered the joy of exploring on two wheels.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register/renter">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto text-lg px-8">
                Sign Up as Renter
              </Button>
            </Link>
            <Link to="/register/owner">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Become a Partner
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
