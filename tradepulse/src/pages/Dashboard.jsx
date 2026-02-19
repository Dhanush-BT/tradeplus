import { Link, useLocation } from 'react-router-dom';
import SideNav from '../components/dashboard/SideNav';
import DBStatCards from '../components/dash/DBStatCards';
import DBForecastChart from '../components/dash/DBForecastChart';
import DBCorridorPerf from '../components/dash/DBCorridorPerf';
import DBCompliance from '../components/dash/DBCompliance';
import DBDigitalTwin from '../components/dash/DBDigitalTwin';
import DBNextActions from '../components/dash/DBNextActions';
import './Dashboard.css';

const topNavLinks = [
    { to: '/home', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '#', label: 'Community' },
    { to: '#', label: 'SECV' },
    { to: '/digital-twin', label: 'Digital Twin' },
    { to: '/surplus-detection', label: 'Surplus Detection' },
];

const Dashboard = () => {
    const location = useLocation();

    return (
        <div className="db-page">
            <SideNav />

            <div className="sidenav-page-content">
                {/* Top Horizontal Nav */}
                <div className="db-topbar">
                    <div className="db-topbar-left">
                        <Link to="/" className="db-topbar-logo">
                            <div className="db-topbar-logo-icon">
                                <svg fill="currentColor" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                                </svg>
                            </div>
                            <div className="db-topbar-brand">
                                <strong>TradePulse</strong>
                                <span>| Command Center</span>
                            </div>
                        </Link>
                        <nav className="db-topbar-nav">
                            {topNavLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    className={`db-topbar-link${location.pathname === link.to ? ' active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="db-topbar-right">
                        <div className="db-topbar-search">
                            <span className="material-symbols-outlined db-topbar-search-icon">search</span>
                            <input
                                className="db-topbar-search-input"
                                type="text"
                                placeholder="Search analytics..."
                            />
                        </div>
                        <div className="db-topbar-user">
                            <div className="db-topbar-user-info">
                                <div className="db-topbar-user-name">Alex M.</div>
                                <div className="db-topbar-user-role">Logistics Lead</div>
                            </div>
                            <img
                                className="db-topbar-avatar"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjzH3IelkkR6heIMVtfZ1-beMgHlyGLl527D4pM6Fm59WfVSjAMlCsNlS4h2aZ9xFlSOyr3QNsx1BMFFRDeaL3UbwaEP60Of46A66-op9wQMt9f6Z_f3QxnLHkqO7xhxk4vwVlBkhdZIgjeivXSgC_9NjGKHenS8YyXj-x3VXmoGItyG2opKidewuvvRJhLfAGod-Gz4uyx-kuR14VdIUAM3gLbSme_beWDdIN6W_pnLQXYhMExpX5nr_QYgRYrGFEMP_4GIqf7lAh"
                                alt="Alex M."
                            />
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="db-content">
                    {/* Stat Cards */}
                    <DBStatCards />

                    {/* Middle Row: Forecast + Corridor + Compliance */}
                    <div className="db-middle-row">
                        <DBForecastChart />
                        <DBCorridorPerf />
                        <DBCompliance />
                    </div>

                    {/* Bottom Row: Digital Twin + AI Actions */}
                    <div className="db-bottom-row">
                        <DBDigitalTwin />
                        <DBNextActions />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
