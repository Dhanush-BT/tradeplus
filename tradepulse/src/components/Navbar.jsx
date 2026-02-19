import { Menu, X, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';
import './Navbar.css';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="navbar" id="navbar">
      <div className="container navbar-inner">
        <Logo />

        <ul className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
          <li><a href="#features">Features</a></li>
          <li><a href="#benefits">Benefits</a></li>
          <li><a href="#market">Market</a></li>
          <li><a href="#team">Team</a></li>
        </ul>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="navbar-user">
              <div className="navbar-avatar">
                <User size={16} />
              </div>
              <span className="navbar-username">{user.fullname}</span>
              <button className="navbar-logout" onClick={logout} title="Log out">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="navbar-login-link">Log In</Link>
              <Link to="/signup" className="btn btn-primary navbar-cta">
                Request Demo
              </Link>
            </>
          )}
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
