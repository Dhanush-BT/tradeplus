import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './SideNav.css';

const mainLinks = [
    { to: '/home', icon: 'home', label: 'Home' },
    { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { to: '/command-centre', icon: 'military_tech', label: 'Command Centre' },
    { to: '/digital-twin', icon: 'view_in_ar', label: 'Digital Twin' },
    { to: '/surplus-detection', icon: 'inventory', label: 'Surplus Detection' },
    { to: '#', icon: 'route', label: 'Corridor Intelligence' },
    { to: '#', icon: 'local_shipping', label: 'Logistics Tracking' },
    { to: '#', icon: 'verified_user', label: 'Regulatory Compliance' },
];

const systemLinks = [
    { to: '#', icon: 'assessment', label: 'Reports & Exports' },
    { to: '#', icon: 'settings', label: 'Settings' },
];

const SideNav = () => {
    const location = useLocation();
    const { logout } = useAuth();

    const renderLink = (link) => {
        const isActive = location.pathname === link.to;
        return (
            <Link
                key={link.to + link.label}
                to={link.to}
                className={`sidenav-link${isActive ? ' active' : ''}`}
            >
                <span
                    className="material-symbols-outlined"
                    style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                    {link.icon}
                </span>
                {link.label}
            </Link>
        );
    };

    return (
        <nav className="sidenav">
            {/* Logo */}
            <Link to="/" className="sidenav-logo">
                <div className="sidenav-logo-icon">
                    <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                    </svg>
                </div>
                <div className="sidenav-logo-text">
                    <span className="sidenav-logo-title">TradePulse</span>
                    <span className="sidenav-logo-sub">Global Command</span>
                </div>
            </Link>

            {/* Main Links */}
            <div className="sidenav-links">
                {mainLinks.map(renderLink)}

                <div className="sidenav-section">System</div>
                {systemLinks.map(renderLink)}
            </div>

            {/* Logout Section */}
            <div className="sidenav-user" onClick={logout} style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <span className="material-symbols-outlined" style={{ color: '#94a3b8' }}>logout</span>
                <span style={{ color: '#94a3b8', fontSize: '0.875rem', fontWeight: 500 }}>Logout</span>
            </div>
        </nav>
    );
};

export default SideNav;
