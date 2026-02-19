const DBForecastChart = () => {
    return (
        <div className="db-forecast-card">
            <div className="db-forecast-header">
                <div>
                    <h3>Inventory vs. Surplus Forecast</h3>
                    <p className="db-forecast-sub">6-Month seasonal trend analysis</p>
                </div>
                <span className="material-symbols-outlined db-more-btn">more_horiz</span>
            </div>

            {/* Legend */}
            <div className="db-forecast-legend">
                <div className="db-forecast-legend-item">
                    <span className="db-forecast-legend-dot" style={{ background: '#64B6AC' }} />
                    Inventory
                </div>
                <div className="db-forecast-legend-item">
                    <span className="db-forecast-legend-dot" style={{ background: '#f97316' }} />
                    Surplus
                </div>
            </div>

            {/* Chart SVG */}
            <div className="db-forecast-chart">
                <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                    {/* Grid lines */}
                    <g stroke="#f1f5f9" strokeWidth="0.5">
                        <line x1="0" y1="40" x2="400" y2="40" />
                        <line x1="0" y1="80" x2="400" y2="80" />
                        <line x1="0" y1="120" x2="400" y2="120" />
                        <line x1="0" y1="160" x2="400" y2="160" />
                    </g>

                    {/* Inventory line (teal, going up) */}
                    <path
                        d="M0 150 Q 40 148, 80 140 Q 120 132, 160 110 Q 200 90, 240 70 Q 280 55, 320 50 Q 360 48, 400 40"
                        fill="none"
                        stroke="#64B6AC"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                    {/* Inventory area fill */}
                    <path
                        d="M0 150 Q 40 148, 80 140 Q 120 132, 160 110 Q 200 90, 240 70 Q 280 55, 320 50 Q 360 48, 400 40 L400 200 L0 200 Z"
                        fill="url(#inventoryGrad)"
                        opacity="0.15"
                    />

                    {/* Surplus line (orange, wavy) */}
                    <path
                        d="M0 165 Q 40 162, 80 155 Q 120 148, 160 130 Q 200 120, 240 110 Q 280 105, 320 90 Q 360 85, 400 75"
                        fill="none"
                        stroke="#f97316"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="6 4"
                    />

                    <defs>
                        <linearGradient id="inventoryGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#64B6AC" />
                            <stop offset="100%" stopColor="#64B6AC" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            {/* X-axis labels */}
            <div className="db-forecast-x-labels">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
            </div>
        </div>
    );
};

export default DBForecastChart;
