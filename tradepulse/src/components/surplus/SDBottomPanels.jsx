const SDBottomPanels = () => {
    return (
        <div className="sd-bottom-row">
            {/* AI Scenario Suggestions */}
            <div className="sd-ai-card">
                <div className="sd-ai-header">
                    <span className="material-symbols-outlined">tips_and_updates</span>
                    <h3>AI Scenario Suggestions</h3>
                </div>
                <div className="sd-ai-list">
                    <div className="sd-ai-item">
                        <div className="sd-ai-num">1</div>
                        <div className="sd-ai-text">
                            <p>
                                Route 200T of <span className="sd-highlight">Basmati Rice</span> to Dubai via Jebel Ali to offset local spoilage risk.
                            </p>
                            <div className="sd-ai-meta">
                                <span className="sd-ai-confidence">Confidence: 94%</span>
                                <button className="sd-ai-action">Apply Action</button>
                            </div>
                        </div>
                    </div>
                    <div className="sd-ai-item">
                        <div className="sd-ai-num">2</div>
                        <div className="sd-ai-text">
                            <p>
                                Consolidate Cotton Textiles shipment with Partner X for EU corridor efficiency.
                            </p>
                            <div className="sd-ai-meta">
                                <span className="sd-ai-confidence">Confidence: 81%</span>
                                <button className="sd-ai-action">View Details</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Community Intelligence */}
            <div className="sd-community-card">
                <div className="sd-community-header">
                    <div className="sd-community-title">
                        <span className="material-symbols-outlined">forum</span>
                        <h3>Community Intelligence</h3>
                    </div>
                    <span className="sd-community-live">LIVE</span>
                </div>
                <div className="sd-community-list">
                    <div className="sd-community-item">
                        <div className="sd-community-avatar">
                            <span className="material-symbols-outlined">person</span>
                        </div>
                        <div className="sd-community-info">
                            <div className="sd-community-name-row">
                                <span className="sd-community-name">Rajiv K.</span>
                                <span className="sd-community-time">2m ago</span>
                            </div>
                            <p className="sd-community-msg">
                                &quot;Seeing huge demand for <span className="sd-hashtag">#Spices</span> in Vietnam due to local crop failure. Prices up...
                            </p>
                        </div>
                    </div>
                    <div className="sd-community-item">
                        <div className="sd-community-avatar">
                            <span className="material-symbols-outlined">person</span>
                        </div>
                        <div className="sd-community-info">
                            <div className="sd-community-name-row">
                                <span className="sd-community-name">Sarah L.</span>
                                <span className="sd-community-time">15m ago</span>
                            </div>
                            <p className="sd-community-msg">
                                &quot;Port congestion easing in Rotterdam. <span className="sd-hashtag">#Logistics</span> update attached.&quot;
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SDBottomPanels;
