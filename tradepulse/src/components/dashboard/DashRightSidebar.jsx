const DashRightSidebar = () => {
    return (
        <aside className="dash-right">
            {/* Trending Discussions */}
            <div className="dash-card dash-trending">
                <div className="dash-trending-header">
                    <span className="material-symbols-outlined">local_fire_department</span>
                    <h3>Trending Discussions</h3>
                </div>
                <div className="dash-trending-list">
                    <div className="dash-trending-item">
                        <div className="dash-trending-item-top">
                            <h4>Shipping logistics to Kenya</h4>
                            <time>2m ago</time>
                        </div>
                        <p>Best routes for perishable goods?</p>
                    </div>
                    <div className="dash-trending-divider" />
                    <div className="dash-trending-item">
                        <div className="dash-trending-item-top">
                            <h4>Digital payment gateways</h4>
                            <time>15m ago</time>
                        </div>
                        <p>M-Pesa integration guide for SMEs.</p>
                    </div>
                    <div className="dash-trending-divider" />
                    <div className="dash-trending-item">
                        <div className="dash-trending-item-top">
                            <h4>Packaging standards EU</h4>
                            <time>1h ago</time>
                        </div>
                        <p>Eco-friendly requirements update.</p>
                    </div>
                </div>
                <button className="dash-trending-viewall">View All Topics</button>
            </div>

            {/* Live Diaspora Demand */}
            <div className="dash-card dash-demand">
                <div className="dash-demand-header">
                    <h3>Live Diaspora Demand</h3>
                    <span className="dash-demand-pulse" />
                </div>
                <p className="dash-demand-sub">Real-time product inquiries index</p>
                <div className="dash-demand-chart">
                    {[
                        { height: '40%', color: '#C0FDFB', label: '40%' },
                        { height: '60%', color: '#C0FDFB', label: '60%' },
                        { height: '50%', color: '#C0FDFB', label: '50%' },
                        { height: '75%', color: 'rgba(100,182,172,0.4)', label: '75%' },
                        { height: '65%', color: 'rgba(100,182,172,0.6)', label: '65%' },
                        { height: '85%', color: '#64B6AC', label: '85%' },
                    ].map((bar, i) => (
                        <div
                            key={i}
                            className="dash-demand-bar"
                            style={{ height: bar.height, background: bar.color }}
                        >
                            <div className="dash-demand-tooltip">{bar.label}</div>
                        </div>
                    ))}
                </div>
                <button className="dash-demand-shop">
                    <span className="material-symbols-outlined">store</span>
                    Shop Trends Now
                </button>
            </div>

            {/* Top Contributors */}
            <div className="dash-card dash-contributors">
                <h3>Top Contributors</h3>
                <div className="dash-contributors-list">
                    <div className="dash-contributor">
                        <div className="dash-contributor-avatar-wrap">
                            <img
                                className="dash-contributor-avatar dash-contributor-avatar--gold"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD06XW6L5pAhfFKs8_C5-ntzPKr1d3qdlYhv1g4wqq0gNIh6z8YO-hPGAMAvMjvyotofRIJ4I5r2dXumuMERtlHzqC1-Zdz9jpZoHNi_nuhrTl-5ZDFjjv8d-U-hy-tdwI9WrchI0Tp9Q2XNv4I2KYo7RGvf35KB37HuU2_mKQZjZj66vAfdiYNaWVBrompaRhNi1Hedn2Uq5HOkvMJD7B7z61vRuPEjuHl2E6EcqRusc1pGVdQf4vxqxhS3fut5ZWFWeQTPsMTKvZ1"
                                alt="Sarah Jenkins"
                            />
                            <span className="dash-contributor-star">★</span>
                        </div>
                        <div className="dash-contributor-info">
                            <h4>Sarah Jenkins</h4>
                            <p>Agri-Export Expert</p>
                        </div>
                        <span className="dash-contributor-level dash-contributor-level--gold">Lvl 12</span>
                    </div>

                    <div className="dash-contributor">
                        <div className="dash-contributor-avatar-wrap">
                            <img
                                className="dash-contributor-avatar dash-contributor-avatar--default"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7quv_XLWN1s2I2psJqQnfEtJI94zrBGq6hZx2F94nUHa4ZNHMeQa3dywxieV-yg118yYNKU3H1imyk7QuoEHkTOUhkHjWhhwJ4ryWVZVH33DqlX62-P1G49em_UDeGLE9kVqUg9EiUFROeJ16yCDGSTK49sZt39NxLsbq8RKnb8qua8Luc7TvDWoUxYExT621yg7uVYyy1QGU9_0UWReMcGtJSlLU0BdUS6897I8YbxIyGpznNzH3wihxF9UigsPYWN0FoMtdWXHE"
                                alt="David Chen"
                            />
                        </div>
                        <div className="dash-contributor-info">
                            <h4>David Chen</h4>
                            <p>Logistics Specialist</p>
                        </div>
                        <span className="dash-contributor-level dash-contributor-level--default">Lvl 9</span>
                    </div>

                    <div className="dash-contributor">
                        <div className="dash-contributor-avatar-wrap">
                            <img
                                className="dash-contributor-avatar dash-contributor-avatar--default"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeT87qkNbqC2hLOj2fDCGjpSott2YPpY5w-XYUvjdMAStde-tQrT_GY-TqAC_7vIzCsAWEErJJznfh_peeI1cgEDTQg6EhjzFPgGKK5JmyWIfh0jZRmp_gKuz5OkzR7Z7loofSpG35wfFkM484qngZCzp7xuju6nVQPfXmeJDndaM425EeC94-yPRXPmnXEdHcV07XH2okEiPwMw5ac7VitsH61erplAEV6ReLD1SfJfGCerPpPOf1uOfKdQwJAd2dRpg5gEYSuoJg"
                                alt="Marcus O."
                            />
                        </div>
                        <div className="dash-contributor-info">
                            <h4>Marcus O.</h4>
                            <p>Market Analyst</p>
                        </div>
                        <span className="dash-contributor-level dash-contributor-level--default">Lvl 7</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default DashRightSidebar;
