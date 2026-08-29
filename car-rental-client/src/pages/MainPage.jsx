import { useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';
import SearchBar from '../components/SearchBar';
import CarCard from '../components/CarCard';
import BookingModal from '../components/BookingModal';
import toast from 'react-hot-toast';

const MainPage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCar, setSelectedCar] = useState(null);
  const [searchParams, setSearchParams] = useState({
    location: '',
    category: '',
    startDate: '',
    endDate: ''
  });

  const fetchCars = async () => {
    setLoading(true);
    try {
      const { location, category, startDate, endDate } = searchParams;
      const params = new URLSearchParams();
      
      if (location) params.append('location', location);
      if (category) params.append('category', category);
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);

      const response = await axiosClient.get(`/cars?${params.toString()}`);
      setCars(response.data);
    } catch (error) {
      toast.error('Failed to load cars');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, [searchParams]);

  const handleSearch = (params) => {
    setSearchParams(params);
  };

  const handleBook = (car) => {
    setSelectedCar(car);
  };

  const handleBookingSuccess = () => {
    setSelectedCar(null);
    fetchCars(); // Refresh cars to update availability if needed
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Find your perfect ride</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Browse our extensive collection of premium vehicles.</p>
      </div>

      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p>Loading vehicles...</p>
        </div>
      ) : cars.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem' }} className="card glass">
          <h3>No cars found</h3>
          <p style={{ color: 'var(--color-text-muted)' }}>Try adjusting your search filters.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {cars.map(car => (
            <CarCard key={car.id} car={car} onBook={handleBook} />
          ))}
        </div>
      )}

      {selectedCar && (
        <BookingModal 
          car={selectedCar} 
          onClose={() => setSelectedCar(null)} 
          onSuccess={handleBookingSuccess} 
        />
      )}
    </div>
  );
};

export default MainPage;
