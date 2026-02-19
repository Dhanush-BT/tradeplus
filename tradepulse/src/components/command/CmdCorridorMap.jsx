const cities = [
    { name: 'New York', left: '22%', top: '48%' },
    { name: 'London', left: '42%', top: '30%' },
    { name: 'Dubai', left: '56%', top: '45%' },
    { name: 'Lagos', left: '38%', top: '62%' },
];

const CmdCorridorMap = () => {
    return (
        <div className="cmd-map">
            {/* Tabs */}
            <div className="cmd-map-tabs">
                <button className="cmd-map-tab cmd-map-tab--active">
                    Active Corridors: 24
                </button>
                <button className="cmd-map-tab cmd-map-tab--inactive">
                    <span className="cmd-map-tab-dot" />
                    Live Monitoring
                </button>
            </div>

            {/* Map Canvas */}
            <div className="cmd-map-canvas">
                <div className="cmd-map-grid" />

                {/* Curve lines connecting cities */}
                <div className="cmd-map-curve">
                    <svg viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* New York to London */}
                        <path
                            d="M132 144 Q 200 60, 252 90"
                            stroke="rgba(100,182,172,0.4)"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            fill="none"
                        />
                        {/* London to Dubai */}
                        <path
                            d="M252 90 Q 310 100, 336 135"
                            stroke="rgba(100,182,172,0.3)"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            fill="none"
                        />
                        {/* Dubai to Lagos */}
                        <path
                            d="M336 135 Q 300 170, 228 186"
                            stroke="rgba(59,130,246,0.3)"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            fill="none"
                        />
                        {/* Lagos to New York */}
                        <path
                            d="M228 186 Q 160 200, 132 144"
                            stroke="rgba(59,130,246,0.2)"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            fill="none"
                        />
                        {/* Area fill */}
                        <path
                            d="M50 220 Q 150 100, 300 160 Q 450 220, 580 120 L 580 280 L 50 280 Z"
                            fill="url(#areaGradient)"
                        />
                        <path
                            d="M50 220 Q 150 100, 300 160 Q 450 220, 580 120"
                            stroke="rgba(100,182,172,0.5)"
                            strokeWidth="2"
                            fill="none"
                        />
                        <defs>
                            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="rgba(100,182,172,0.15)" />
                                <stop offset="100%" stopColor="rgba(100,182,172,0)" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                {/* City Markers */}
                {cities.map((city) => (
                    <div
                        key={city.name}
                        className="cmd-map-city"
                        style={{ left: city.left, top: city.top }}
                    >
                        <span className="cmd-map-city-dot" />
                        {city.name}
                    </div>
                ))}
            </div>

            {/* Zoom Controls */}
            <div className="cmd-map-zoom">
                <button aria-label="Zoom in">+</button>
                <button aria-label="Zoom out">−</button>
            </div>
        </div>
    );
};

export default CmdCorridorMap;
