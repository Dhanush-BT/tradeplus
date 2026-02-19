const DashSidebar = () => {
    return (
        <aside className="dash-left">
            {/* SECV Snapshot */}
            <div className="dash-card dash-secv">
                <div className="dash-secv-header">
                    <div>
                        <div className="dash-secv-title">SECV Snapshot</div>
                        <div className="dash-secv-sub">Export Readiness Score</div>
                    </div>
                    <div className="dash-secv-icon">
                        <span className="material-symbols-outlined">analytics</span>
                    </div>
                </div>
                <div className="dash-secv-score">
                    <strong>78</strong>
                    <span>/ 100</span>
                </div>
                <div className="dash-progress-track">
                    <div className="dash-progress-fill" style={{ width: '78%' }} />
                </div>
                <button className="dash-secv-link">
                    View detailed report
                    <span className="material-symbols-outlined">arrow_forward</span>
                </button>
            </div>

            {/* Upgrade Card */}
            <div className="dash-upgrade">
                <div className="dash-upgrade-bg-icon">
                    <span className="material-symbols-outlined">rocket_launch</span>
                </div>
                <h4>Upgrade to Pro</h4>
                <p>Get advanced market predictions and unlimited data exports.</p>
                <button className="dash-upgrade-btn">Learn More</button>
            </div>
        </aside>
    );
};

export default DashSidebar;
