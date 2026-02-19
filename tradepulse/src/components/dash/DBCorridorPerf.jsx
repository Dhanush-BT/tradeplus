const corridors = [
    { route: 'India → UAE (Dubai)', days: '4.2 Days', pct: 90, color: '#1e293b' },
    { route: 'India → EU (Rotterdam)', days: '18.5 Days', pct: 65, color: '#94a3b8' },
    { route: 'India → Vietnam (HCMC)', days: '9.1 Days', pct: 78, color: '#3b82f6' },
    { route: 'India → USA (NJ)', days: '24 Days', pct: 50, color: '#94a3b8' },
];

const DBCorridorPerf = () => {
    return (
        <div className="db-corridor-card">
            <div className="db-corridor-header">
                <div>
                    <h3>Corridor Performance</h3>
                    <p className="db-corridor-sub">Avg. transit &amp; clearance time</p>
                </div>
                <div className="db-corridor-dots">
                    <span className="db-corridor-dot db-corridor-dot--active" />
                    <span className="db-corridor-dot" />
                </div>
            </div>

            <div className="db-corridor-list">
                {corridors.map((c, i) => (
                    <div className="db-corridor-row" key={i}>
                        <span className="db-corridor-route">{c.route}</span>
                        <div className="db-corridor-bar-wrap">
                            <div className="db-corridor-bar">
                                <div
                                    className="db-corridor-bar-fill"
                                    style={{ width: `${c.pct}%`, background: c.color }}
                                />
                            </div>
                        </div>
                        <span className="db-corridor-days">{c.days}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DBCorridorPerf;
