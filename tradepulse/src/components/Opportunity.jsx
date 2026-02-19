import { TrendingUp, Users } from 'lucide-react';
import './Opportunity.css';

const bars = [
    { label: 'TAM (Total Addressable Market)', value: '$1.9T', width: '95%', color: 'var(--primary-500)' },
    { label: 'SAM (Serviceable Available Market)', value: '$400B', width: '60%', color: 'var(--primary-400)' },
    { label: 'SOM (Serviceable Obtainable Market)', value: '$12B', width: '25%', color: 'var(--accent-500)' },
];

const Opportunity = () => {
    return (
        <section className="opportunity section" id="market">
            <div className="container opportunity-inner">
                <div className="opportunity-content">
                    <h2 className="opportunity-title">
                        Unlocking a Trillion-Dollar Opportunity
                    </h2>
                    <p className="opportunity-desc">
                        The gap between total surplus and global demand represents a massive untapped market. TradePulse bridges this divide with technology.
                    </p>
                    <div className="opportunity-highlights">
                        <div className="highlight-item">
                            <div className="highlight-icon">
                                <TrendingUp size={20} />
                            </div>
                            <div>
                                <h4>High Growth Corridors</h4>
                                <p>Mapping exporters to 50+ active trade corridors.</p>
                            </div>
                        </div>
                        <div className="highlight-item">
                            <div className="highlight-icon">
                                <Users size={20} />
                            </div>
                            <div>
                                <h4>Demographic Shift</h4>
                                <p>200M+ diaspora consumer segments globally.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="opportunity-chart">
                    <div className="chart-card">
                        {bars.map((bar, i) => (
                            <div className="bar-group" key={i}>
                                <div className="bar-header">
                                    <span className="bar-label">{bar.label}</span>
                                    <span className="bar-value">{bar.value}</span>
                                </div>
                                <div className="bar-track">
                                    <div
                                        className="bar-fill"
                                        style={{ width: bar.width, background: bar.color }}
                                    />
                                </div>
                            </div>
                        ))}
                        <p className="chart-footnote">
                            Source: Industry estimates based on global agricultural trade data
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Opportunity;
