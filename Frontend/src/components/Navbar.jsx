import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ShoppingBag, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{ padding: 'var(--space-4) 0', borderBottom: '1px solid var(--border-light)' }} className="glass">
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <ShoppingBag color="var(--color-primary)" size={28} />
          <span style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
            Lumin<span style={{ color: 'var(--color-primary)' }}>Ecom</span>
          </span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Link to="/" className="btn-ghost" style={{ padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-md)' }}>Home</Link>
          <a href="#products" className="btn-ghost" style={{ padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-md)' }}>Products</a>
          
          {user ? (
            <div className="flex items-center gap-4" style={{ marginLeft: 'var(--space-4)' }}>
              <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <User size={18} />
                <span>{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-outline flex items-center gap-2" style={{ padding: 'var(--space-2) var(--space-4)' }}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2" style={{ marginLeft: 'var(--space-4)' }}>
              <Link to="/login" className="btn btn-ghost">Log in</Link>
              <Link to="/signup" className="btn btn-primary">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
