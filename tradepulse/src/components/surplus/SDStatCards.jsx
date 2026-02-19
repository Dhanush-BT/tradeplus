const SDStatCards = () => {
    return (
        <div className="sd-stats">
            {/* Total Predicted Surplus */}
            <div className="sd-stat sd-stat--green">
                <div className="sd-stat-header">
                    <span className="sd-stat-label">Total Predicted Surplus</span>
                    <div className="sd-stat-icon sd-stat-icon--green">
                        <span className="material-symbols-outlined">verified</span>
                    </div>
                </div>
                <div className="sd-stat-value">420 <span>MT</span></div>
                <div className="sd-stat-change">↗ +12% vs last month</div>
            </div>

            {/* Projected Revenue Impact */}
            <div className="sd-stat sd-stat--white">
                <div className="sd-stat-header">
                    <span className="sd-stat-label">Projected Revenue Impact</span>
                    <div className="sd-stat-icon sd-stat-icon--blue">
                        <span className="material-symbols-outlined">attach_money</span>
                    </div>
                </div>
                <div className="sd-stat-value">$2.4M</div>
                <div className="sd-stat-sub">Potential recovery value</div>
            </div>

            {/* Critical Risk Items */}
            <div className="sd-stat sd-stat--white">
                <div className="sd-stat-header">
                    <span className="sd-stat-label">Critical Risk Items</span>
                    <div className="sd-stat-icon sd-stat-icon--orange">
                        <span className="material-symbols-outlined">warning</span>
                    </div>
                </div>
                <div className="sd-stat-value">3 <span>Categories</span></div>
                <span className="sd-stat-badge">High Perishability</span>
            </div>

            {/* Last Updated */}
            <div className="sd-stat sd-stat--white">
                <div className="sd-stat-header">
                    <span className="sd-stat-label" />
                    <div className="sd-stat-icon sd-stat-icon--gray">
                        <span className="material-symbols-outlined">sync</span>
                    </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1e293b' }}>Last Updated</div>
                <div className="sd-stat-sub">Today, 14:02 UTC</div>
                <button className="sd-stat-refresh">Refresh Data</button>
            </div>
        </div>
    );
};

export default SDStatCards;
