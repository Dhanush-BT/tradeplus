const SDRightPanels = () => {
    return (
        <div className="sd-right-panels">
            {/* Regional Surplus Concentration */}
            <div className="sd-regional-card">
                <div className="sd-regional-header">
                    <h3>Regional Surplus Concentration</h3>
                    <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#94a3b8', cursor: 'pointer' }}>
                        more_horiz
                    </span>
                </div>
                <div className="sd-regional-map">
                    <svg viewBox="0 0 340 180" xmlns="http://www.w3.org/2000/svg">
                        {/* Background tint */}
                        <rect width="340" height="180" rx="12" fill="#e6f7f5" />

                        {/* India map simplified */}
                        <path
                            d="M100 30 L130 25 L160 28 L180 35 L200 30 L220 38 L240 45 L250 60 L255 80 L248 100 L240 115 L230 125 L220 135 L200 148 L185 155 L175 150 L165 140 L155 135 L145 125 L130 115 L120 100 L110 85 L105 65 L98 50 Z"
                            fill="#b2e0db"
                            stroke="#64B6AC"
                            strokeWidth="1"
                            opacity="0.8"
                        />
                        {/* Sri Lanka */}
                        <path
                            d="M200 155 L208 150 L215 158 L210 168 L202 165 Z"
                            fill="#b2e0db"
                            stroke="#64B6AC"
                            strokeWidth="0.5"
                            opacity="0.6"
                        />

                        {/* Surplus hotspots */}
                        <circle cx="135" cy="55" r="12" fill="#64B6AC" opacity="0.5" />
                        <circle cx="135" cy="55" r="5" fill="#64B6AC" opacity="0.9" />

                        <circle cx="225" cy="80" r="8" fill="#64B6AC" opacity="0.4" />
                        <circle cx="225" cy="80" r="3.5" fill="#64B6AC" opacity="0.85" />

                        <circle cx="180" cy="120" r="10" fill="#64B6AC" opacity="0.45" />
                        <circle cx="180" cy="120" r="4" fill="#64B6AC" opacity="0.85" />

                        {/* Low activity dots */}
                        <circle cx="160" cy="65" r="3" fill="#94a3b8" opacity="0.5" />
                        <circle cx="200" cy="100" r="3" fill="#94a3b8" opacity="0.5" />
                    </svg>
                </div>
                <div className="sd-regional-legend">
                    <div className="sd-regional-legend-item">
                        <span className="sd-regional-legend-dot sd-regional-legend-dot--high" />
                        High Surplus
                    </div>
                    <div className="sd-regional-legend-item">
                        <span className="sd-regional-legend-dot sd-regional-legend-dot--low" />
                        Low Activity
                    </div>
                </div>
            </div>

            {/* Scatter: Surplus vs SECV Readiness */}
            <div className="sd-scatter-card">
                <div className="sd-scatter-header">
                    <h3>Surplus vs. SECV Readiness</h3>
                    <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#94a3b8', cursor: 'pointer' }}>
                        open_in_full
                    </span>
                </div>
                <div className="sd-scatter-chart">
                    <span className="sd-scatter-y-label">Surplus %</span>
                    <svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
                        {/* Grid lines */}
                        <g stroke="#f1f5f9" strokeWidth="1">
                            <line x1="30" y1="20" x2="290" y2="20" />
                            <line x1="30" y1="60" x2="290" y2="60" />
                            <line x1="30" y1="100" x2="290" y2="100" />
                            <line x1="30" y1="140" x2="290" y2="140" />
                            <line x1="30" y1="170" x2="290" y2="170" />
                        </g>
                        {/* Axes */}
                        <line x1="30" y1="170" x2="290" y2="170" stroke="#e2e8f0" strokeWidth="1.5" />
                        <line x1="30" y1="20" x2="30" y2="170" stroke="#e2e8f0" strokeWidth="1.5" />

                        {/* Data points */}
                        <circle cx="80" cy="140" r="6" fill="#94a3b8" opacity="0.6" />
                        <circle cx="150" cy="80" r="7" fill="#64B6AC" opacity="0.7" />
                        <circle cx="190" cy="70" r="8" fill="#64B6AC" opacity="0.75" />
                        <circle cx="230" cy="60" r="7" fill="#64B6AC" opacity="0.8" />
                        <circle cx="260" cy="50" r="9" fill="#64B6AC" opacity="0.85" />
                    </svg>
                </div>
                <div className="sd-scatter-x-label">SECV Readiness Score</div>
            </div>
        </div>
    );
};

export default SDRightPanels;
