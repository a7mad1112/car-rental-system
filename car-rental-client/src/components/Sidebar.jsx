import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const links = [
    { name: 'Browse Cars', path: '/' },
    { name: 'My Bookings', path: '/bookings' },
    { name: 'Profile Settings', path: '/profile' }
  ];

  if (user?.role === 'Admin') {
    links.push({ name: 'Admin Dashboard', path: '/admin' });
  }

  return (
    <aside style={{ width: '250px', borderRight: '1px solid var(--color-border)', padding: '1rem' }} className="glass">
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              color: location.pathname === link.path ? 'var(--color-primary)' : 'var(--color-text)',
              backgroundColor: location.pathname === link.path ? 'rgba(74,144,226,0.1)' : 'transparent',
              fontWeight: location.pathname === link.path ? '600' : '400',
              transition: 'all 0.2s'
            }}
          >
            {link.name}
          </Link>
        ))}
        
        <button
          onClick={logout}
          style={{
            marginTop: 'auto',
            padding: '0.75rem 1rem',
            borderRadius: '0.5rem',
            border: 'none',
            color: 'var(--color-danger)',
            backgroundColor: 'rgba(255,59,48,0.1)',
            fontWeight: '600',
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all 0.2s'
          }}
        >
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
