const CarCard = ({ car, onBook }) => {
  return (
    <div className="card glass" style={{ overflow: 'hidden', padding: 0, display: 'flex', flexDirection: 'column' }}>
      <img 
        src={car.imageUrl} 
        alt={`${car.make} ${car.model}`} 
        style={{ width: '100%', height: '200px', objectFit: 'cover' }}
      />
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{car.make} {car.model}</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>{car.year} • {car.category}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>${car.pricePerDay}</span>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>/day</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          <div>📍 {car.location}</div>
          <div>⚙️ {car.transmission}</div>
          <div>💺 {car.seats} Seats</div>
          <div>⛽ {car.fuelType}</div>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <button 
            onClick={() => onBook(car)} 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            disabled={!car.isAvailable}
          >
            {car.isAvailable ? 'Book Now' : 'Not Available'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
