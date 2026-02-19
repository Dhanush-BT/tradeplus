const actions = [
    {
        icon: 'priority_high',
        iconBg: '#fee2e2',
        iconColor: '#ef4444',
        title: 'Prepare FSSAI docs for Basmati',
        desc: <>Documentation expiring in <strong style={{ color: '#ef4444' }}>2 days</strong>. High priority for UAE corridor.</>,
    },
    {
        icon: 'trending_up',
        iconBg: '#ecfdf5',
        iconColor: '#10b981',
        title: 'Allocate Spices to Vietnam Corridor',
        desc: <>Demand spike detected (+15%). Potential <strong style={{ color: '#10b981' }}>$12k</strong> revenue boost.</>,
    },
    {
        icon: 'description',
        iconBg: '#dbeafe',
        iconColor: '#3b82f6',
        title: 'Verify Tokenized Invoice #4920',
        desc: 'Requires buyer digital signature for release.',
    },
];

const DBNextActions = () => {
    return (
        <div className="db-actions-card">
            <div className="db-actions-header">
                <div className="db-actions-title">
                    <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#10b981' }}>smart_toy</span>
                    <h3>AI Next Best Actions</h3>
                </div>
                <button className="db-actions-view-all">View All Actions</button>
            </div>

            <div className="db-actions-list">
                {actions.map((a, i) => (
                    <div className="db-actions-item" key={i}>
                        <div className="db-actions-icon" style={{ background: a.iconBg, color: a.iconColor }}>
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>{a.icon}</span>
                        </div>
                        <div className="db-actions-text">
                            <h4>{a.title}</h4>
                            <p>{a.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DBNextActions;
