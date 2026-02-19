import { Link, useLocation } from 'react-router-dom';
import SideNav from '../components/dashboard/SideNav';
import DTMap from '../components/digitaltwin/DTMap';
import DTLiveMetrics from '../components/digitaltwin/DTLiveMetrics';
import DTScenarioRecs from '../components/digitaltwin/DTScenarioRecs';
import DTSliders from '../components/digitaltwin/DTSliders';
import './DigitalTwin.css';

const topNavLinks = [
    { to: '/home', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '#', label: 'Community' },
    { to: '#', label: 'SECV' },
    { to: '/digital-twin', label: 'Digital Twin' },
    { to: '/surplus-detection', label: 'Surplus Detection' },
];

const DigitalTwin = () => {
    const location = useLocation();

    return (
        <div className="dt-page">
            <SideNav />

            <div className="sidenav-page-content">
                {/* Top Horizontal Nav */}
                <div className="dt-topbar">
                    <div className="dt-topbar-left">
                        <Link to="/" className="dt-topbar-logo">
                            <div className="dt-topbar-logo-icon">
                                <svg fill="currentColor" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                                </svg>
                            </div>
                            <div className="dt-topbar-brand">
                                <strong>TradePulse</strong>
                                <span>| Digital Twin Simulator</span>
                            </div>
                        </Link>
                        <nav className="dt-topbar-nav">
                            {topNavLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    className={`dt-topbar-link${location.pathname === link.to ? ' active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="dt-topbar-right">
                        <div className="dt-topbar-search">
                            <span className="material-symbols-outlined dt-topbar-search-icon">search</span>
                            <input
                                className="dt-topbar-search-input"
                                type="text"
                                placeholder="Search global corridors..."
                            />
                        </div>
                        <div className="dt-topbar-user">
                            <div className="dt-topbar-user-info">
                                <div className="dt-topbar-user-name">Alex M.</div>
                                <div className="dt-topbar-user-role">Logistics Lead</div>
                            </div>
                            <img
                                className="dt-topbar-avatar"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjzH3IelkkR6heIMVtfZ1-beMgHlyGLl527D4pM6Fm59WfVSjAMlCsNlS4h2aZ9xFlSOyr3QNsx1BMFFRDeaL3UbwaEP60Of46A66-op9wQMt9f6Z_f3QxnLHkqO7xhxk4vwVlBkhdZIgjeivXSgC_9NjGKHenS8YyXj-x3VXmoGItyG2opKidewuvvRJhLfAGod-Gz4uyx-kuR14VdIUAM3gLbSme_beWDdIN6W_pnLQXYhMExpX5nr_QYgRYrGFEMP_4GIqf7lAh"
                                alt="Alex M."
                            />
                        </div>
                    </div>
                </div>

                {/* Main Content: Map + Sidebar */}
                <div className="dt-main">
                    <DTMap />

                    <aside className="dt-sidebar">
                        <DTLiveMetrics />
                        <DTScenarioRecs />
                    </aside>
                </div>

                {/* Bottom Sliders */}
                <DTSliders />
            </div>
        </div>
    );
};

export default DigitalTwin;
