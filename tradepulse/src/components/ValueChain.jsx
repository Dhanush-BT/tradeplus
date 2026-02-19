import { Search, Box, Shield, BarChart3 } from 'lucide-react';
import './ValueChain.css';

const features = [
    {
        icon: <Search size={28} />,
        title: 'Surplus Detection',
        description: 'Monitor over-production by local market conditions through geo-spatial analysis and agro-climatic modeling.',
    },
    {
        icon: <Box size={28} />,
        title: 'Digital Twin',
        description: 'Predict real-time demand-supply conditions using digital replicas of your leading exports in global markets.',
    },
    {
        icon: <Shield size={28} />,
        title: 'Compliance Tower',
        description: 'Automate regulatory compliance across borders – from Phyto-sanitary certificates to digital documentation.',
    },
    {
        icon: <BarChart3 size={28} />,
        title: 'Demand Signal',
        description: 'Track live buying signals from global markets to pinpoint timing and pricing for your product categories.',
    },
];

const ValueChain = () => {
    return (
        <section className="value-chain section" id="features">
            <div className="container">
                <h2 className="section-title">Intelligence across the value chain</h2>
                <p className="section-subtitle">
                    Our platform integrates four core pillars to streamline your export operations from origin to destination.
                </p>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div className="feature-card" key={index}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ValueChain;
