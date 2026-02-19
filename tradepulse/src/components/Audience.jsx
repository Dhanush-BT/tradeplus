import { CheckCircle, ArrowUpRight } from 'lucide-react';
import './Audience.css';

const audiences = [
    {
        title: 'For SMEs',
        items: [
            'Reduce search time by up to 40% with AI-powered market matching.',
            'Access compliance in global markets.',
            'Unlock export opportunities proactively.',
        ],
        metricLabel: 'EXPORT METRIC',
        metricValue: '3x',
        metricDesc: 'Revenue growth',
        variant: 'default',
    },
    {
        title: 'Diaspora Buyers',
        items: [
            'Source authentic products directly from origin.',
            'Transparent pricing and origin tracking.',
            'Reliable, safe, and trustworthy.',
        ],
        metricLabel: 'TRUST METRIC',
        metricValue: '100%',
        metricDesc: 'Traceable origin',
        variant: 'highlight',
    },
    {
        title: 'Regulators',
        items: [
            'Real-time trade compliance data.',
            'Simplified audit trails for every trade.',
            'Standards-based record-keeping templates.',
        ],
        metricLabel: 'EFFICIENCY METRIC',
        metricValue: '~85%',
        metricDesc: 'Audit automation',
        variant: 'default',
    },
];

const Audience = () => {
    return (
        <section className="audience section" id="benefits">
            <div className="container">
                <div className="audience-grid">
                    {audiences.map((a, i) => (
                        <div className={`audience-card ${a.variant}`} key={i}>
                            <h3 className="audience-title">
                                {a.title}
                                <ArrowUpRight size={18} />
                            </h3>
                            <ul className="audience-list">
                                {a.items.map((item, j) => (
                                    <li key={j}>
                                        <CheckCircle size={16} className="check-icon" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="audience-metric">
                                <span className="metric-label">{a.metricLabel}</span>
                                <div className="metric-row">
                                    <span className="metric-value">{a.metricValue}</span>
                                    <span className="metric-desc">{a.metricDesc}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Audience;
