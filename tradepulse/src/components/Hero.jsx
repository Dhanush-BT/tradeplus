import { ArrowRight, FileText, TrendingUp } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="hero">
            <div className="container hero-inner">
                <div className="hero-content">
                    <p className="hero-eyebrow">AI-DRIVEN TRADE INTELLIGENCE</p>
                    <h1 className="hero-title">
                        <span>Predict.</span>
                        <span>Comply.</span>
                        <span>Export.</span>
                    </h1>
                    <p className="hero-description">
                        The AI-native intelligence platform empowering SMEs to unlock global trade corridors with predictive analytics and automated compliance.
                    </p>
                    <div className="hero-buttons">
                        <a href="#cta" className="btn btn-primary">
                            Join the Pilot <ArrowRight size={16} />
                        </a>
                        <a href="#" className="btn btn-outline">
                            View Documentation <FileText size={16} />
                        </a>
                    </div>
                    <div className="hero-trusted">
                        <span className="trusted-label">Trusted by</span>
                        <div className="trusted-logos">
                            <span className="trusted-logo">Logistic</span>
                            <span className="trusted-logo">GlobalTrade</span>
                            <span className="trusted-logo">PortLink</span>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="dashboard-card">
                        <div className="dashboard-header">
                            <span className="dashboard-badge">TradePulse Dashboard</span>
                        </div>
                        <div className="dashboard-stats">
                            <div className="stat-item">
                                <span className="stat-value">24.5K</span>
                                <span className="stat-label">Active Routes</span>
                                <span className="stat-change positive">+12.5%</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">162</span>
                                <span className="stat-label">Countries</span>
                                <span className="stat-change positive">+3.2%</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">98.2%</span>
                                <span className="stat-label">Compliance</span>
                                <span className="stat-change positive">+0.8%</span>
                            </div>
                        </div>
                        <div className="dashboard-chart">
                            <svg viewBox="0 0 300 80" className="chart-svg">
                                <defs>
                                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="var(--primary-500)" stopOpacity="0.3" />
                                        <stop offset="100%" stopColor="var(--primary-500)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path d="M0,60 C30,55 60,50 90,45 C120,40 150,25 180,20 C210,15 240,18 270,10 L300,8 L300,80 L0,80 Z" fill="url(#chartGrad)" />
                                <path d="M0,60 C30,55 60,50 90,45 C120,40 150,25 180,20 C210,15 240,18 270,10 L300,8" fill="none" stroke="var(--primary-500)" strokeWidth="2.5" />
                                <circle cx="270" cy="10" r="4" fill="var(--primary-500)" />
                            </svg>
                            <span className="chart-label">Demand Score</span>
                        </div>
                        <div className="dashboard-actions">
                            <button className="dash-btn active">
                                <TrendingUp size={14} /> Corridor Report
                            </button>
                            <button className="dash-btn">
                                Full Setup
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
