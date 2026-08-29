import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import axiosClient from '../api/axiosClient';

const InputField = ({ label, name, value, onChange, type = "text", ...props }) => (
  <div style={{ marginBottom: '1rem' }}>
    <label style={{ display: 'block', marginBottom: '0.5rem' }}>{label}</label>
    <input 
      type={type} 
      name={name}
      value={value}
      onChange={onChange}
      style={{ width: '100%', padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid var(--color-border)', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}
      {...props}
    />
  </div>
);

const CarFormModal = ({ car, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    make: '', model: '', year: 2024, category: 'Sedan', location: '',
    pricePerDay: 50, imageUrl: '', isAvailable: true, transmission: 'Automatic',
    seats: 5, fuelType: 'Gasoline'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (car) {
      setFormData(car);
    }
  }, [car]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (car) {
        await axiosClient.put(`/admin/cars/${car.id}`, formData);
        toast.success('Car updated successfully');
      } else {
        await axiosClient.post('/admin/cars', formData);
        toast.success('Car added successfully');
      }
      onSuccess();
    } catch (error) {
      toast.error('Failed to save car');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.7)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      zIndex: 1000, overflowY: 'auto', padding: '2rem'
    }}>
      <div className="card glass" style={{ width: '100%', maxWidth: '600px', padding: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{car ? 'Edit Car' : 'Add New Car'}</h2>
        
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <InputField label="Make" name="make" value={formData.make} onChange={handleChange} required />
            <InputField label="Model" name="model" value={formData.model} onChange={handleChange} required />
            <InputField label="Year" name="year" type="number" value={formData.year} onChange={handleChange} required />
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Category</label>
              <select name="category" value={formData.category} onChange={handleChange} style={{ width: '100%', padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid var(--color-border)', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                <option value="Sedan" style={{ color: 'black' }}>Sedan</option>
                <option value="SUV" style={{ color: 'black' }}>SUV</option>
                <option value="Luxury Sedan" style={{ color: 'black' }}>Luxury Sedan</option>
                <option value="Sports" style={{ color: 'black' }}>Sports</option>
              </select>
            </div>
            <InputField label="Location" name="location" value={formData.location} onChange={handleChange} required />
            <InputField label="Price Per Day ($)" name="pricePerDay" type="number" step="0.01" value={formData.pricePerDay} onChange={handleChange} required />
            <InputField label="Transmission" name="transmission" value={formData.transmission} onChange={handleChange} required />
            <InputField label="Seats" name="seats" type="number" value={formData.seats} onChange={handleChange} required />
            <InputField label="Fuel Type" name="fuelType" value={formData.fuelType} onChange={handleChange} required />
          </div>
          
          <InputField label="Image URL" name="imageUrl" value={formData.imageUrl} onChange={handleChange} required />

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                name="isAvailable"
                checked={formData.isAvailable}
                onChange={handleChange}
                style={{ width: '20px', height: '20px' }}
              />
              Available for rent
            </label>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="button" onClick={onClose} className="btn btn-outline" style={{ flex: 1 }}>
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
              {loading ? 'Saving...' : 'Save Car'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CarFormModal;
