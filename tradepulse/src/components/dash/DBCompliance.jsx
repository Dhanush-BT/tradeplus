const breakdown = [
    { dot: '#64B6AC', label: 'Tokenized Docs', pct: '70%' },
    { dot: '#f59e0b', label: 'Pending Verification', pct: '20%' },
    { dot: '#e2e8f0', label: 'Missing', pct: '10%' },
];

const DBCompliance = () => {
    return (
        <div className="db-compliance-card">
            <h3>Compliance Readiness</h3>

            {/* Donut Chart */}
            <div className="db-compliance-donut-wrap">
                <svg viewBox="0 0 120 120" className="db-compliance-donut">
                    {/* Background ring */}
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                    {/* Completed arc (92%) */}
                    <circle
                        cx="60" cy="60" r="50"
                        fill="none"
                        stroke="#64B6AC"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray="289.03 314.16"
                        strokeDashoffset="0"
                        transform="rotate(-90 60 60)"
                    />
                </svg>
                <div className="db-compliance-center">
                    <span className="db-compliance-pct">92%</span>
                    <span className="db-compliance-label">READY</span>
                </div>
            </div>

            {/* Breakdown */}
            <div className="db-compliance-breakdown">
                {breakdown.map((item, i) => (
                    <div className="db-compliance-row" key={i}>
                        <span className="db-compliance-dot" style={{ background: item.dot }} />
                        <span className="db-compliance-name">{item.label}</span>
                        <span className="db-compliance-val">{item.pct}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DBCompliance;
