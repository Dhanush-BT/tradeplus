const DTMap = () => {
    return (
        <div className="dt-map-area">
            {/* Floating Port Card */}
            <div className="dt-port-card">
                <div className="dt-port-card-icon">
                    <span className="material-symbols-outlined">directions_boat</span>
                </div>
                <div className="dt-port-card-info">
                    <h4>Port of Rotterdam</h4>
                    <p>
                        Throughput: <strong>98.4%</strong>
                        <br />
                        Congestion: <span className="dt-low">Low</span>
                    </p>
                </div>
            </div>

            {/* SVG Globe Visualization */}
            <div className="dt-map-visual">
                <div className="dt-globe-container">
                    <svg
                        viewBox="0 0 500 500"
                        xmlns="http://www.w3.org/2000/svg"
                        className="dt-globe-svg"
                    >
                        <defs>
                            {/* Globe gradient */}
                            <radialGradient id="globeGrad" cx="40%" cy="35%" r="55%">
                                <stop offset="0%" stopColor="#2a3a4a" />
                                <stop offset="60%" stopColor="#1a2a38" />
                                <stop offset="100%" stopColor="#0f1924" />
                            </radialGradient>

                            {/* Atmospheric glow */}
                            <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
                                <stop offset="85%" stopColor="transparent" />
                                <stop offset="95%" stopColor="rgba(100,182,172,0.06)" />
                                <stop offset="100%" stopColor="rgba(100,182,172,0.02)" />
                            </radialGradient>

                            {/* Dot glow filter */}
                            <filter id="dotGlow" x="-50%" y="-50%" width="200%" height="200%">
                                <feGaussianBlur stdDeviation="4" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>

                            {/* Outer glow filter */}
                            <filter id="outerGlow" x="-20%" y="-20%" width="140%" height="140%">
                                <feGaussianBlur stdDeviation="8" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>

                            {/* Clip for continent shapes */}
                            <clipPath id="globeClip">
                                <circle cx="250" cy="250" r="190" />
                            </clipPath>
                        </defs>

                        {/* Background grid lines */}
                        <g opacity="0.06" stroke="#64B6AC" strokeWidth="0.5" fill="none">
                            <line x1="50" y1="250" x2="450" y2="250" />
                            <line x1="250" y1="50" x2="250" y2="450" />
                            <line x1="100" y1="100" x2="400" y2="400" />
                            <line x1="400" y1="100" x2="100" y2="400" />
                            <rect x="80" y="80" width="340" height="340" rx="8" />
                            <rect x="140" y="140" width="220" height="220" rx="6" />
                        </g>

                        {/* Outer atmospheric glow */}
                        <circle cx="250" cy="250" r="200" fill="none"
                            stroke="rgba(100,182,172,0.08)" strokeWidth="2" />
                        <circle cx="250" cy="250" r="208" fill="none"
                            stroke="rgba(100,182,172,0.04)" strokeWidth="1" />

                        {/* Globe sphere */}
                        <circle cx="250" cy="250" r="190" fill="url(#globeGrad)" />
                        <circle cx="250" cy="250" r="190" fill="url(#glowGrad)" />

                        {/* Continent shapes (simplified) clipped to globe */}
                        <g clipPath="url(#globeClip)" fill="#2d4050" opacity="0.9">
                            {/* Europe */}
                            <path d="M230 120 L245 115 L260 118 L275 110 L285 115 L290 125 L285 140 L270 145 L260 155 L250 148 L240 150 L230 142 L225 130 Z" />
                            {/* British Isles */}
                            <path d="M215 120 L222 115 L228 118 L225 128 L218 130 Z" />
                            {/* Scandinavia */}
                            <path d="M255 85 L262 80 L270 82 L275 95 L278 108 L270 110 L260 105 L255 95 Z" />

                            {/* Africa */}
                            <path d="M235 160 L250 155 L268 158 L280 165 L290 175 L300 195 L308 220 L310 250 L305 275 L295 300 L280 320 L265 330 L255 325 L250 310 L240 290 L232 265 L228 240 L225 215 L222 195 L225 175 L230 165 Z" />
                            {/* Madagascar */}
                            <path d="M315 285 L320 278 L325 290 L322 300 L315 295 Z" />

                            {/* Middle East */}
                            <path d="M290 145 L310 140 L330 148 L340 160 L335 170 L320 175 L310 180 L295 172 L288 162 Z" />
                            {/* Arabian Peninsula */}
                            <path d="M310 180 L325 178 L340 185 L345 200 L335 210 L320 205 L310 195 Z" />

                            {/* South America (partial, left edge) */}
                            <path d="M130 220 L145 210 L155 215 L165 230 L172 255 L175 280 L170 310 L160 340 L148 355 L135 345 L125 320 L118 290 L115 260 L120 240 Z" />

                            {/* North America (partial, upper left) */}
                            <path d="M90 110 L115 95 L140 90 L165 95 L180 105 L185 120 L180 135 L170 148 L155 155 L140 160 L125 155 L110 145 L95 135 L88 120 Z" />
                            {/* Greenland */}
                            <path d="M160 65 L180 58 L195 62 L200 75 L192 85 L175 88 L162 80 Z" />

                            {/* India subcontinent */}
                            <path d="M340 175 L355 170 L365 180 L368 200 L360 220 L348 230 L340 218 L335 200 L338 185 Z" />
                        </g>

                        {/* Grid lines on globe (latitude/longitude curves) */}
                        <g clipPath="url(#globeClip)" fill="none" stroke="rgba(100,182,172,0.08)" strokeWidth="0.5">
                            {/* Latitude lines */}
                            <ellipse cx="250" cy="170" rx="185" ry="20" />
                            <ellipse cx="250" cy="210" rx="188" ry="18" />
                            <ellipse cx="250" cy="250" rx="190" ry="15" />
                            <ellipse cx="250" cy="290" rx="188" ry="18" />
                            <ellipse cx="250" cy="330" rx="185" ry="20" />
                            {/* Longitude lines */}
                            <ellipse cx="250" cy="250" rx="60" ry="190" />
                            <ellipse cx="250" cy="250" rx="130" ry="190" />
                            <ellipse cx="250" cy="250" rx="190" ry="190" />
                        </g>

                        {/* Trade route arcs */}
                        <g fill="none" strokeWidth="1.5" strokeDasharray="6 4">
                            {/* Europe to East Africa */}
                            <path d="M255 135 Q 300 200, 295 270"
                                stroke="rgba(100,182,172,0.35)" />
                            {/* Europe to Middle East */}
                            <path d="M260 130 Q 290 140, 320 158"
                                stroke="rgba(59,130,246,0.3)" />
                            {/* Middle East to India */}
                            <path d="M330 170 Q 345 185, 355 195"
                                stroke="rgba(100,182,172,0.25)" />
                            {/* North America to Europe */}
                            <path d="M175 115 Q 210 95, 235 120"
                                stroke="rgba(59,130,246,0.25)" />
                        </g>

                        {/* Glowing trade dots */}
                        <g filter="url(#dotGlow)">
                            {/* London */}
                            <circle cx="240" cy="128" r="4" fill="#64B6AC" opacity="0.9" />
                            {/* Dubai */}
                            <circle cx="325" cy="165" r="4" fill="#64B6AC" opacity="0.9" />
                            {/* East Africa (Mombasa) */}
                            <circle cx="295" cy="268" r="4" fill="#64B6AC" opacity="0.9" />
                            {/* Lagos */}
                            <circle cx="238" cy="225" r="4.5" fill="#3b82f6" opacity="0.85" />
                            {/* New York area */}
                            <circle cx="148" cy="130" r="3.5" fill="#64B6AC" opacity="0.7" />
                            {/* India */}
                            <circle cx="352" cy="198" r="3" fill="#3b82f6" opacity="0.7" />
                        </g>

                        {/* Subtle edge highlight on globe */}
                        <circle cx="250" cy="250" r="190" fill="none"
                            stroke="rgba(100,182,172,0.12)" strokeWidth="1.5" />

                        {/* Specular highlight (top-left) */}
                        <ellipse cx="200" cy="180" rx="80" ry="60" fill="rgba(255,255,255,0.02)"
                            clipPath="url(#globeClip)" />
                    </svg>

                    {/* City Labels */}
                    <div className="dt-globe-label" style={{ top: '22%', left: '42%' }}>London</div>
                    <div className="dt-globe-label" style={{ top: '50%', left: '40%' }}>Lagos</div>
                    <div className="dt-globe-label" style={{ top: '29%', right: '30%' }}>Dubai</div>
                    <div className="dt-globe-label" style={{ top: '56%', right: '34%' }}>Mombasa</div>
                </div>
            </div>

            {/* Corridor Alert */}
            <div className="dt-corridor-alert">
                <div className="dt-corridor-alert-icon">
                    <span className="material-symbols-outlined">warning</span>
                </div>
                <div className="dt-corridor-alert-info">
                    <h4>Red Sea Corridor</h4>
                    <p>
                        Risk Level: <span className="dt-high">HIGH</span>
                        <br />
                        Delay: +48h
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DTMap;
