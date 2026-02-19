import { Link, useLocation } from 'react-router-dom';
import SideNav from '../components/dashboard/SideNav';
import SDStatCards from '../components/surplus/SDStatCards';
import SDInventoryTable from '../components/surplus/SDInventoryTable';
import SDRightPanels from '../components/surplus/SDRightPanels';
import SDBottomPanels from '../components/surplus/SDBottomPanels';
import './SurplusDetection.css';

const topNavLinks = [
    { to: '/home', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '#', label: 'Community' },
    { to: '#', label: 'SECV' },
    { to: '/digital-twin', label: 'Digital Twin' },
    { to: '/surplus-detection', label: 'Surplus Detection' },
];

const SurplusDetection = () => {
    const location = useLocation();

    return (
        <div className="sd-page">
            <SideNav />

            <div className="sidenav-page-content">
                {/* Top Horizontal Nav */}
                <div className="sd-topbar">
                    <div className="sd-topbar-left">
                        <Link to="/" className="sd-topbar-logo">
                            <div className="sd-topbar-logo-icon">
                                <svg fill="currentColor" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                                </svg>
                            </div>
                            <div className="sd-topbar-brand">
                                <strong>TradePulse</strong>
                                <span>| Surplus Detection Engine</span>
                            </div>
                        </Link>
                        <nav className="sd-topbar-nav">
                            {topNavLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    className={`sd-topbar-link${location.pathname === link.to ? ' active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="sd-topbar-right">
                        <div className="sd-topbar-search">
                            <span className="material-symbols-outlined sd-topbar-search-icon">search</span>
                            <input
                                className="sd-topbar-search-input"
                                type="text"
                                placeholder="Search inventory..."
                            />
                        </div>
                        <div className="sd-topbar-user">
                            <div className="sd-topbar-user-info">
                                <div className="sd-topbar-user-name">Alex M.</div>
                                <div className="sd-topbar-user-role">Logistics Lead</div>
                            </div>
                            <img
                                className="sd-topbar-avatar"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjzH3IelkkR6heIMVtfZ1-beMgHlyGLl527D4pM6Fm59WfVSjAMlCsNlS4h2aZ9xFlSOyr3QNsx1BMFFRDeaL3UbwaEP60Of46A66-op9wQMt9f6Z_f3QxnLHkqO7xhxk4vwVlBkhdZIgjeivXSgC_9NjGKHenS8YyXj-x3VXmoGItyG2opKidewuvvRJhLfAGod-Gz4uyx-kuR14VdIUAM3gLbSme_beWDdIN6W_pnLQXYhMExpX5nr_QYgRYrGFEMP_4GIqf7lAh"
                                alt="Alex M."
                            />
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="sd-content">
                    <SDStatCards />

                    <div className="sd-middle-row">
                        <SDInventoryTable />
                        <SDRightPanels />
                    </div>

                    <SDBottomPanels />
                </div>
            </div>
        </div>
    );
};

export default SurplusDetection;
