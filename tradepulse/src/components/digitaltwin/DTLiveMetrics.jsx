const velocityBars = [
    { height: '30%', active: false },
    { height: '50%', active: false },
    { height: '40%', active: false },
    { height: '65%', active: false },
    { height: '80%', active: true },
    { height: '95%', active: true },
];

const DTLiveMetrics = () => {
    return (
        <>
            {/* Header */}
            <div className="dt-metrics-header">
                <div className="dt-metrics-title">
                    <span className="dt-metrics-pulse" />
                    Live Metrics
                </div>
                <button className="dt-metrics-reset">Reset</button>
            </div>

            {/* Metric Cards */}
            <div className="dt-metric-cards">
                <div className="dt-metric-card">
                    <div className="dt-metric-label">Proj. SECV Score</div>
                    <div className="dt-metric-value">84.2</div>
                    <div className="dt-metric-sub">
                        <span className="dt-up">↗ +4.1%</span>
                    </div>
                </div>
                <div className="dt-metric-card">
                    <div className="dt-metric-label">Margin Impact</div>
                    <div className="dt-metric-value">$12k</div>
                    <div className="dt-metric-sub">per container</div>
                </div>
            </div>

            {/* Velocity Trend */}
            <div className="dt-velocity">
                <div className="dt-velocity-header">
                    <h4>Velocity Trend</h4>
                    <span>Last 6h</span>
                </div>
                <div className="dt-velocity-bars">
                    {velocityBars.map((bar, i) => (
                        <div
                            key={i}
                            className={`dt-velocity-bar${bar.active ? ' dt-velocity-bar--active' : ''}`}
                            style={{ height: bar.height }}
                        />
                    ))}
                </div>
            </div>
        </>
    );
};

export default DTLiveMetrics;
