import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import axiosClient from '../api/axiosClient';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axiosClient.get('/bookings/my');
        setBookings(response.data);
      } catch (error) {
        toast.error('Failed to load your bookings');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return 'var(--color-success)';
      case 'Pending': return 'var(--color-warning)';
      case 'Cancelled': return 'var(--color-danger)';
      default: return 'var(--color-text)';
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading your bookings...</div>;
  }

  return (
    <div>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>My Bookings</h2>

      {bookings.length === 0 ? (
        <div className="card glass" style={{ textAlign: 'center', padding: '4rem' }}>
          <h3>No bookings found</h3>
          <p style={{ color: 'var(--color-text-muted)' }}>You haven't rented any cars yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {bookings.map((booking) => (
            <div key={booking.id} className="card glass" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <img 
                src={booking.car.imageUrl} 
                alt={booking.car.model} 
                style={{ width: '200px', height: '120px', objectFit: 'cover', borderRadius: '0.5rem' }} 
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>
                  {booking.car.make} {booking.car.model}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                  Booking ID: #{booking.id}
                </p>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
                  <div>
                    <strong style={{ color: 'var(--color-text-muted)' }}>From:</strong><br />
                    {new Date(booking.startDate).toLocaleDateString()}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--color-text-muted)' }}>To:</strong><br />
                    {new Date(booking.endDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
              
              <div style={{ textAlign: 'right', minWidth: '150px' }}>
                <div 
                  style={{ 
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: getStatusColor(booking.status),
                    fontWeight: 'bold',
                    fontSize: '0.875rem',
                    marginBottom: '1rem'
                  }}
                >
                  {booking.status}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                  ${booking.totalPrice}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
