import React from 'react';
import { Star, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Vehicle } from '@/services/mockData';
import clsx from 'clsx';

interface BikeCardProps {
  bike: Vehicle;
  showBookButton?: boolean;
}

const BikeCard: React.FC<BikeCardProps> = ({ bike, showBookButton = true }) => {
  const getStatusBadge = () => {
    switch (bike.status) {
      case 'available':
        return <Badge className="bg-success/10 text-success border-success/20">Available</Badge>;
      case 'booked':
        return <Badge className="bg-warning/10 text-warning border-warning/20">Booked</Badge>;
      case 'maintenance':
        return <Badge className="bg-muted text-muted-foreground">Maintenance</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="card-interactive overflow-hidden group">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={bike.vehicle_image}
          alt={bike.vehicle_name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3">
          {getStatusBadge()}
        </div>
        {bike.rating && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-sm px-2 py-1 rounded-lg">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span>{bike.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-1 group-hover:text-primary transition-colors">
          {bike.vehicle_name}
        </h3>
        
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="h-3.5 w-3.5" />
          <span className="line-clamp-1">{bike.location}, {bike.city}</span>
        </div>

        {/* Features */}
        {bike.features && bike.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {bike.features.slice(0, 3).map((feature, index) => (
              <Badge key={index} variant="secondary" className="text-xs font-normal">
                {feature}
              </Badge>
            ))}
            {bike.features.length > 3 && (
              <Badge variant="secondary" className="text-xs font-normal">
                +{bike.features.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div>
            <p className="text-lg font-bold text-primary">${bike.price_per_hour}<span className="text-sm font-normal text-muted-foreground">/hr</span></p>
            <p className="text-xs text-muted-foreground">${bike.price_per_day}/day</p>
          </div>
          {showBookButton && bike.status === 'available' && (
            <Link to={`/bikes/${bike.vehicle_id}`}>
              <Button size="sm" className="bg-gradient-primary hover:opacity-90">
                Book Now
              </Button>
            </Link>
          )}
          {showBookButton && bike.status !== 'available' && (
            <Link to={`/bikes/${bike.vehicle_id}`}>
              <Button size="sm" variant="outline">
                View Details
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default BikeCard;
