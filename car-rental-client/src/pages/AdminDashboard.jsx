import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import axiosClient from '../api/axiosClient';
import CarFormModal from '../components/CarFormModal';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [isCarModalOpen, setIsCarModalOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bookingsRes, carsRes] = await Promise.all([
        axiosClient.get('/admin/bookings'),
        axiosClient.get('/cars')
      ]);
      setBookings(bookingsRes.data);
      setCars(carsRes.data);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBookingStatus = async (id, status) => {
    try {
      await axiosClient.put(`/admin/bookings/${id}/status`, { status });
      toast.success(`Booking ${status}`);
      fetchData();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDeleteCar = async (id) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await axiosClient.delete(`/admin/cars/${id}`);
        toast.success('Car deleted');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete car');
      }
    }
  };

  const openAddCarModal = () => {
    setSelectedCar(null);
    setIsCarModalOpen(true);
  };

  const openEditCarModal = (car) => {
    setSelectedCar(car);
    setIsCarModalOpen(true);
  };

  const handleModalSuccess = () => {
    setIsCarModalOpen(false);
    fetchData();
  };

  // Metrics calculation
  const totalRevenue = bookings.filter(b => b.status === 'Confirmed' || b.status === 'Completed').reduce((sum, b) => sum + b.totalPrice, 0);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading dashboard...</div>;
  }

  const thStyle = { padding: '1rem', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.1)' };
  const tdStyle = { padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' };

  return (
    <div>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Admin Dashboard</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card glass">
          <h3 style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Total Bookings</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{bookings.length}</p>
        </div>
        <div className="card glass">
          <h3 style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Fleet Size</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{cars.length}</p>
        </div>
        <div className="card glass">
          <h3 style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Total Revenue</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-success)' }}>${totalRevenue.toFixed(2)}</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('bookings')} 
          className={activeTab === 'bookings' ? 'btn btn-primary' : 'btn btn-outline'}
        >
          Manage Bookings
        </button>
        <button 
          onClick={() => setActiveTab('cars')} 
          className={activeTab === 'cars' ? 'btn btn-primary' : 'btn btn-outline'}
        >
          Manage Cars
        </button>
      </div>

      {activeTab === 'bookings' && (
        <div className="card glass" style={{ padding: '0', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Customer</th>
                <th style={thStyle}>Car</th>
                <th style={thStyle}>Dates</th>
                <th style={thStyle}>Total</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id}>
                  <td style={tdStyle}>#{b.id}</td>
                  <td style={tdStyle}>{b.user?.firstName} {b.user?.lastName}</td>
                  <td style={tdStyle}>{b.car?.make} {b.car?.model}</td>
                  <td style={tdStyle}>{new Date(b.startDate).toLocaleDateString()} - {new Date(b.endDate).toLocaleDateString()}</td>
                  <td style={tdStyle}>${b.totalPrice}</td>
                  <td style={tdStyle}>{b.status}</td>
                  <td style={tdStyle}>
                    {b.status === 'Pending' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => handleUpdateBookingStatus(b.id, 'Confirmed')} className="btn" style={{ backgroundColor: 'var(--color-success)', padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>Confirm</button>
                        <button onClick={() => handleUpdateBookingStatus(b.id, 'Cancelled')} className="btn" style={{ backgroundColor: 'var(--color-danger)', padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>Cancel</button>
                      </div>
                    )}
                    {b.status === 'Confirmed' && (
                      <button onClick={() => handleUpdateBookingStatus(b.id, 'Completed')} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>Mark Completed</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'cars' && (
        <div className="card glass" style={{ padding: '1rem', overflowX: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
            <button onClick={openAddCarModal} className="btn btn-primary">+ Add New Car</button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Vehicle</th>
                <th style={thStyle}>Location</th>
                <th style={thStyle}>Price/Day</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cars.map(c => (
                <tr key={c.id}>
                  <td style={tdStyle}>#{c.id}</td>
                  <td style={tdStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img src={c.imageUrl} alt="Car" style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                      {c.make} {c.model} ({c.year})
                    </div>
                  </td>
                  <td style={tdStyle}>{c.location}</td>
                  <td style={tdStyle}>${c.pricePerDay}</td>
                  <td style={tdStyle}>{c.isAvailable ? '🟢 Available' : '🔴 Unvailable'}</td>
                  <td style={tdStyle}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => openEditCarModal(c)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>Edit</button>
                      <button onClick={() => handleDeleteCar(c.id)} className="btn" style={{ backgroundColor: 'var(--color-danger)', padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isCarModalOpen && (
        <CarFormModal 
          car={selectedCar} 
          onClose={() => setIsCarModalOpen(false)}
          onSuccess={handleModalSuccess}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
