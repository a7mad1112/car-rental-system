import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ location, category, startDate, endDate });
  };

  const inputStyle = {
    padding: '0.75rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--color-border)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: 'white',
    flex: 1
  };

  return (
    <form onSubmit={handleSubmit} className="card glass" style={{ display: 'flex', gap: '1rem', padding: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
      <input 
        type="text" 
        placeholder="Location (e.g. New York)" 
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        style={inputStyle}
      />
      <select 
        value={category} 
        onChange={(e) => setCategory(e.target.value)}
        style={inputStyle}
      >
        <option value="" style={{ color: 'black' }}>All Categories</option>
        <option value="Sedan" style={{ color: 'black' }}>Sedan</option>
        <option value="SUV" style={{ color: 'black' }}>SUV</option>
        <option value="Luxury Sedan" style={{ color: 'black' }}>Luxury Sedan</option>
        <option value="Luxury SUV" style={{ color: 'black' }}>Luxury SUV</option>
        <option value="Sports" style={{ color: 'black' }}>Sports</option>
      </select>
      <div style={{ flex: 1, minWidth: '150px' }}>
        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem', color: 'var(--color-text-muted)' }}>Pickup Date</label>
        <input 
          type="date" 
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          style={{ ...inputStyle, width: '100%' }}
        />
      </div>
      <div style={{ flex: 1, minWidth: '150px' }}>
        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem', color: 'var(--color-text-muted)' }}>Return Date</label>
        <input 
          type="date" 
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          style={{ ...inputStyle, width: '100%' }}
        />
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
        <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem', height: '46px' }}>
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
