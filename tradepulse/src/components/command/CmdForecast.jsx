const forecastData = [
    { label: 'Jan', surplus: 50, demand: 65 },
    { label: 'Feb', surplus: 70, demand: 55 },
    { label: 'Mar', surplus: 40, demand: 75 },
    { label: 'Apr', surplus: 60, demand: 50 },
    { label: 'May', surplus: 55, demand: 80 },
    { label: 'Jun', surplus: 75, demand: 60 },
];

const CmdForecast = () => {
    return (
        <div className="cmd-forecast">
            <div className="cmd-forecast-header">
                <h3>Surplus vs. Demand Forecast</h3>
                <select className="cmd-forecast-select" defaultValue="3m">
                    <option value="1m">Next 1 Month</option>
                    <option value="3m">Next 3 Months</option>
                    <option value="6m">Next 6 Months</option>
                </select>
            </div>
            <div className="cmd-forecast-chart">
                {forecastData.map((item, i) => (
                    <div className="cmd-forecast-bar-group" key={i}>
                        <div className="cmd-forecast-bars">
                            <div
                                className="cmd-forecast-bar cmd-forecast-bar--surplus"
                                style={{ height: `${item.surplus}%` }}
                                title={`Surplus: ${item.surplus}%`}
                            />
                            <div
                                className="cmd-forecast-bar cmd-forecast-bar--demand"
                                style={{ height: `${item.demand}%` }}
                                title={`Demand: ${item.demand}%`}
                            />
                        </div>
                        <span className="cmd-forecast-label">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CmdForecast;
