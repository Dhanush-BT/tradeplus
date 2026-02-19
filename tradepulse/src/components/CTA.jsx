import './CTA.css';

const CTA = () => {
    return (
        <section className="cta-section" id="cta">
            <div className="container cta-inner">
                <h2 className="cta-title">Ready to optimize your exports?</h2>
                <p className="cta-desc">
                    Join 500+ SMEs already using TradePulse to predict demand and simplify cross-border trade.
                </p>
                <div className="cta-buttons">
                    <a href="#" className="btn btn-white">
                        Get Started Now
                    </a>
                    <a href="#" className="btn btn-outline-white">
                        Contact Sales
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CTA;
