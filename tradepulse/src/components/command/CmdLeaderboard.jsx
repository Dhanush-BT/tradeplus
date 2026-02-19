const routes = [
    { name: 'Lagos', arrow: '→', efficiency: 96, status: 'Optimal', statusClass: 'cmd-leaderboard-status--optimal', vol: '8,420' },
    { name: 'Nairobi', arrow: '→', efficiency: 89, status: 'Good', statusClass: 'cmd-leaderboard-status--good', vol: '6,310' },
    { name: 'Accra', arrow: '→', efficiency: 74, status: 'Moderate', statusClass: 'cmd-leaderboard-status--moderate', vol: '4,150' },
    { name: 'Mombasa', arrow: '→', efficiency: 91, status: 'Optimal', statusClass: 'cmd-leaderboard-status--optimal', vol: '5,780' },
];

const CmdLeaderboard = () => {
    return (
        <div className="cmd-leaderboard">
            <div className="cmd-leaderboard-header">
                <h3>Corridor Readiness Leaderboard</h3>
                <button className="cmd-leaderboard-viewall">View All</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Route</th>
                        <th>Efficiency</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'right' }}>Vol (MT)</th>
                    </tr>
                </thead>
                <tbody>
                    {routes.map((route, i) => (
                        <tr key={i}>
                            <td>
                                <div className="cmd-leaderboard-route">
                                    {route.name}
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </div>
                            </td>
                            <td>
                                <div className="cmd-leaderboard-efficiency">
                                    <span className="cmd-leaderboard-pct">{route.efficiency}%</span>
                                    <div className="cmd-leaderboard-bar-track">
                                        <div
                                            className="cmd-leaderboard-bar-fill"
                                            style={{ width: `${route.efficiency}%` }}
                                        />
                                    </div>
                                </div>
                            </td>
                            <td>
                                <span className={`cmd-leaderboard-status ${route.statusClass}`}>
                                    {route.status}
                                </span>
                            </td>
                            <td className="cmd-leaderboard-vol">{route.vol}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CmdLeaderboard;
