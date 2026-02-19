const DBDigitalTwin = () => {
    return (
        <div className="db-twin-card">
            <div className="db-twin-header">
                <div className="db-twin-title">
                    <span className="material-symbols-outlined" style={{ fontSize: 20 }}>settings_suggest</span>
                    <h3>Digital Twin: What-If Simulation</h3>
                </div>
                <span className="db-twin-badge">Active Sim</span>
            </div>

            <div className="db-twin-scenario">
                <span>Scenario:</span> <strong>UAE Festival Surge</strong>
            </div>

            {/* Visual placeholder — animated wave lines */}
            <div className="db-twin-visual">
                <svg viewBox="0 0 440 100" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0 60 Q 30 40, 60 55 Q 90 70, 120 50 Q 150 30, 180 45 Q 210 60, 240 40 Q 270 20, 300 35 Q 330 50, 360 30 Q 390 10, 440 25"
                        fill="none" stroke="rgba(100,182,172,0.4)" strokeWidth="1.5"
                    />
                    <path
                        d="M0 75 Q 40 55, 80 65 Q 120 75, 160 55 Q 200 35, 240 50 Q 280 65, 320 45 Q 360 25, 400 40 L440 35"
                        fill="none" stroke="rgba(100,182,172,0.2)" strokeWidth="1" strokeDasharray="4 3"
                    />
                </svg>
            </div>

            {/* Bottom Metrics */}
            <div className="db-twin-metrics">
                <div className="db-twin-metric">
                    <span className="db-twin-metric-label">Profit Impact</span>
                    <span className="db-twin-metric-value db-twin-metric-value--green">+18.5%</span>
                    <span className="db-twin-metric-sub">Projected Increase</span>
                </div>
                <div className="db-twin-metric">
                    <span className="db-twin-metric-label">Speed to Market</span>
                    <span className="db-twin-metric-value db-twin-metric-value--teal">-2 Days</span>
                    <span className="db-twin-metric-sub">Faster delivery</span>
                </div>
            </div>
        </div>
    );
};

export default DBDigitalTwin;
