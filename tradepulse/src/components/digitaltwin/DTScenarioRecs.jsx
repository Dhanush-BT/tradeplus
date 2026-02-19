const scenarios = [
    {
        badgeClass: 'dt-scenario-badge--green',
        badgeLabel: 'Optimal Route',
        title: 'UAE via Corridor B',
        description: 'Bypasses congestion in Red Sea. Adds 200km but saves 4 days due to faster clearance.',
        metric: 'ROI  +18%',
    },
    {
        badgeClass: 'dt-scenario-badge--orange',
        badgeLabel: 'Supply Alert',
        title: 'Increase Inventory Buffer',
        description: 'Predicted diaspora demand spike during Diwali requires 15% more stock.',
        metric: 'Risk Mitigation',
    },
    {
        badgeClass: 'dt-scenario-badge--gray',
        badgeLabel: 'Cost Save',
        title: 'Consolidate Shipments',
        description: 'Merge LCL shipments with Partner X to reduce friction costs.',
        metric: 'Save  $2.4k',
    },
];

const DTScenarioRecs = () => {
    return (
        <>
            <div className="dt-ai-section-title">
                <span className="material-symbols-outlined">smart_toy</span>
                AI Scenario Recs
            </div>
            <div className="dt-scenario-cards">
                {scenarios.map((sc, i) => (
                    <div className="dt-scenario-card" key={i}>
                        <span className={`dt-scenario-badge ${sc.badgeClass}`}>{sc.badgeLabel}</span>
                        <h4>{sc.title}</h4>
                        <p>{sc.description}</p>
                        <div className="dt-scenario-footer">
                            <span className="dt-scenario-metric">{sc.metric}</span>
                            <div className="dt-scenario-arrow">
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default DTScenarioRecs;
