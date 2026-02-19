import { Link, useLocation } from 'react-router-dom';
import SideNav from '../components/dashboard/SideNav';
import CmdStatCards from '../components/command/CmdStatCards';
import CmdCorridorMap from '../components/command/CmdCorridorMap';
import CmdLivePulse from '../components/command/CmdLivePulse';
import CmdForecast from '../components/command/CmdForecast';
import CmdLeaderboard from '../components/command/CmdLeaderboard';
import './CommandCentre.css';

const topNavLinks = [
    { to: '/home', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '#', label: 'Community' },
    { to: '#', label: 'SECV' },
    { to: '/digital-twin', label: 'Digital Twin' },
    { to: '/surplus-detection', label: 'Surplus Detection' },
];

const CommandCentre = () => {
    const location = useLocation();

    return (
        <div className="cmd-page">
            <SideNav />

            <div className="sidenav-page-content">
                {/* Top Horizontal Nav */}
                <div className="cmd-topbar">
                    <div className="cmd-topbar-left">
                        <Link to="/" className="cmd-topbar-logo">
                            <div className="cmd-topbar-logo-icon">
                                <svg fill="currentColor" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                                </svg>
                            </div>
                            <div className="cmd-topbar-brand">
                                <strong>TradePulse</strong>
                                <span>| Command Centre</span>
                            </div>
                        </Link>
                        <nav className="cmd-topbar-nav">
                            {topNavLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    className={`cmd-topbar-link${location.pathname === link.to ? ' active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="cmd-topbar-right">
                        <div className="cmd-search">
                            <span className="material-symbols-outlined cmd-search-icon">search</span>
                            <input
                                className="cmd-search-input"
                                type="text"
                                placeholder="Search corridors..."
                            />
                        </div>
                        <div className="cmd-user">
                            <div className="cmd-user-info">
                                <div className="cmd-user-name">Alex M.</div>
                            </div>
                            <img
                                className="cmd-avatar"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjzH3IelkkR6heIMVtfZ1-beMgHlyGLl527D4pM6Fm59WfVSjAMlCsNlS4h2aZ9xFlSOyr3QNsx1BMFFRDeaL3UbwaEP60Of46A66-op9wQMt9f6Z_f3QxnLHkqO7xhxk4vwVlBkhdZIgjeivXSgC_9NjGKHenS8YyXj-x3VXmoGItyG2opKidewuvvRJhLfAGod-Gz4uyx-kuR14VdIUAM3gLbSme_beWDdIN6W_pnLQXYhMExpX5nr_QYgRYrGFEMP_4GIqf7lAh"
                                alt="Alex M."
                            />
                        </div>
                    </div>
                </div>

                {/* Stat Cards */}
                <CmdStatCards />

                {/* Map + Live Pulse */}
                <div className="cmd-main-row">
                    <CmdCorridorMap />
                    <CmdLivePulse />
                </div>

                {/* Bottom: Forecast + Leaderboard */}
                <div className="cmd-bottom-row">
                    <CmdForecast />
                    <CmdLeaderboard />
                </div>
            </div>
        </div>
    );
};

export default CommandCentre;
