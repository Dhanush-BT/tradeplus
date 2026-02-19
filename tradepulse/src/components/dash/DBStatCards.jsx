const DBStatCards = () => {
    return (
        <div className="db-stats">
            {/* Total Inventory Managed */}
            <div className="db-stat db-stat--white">
                <div className="db-stat-header">
                    <span className="db-stat-label">Total Inventory Managed</span>
                    <div className="db-stat-icon db-stat-icon--teal">
                        <span className="material-symbols-outlined">inventory_2</span>
                    </div>
                </div>
                <div className="db-stat-value">12,450 <span>MT</span></div>
                <div className="db-stat-change">↗ +8.4% vs last Qtr</div>
            </div>

            {/* Avg. SECV Score */}
            <div className="db-stat db-stat--white">
                <div className="db-stat-header">
                    <span className="db-stat-label">Avg. SECV Score</span>
                    <div className="db-stat-icon db-stat-icon--blue">
                        <span className="material-symbols-outlined">verified</span>
                    </div>
                </div>
                <div className="db-stat-value">84.2 <span className="db-badge-high">High</span></div>
                <div className="db-stat-bar">
                    <div className="db-stat-bar-fill" style={{ width: '84%' }} />
                </div>
            </div>

            {/* Active Surplus Risk */}
            <div className="db-stat db-stat--green">
                <div className="db-stat-header">
                    <span className="db-stat-label">Active Surplus Risk</span>
                    <div className="db-stat-icon db-stat-icon--orange">
                        <span className="material-symbols-outlined">warning</span>
                    </div>
                </div>
                <div className="db-stat-value">420 <span>MT</span></div>
                <div className="db-stat-warning">
                    <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#f97316' }}>error</span>
                    3 Categories Critical
                </div>
            </div>

            {/* Proj. Revenue Opp. */}
            <div className="db-stat db-stat--dark">
                <div className="db-stat-header">
                    <span className="db-stat-label db-stat-label--light">Proj. Revenue Opp.</span>
                    <div className="db-stat-icon db-stat-icon--dark">
                        <span className="material-symbols-outlined">attach_money</span>
                    </div>
                </div>
                <div className="db-stat-value db-stat-value--light">$2.45M</div>
                <div className="db-stat-sub db-stat-sub--light">Based on current optimization</div>
            </div>
        </div>
    );
};

export default DBStatCards;
