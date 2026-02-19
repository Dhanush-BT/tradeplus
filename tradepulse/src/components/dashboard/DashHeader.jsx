import { Link } from 'react-router-dom';

const DashHeader = () => {
    return (
        <header className="dash-header">
            <div className="dash-header-inner">
                {/* Logo */}
                <Link to="/" className="tp-logo tp-logo--default" style={{ textDecoration: 'none' }}>
                    <div
                        className="tp-logo-icon"
                        style={{
                            background: 'rgba(255,255,255,0.1)',
                            color: '#64B6AC',
                            width: 36,
                            height: 36,
                            padding: 6,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 10,
                        }}
                    >
                        <svg fill="currentColor" height="28" viewBox="0 0 24 24" width="28" xmlns="http://www.w3.org/2000/svg">
                            <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                        </svg>
                    </div>
                    <span style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.5px' }}>
                        TradePulse
                    </span>
                </Link>

                {/* Navigation Links */}
                <nav className="dash-header-nav" style={{ display: 'flex', gap: '8px', marginLeft: '24px' }}>
                    <Link to="/home" style={{ color: '#64B6AC', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600, padding: '8px 12px' }}>Home</Link>
                    <Link to="/dashboard" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500, padding: '8px 12px' }}>Dashboard</Link>
                    <Link to="/digital-twin" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500, padding: '8px 12px' }}>Digital Twin</Link>
                    <Link to="/surplus-detection" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500, padding: '8px 12px' }}>Surplus Detection</Link>
                </nav>

                {/* Search */}
                <div className="dash-search-wrap" style={{ marginLeft: 'auto' }}>
                    <span className="material-symbols-outlined dash-search-icon">search</span>
                    <input
                        className="dash-search-input"
                        type="text"
                        placeholder="Search products..."
                    />
                </div>

                {/* Actions */}
                <div className="dash-header-actions">
                    <button className="dash-notif-btn" aria-label="Notifications">
                        <span className="material-symbols-outlined">notifications</span>
                        <span className="dash-notif-dot" />
                    </button>
                    <button className="dash-profile-btn">
                        <img
                            className="dash-profile-avatar"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjzH3IelkkR6heIMVtfZ1-beMgHlyGLl527D4pM6Fm59WfVSjAMlCsNlS4h2aZ9xFlSOyr3QNsx1BMFFRDeaL3UbwaEP60Of46A66-op9wQMt9f6Z_f3QxnLHkqO7xhxk4vwVlBkhdZIgjeivXSgC_9NjGKHenS8YyXj-x3VXmoGItyG2opKidewuvvRJhLfAGod-Gz4uyx-kuR14VdIUAM3gLbSme_beWDdIN6W_pnLQXYhMExpX5nr_QYgRYrGFEMP_4GIqf7lAh"
                            alt="Profile"
                        />
                        <span className="dash-profile-name">Alex M.</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default DashHeader;
