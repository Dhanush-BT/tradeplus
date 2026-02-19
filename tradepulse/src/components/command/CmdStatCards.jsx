const stats = [
    {
        label: 'Avg SECV Metric',
        value: '84.2',
        change: '↑ 2.4%',
        sub: 'vs. last 30 days',
        iconClass: 'cmd-stat-icon--blue',
        icon: 'bar_chart',
    },
    {
        label: 'Active Surplus (MT)',
        value: '12,450',
        change: '↑ 12%',
        sub: 'vs. last month',
        iconClass: 'cmd-stat-icon--green',
        icon: 'inventory_2',
    },
    {
        label: 'Tokenization Rate',
        value: '45%',
        change: '↑ 5%',
        sub: 'adoption metric',
        iconClass: 'cmd-stat-icon--purple',
        icon: 'token',
    },
    {
        label: 'Proj. Diaspora Demand',
        value: '4.2M',
        change: '↑ 8.1%',
        sub: 'projected volume',
        iconClass: 'cmd-stat-icon--orange',
        icon: 'trending_up',
    },
];

const CmdStatCards = () => {
    return (
        <div className="cmd-stats">
            {stats.map((stat, i) => (
                <div className="cmd-stat-card" key={i}>
                    <div className="cmd-stat-header">
                        <span className="cmd-stat-label">{stat.label}</span>
                        <div className={`cmd-stat-icon ${stat.iconClass}`}>
                            <span className="material-symbols-outlined">{stat.icon}</span>
                        </div>
                    </div>
                    <div>
                        <span className="cmd-stat-value">{stat.value}</span>
                        <span className="cmd-stat-change cmd-stat-change--up">{stat.change}</span>
                    </div>
                    <div className="cmd-stat-sub">{stat.sub}</div>
                </div>
            ))}
        </div>
    );
};

export default CmdStatCards;
