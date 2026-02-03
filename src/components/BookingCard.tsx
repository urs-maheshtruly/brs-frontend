import React from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Booking } from '@/services/mockData';
import dayjs from 'dayjs';
import clsx from 'clsx';

interface BookingCardProps {
  booking: Booking;
  onCancel?: (bookingId: number) => void;
  onConfirm?: (bookingId: number) => void;
  onComplete?: (bookingId: number) => void;
  showActions?: boolean;
  role?: 'renter' | 'owner' | 'admin';
}

const BookingCard: React.FC<BookingCardProps> = ({
  booking,
  onCancel,
  onConfirm,
  onComplete,
  showActions = true,
  role = 'renter',
}) => {
  const getStatusBadge = () => {
    const statusClasses = {
      pending: 'bg-warning/10 text-warning border-warning/20',
      confirmed: 'bg-info/10 text-info border-info/20',
      active: 'bg-primary/10 text-primary border-primary/20',
      completed: 'bg-success/10 text-success border-success/20',
      cancelled: 'bg-destructive/10 text-destructive border-destructive/20',
    };

    return (
      <Badge className={clsx('capitalize', statusClasses[booking.status])}>
        {booking.status}
      </Badge>
    );
  };

  const canCancel = booking.status === 'pending' || booking.status === 'confirmed';
  const canConfirm = booking.status === 'pending' && (role === 'owner' || role === 'admin');
  const canComplete = booking.status === 'active' && (role === 'owner' || role === 'admin');

  return (
    <div className="bg-card rounded-xl border border-border p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Bike Image */}
        {booking.vehicle && (
          <div className="w-full sm:w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
            <img
              src={booking.vehicle.vehicle_image}
              alt={booking.vehicle.vehicle_name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h4 className="font-semibold line-clamp-1">
                {booking.vehicle?.vehicle_name || `Booking #${booking.booking_id}`}
              </h4>
              {role !== 'renter' && booking.user && (
                <p className="text-sm text-muted-foreground">
                  Renter: {booking.user.username}
                </p>
              )}
            </div>
            {getStatusBadge()}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span>{dayjs(booking.start_date).format('MMM D, YYYY')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>
                {dayjs(booking.start_date).format('h:mm A')} - {dayjs(booking.end_date).format('h:mm A')}
              </span>
            </div>
            {booking.vehicle && (
              <div className="flex items-center gap-1.5 sm:col-span-2">
                <MapPin className="h-4 w-4" />
                <span className="line-clamp-1">{booking.vehicle.location}, {booking.vehicle.city}</span>
              </div>
            )}
          </div>

          {/* Price & Actions */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
            <p className="font-semibold text-lg">
              ${booking.total_price.toFixed(2)}
            </p>

            {showActions && (
              <div className="flex gap-2">
                {canConfirm && onConfirm && (
                  <Button
                    size="sm"
                    onClick={() => onConfirm(booking.booking_id)}
                    className="bg-gradient-primary"
                  >
                    Confirm
                  </Button>
                )}
                {canComplete && onComplete && (
                  <Button
                    size="sm"
                    onClick={() => onComplete(booking.booking_id)}
                    className="bg-success hover:bg-success/90"
                  >
                    Complete
                  </Button>
                )}
                {canCancel && onCancel && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onCancel(booking.booking_id)}
                    className="text-destructive border-destructive hover:bg-destructive/10"
                  >
                    Cancel
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
