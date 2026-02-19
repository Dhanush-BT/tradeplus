const pulseEvents = [
    {
        iconClass: 'cmd-pulse-icon--red',
        icon: 'warning',
        title: 'Customs clearance delay',
        detail: 'Port of Mombasa • Impact: High',
        time: '12 min ago',
    },
    {
        iconClass: 'cmd-pulse-icon--blue',
        icon: 'info',
        title: 'New FDA compliance update',
        detail: 'Regulatory Change • Global',
        time: '45 min ago',
    },
    {
        iconClass: 'cmd-pulse-icon--green',
        icon: 'check_circle',
        title: 'Shipment Arrived',
        detail: 'Route: Accra → New York',
        time: '1h 20m ago',
    },
    {
        iconClass: 'cmd-pulse-icon--gray',
        icon: 'directions_boat',
        title: 'Vessel Departing',
        detail: 'Lagos Port Terminal B',
        time: '2h 05m ago',
    },
    {
        iconClass: 'cmd-pulse-icon--orange',
        icon: 'show_chart',
        title: 'Volume Spike Detected',
        detail: 'Corridor: Nairobi → Dubai',
        time: '3h ago',
    },
];

const CmdLivePulse = () => {
    return (
        <div className="cmd-pulse">
            <div className="cmd-pulse-header">
                <div className="cmd-pulse-title">
                    <span className="material-symbols-outlined">sensors</span>
                    <h3>Live Pulse</h3>
                </div>
                <span className="cmd-pulse-badge">Real-time</span>
            </div>
            <div className="cmd-pulse-list">
                {pulseEvents.map((evt, i) => (
                    <div className="cmd-pulse-item" key={i}>
                        <div className={`cmd-pulse-icon ${evt.iconClass}`}>
                            <span className="material-symbols-outlined">{evt.icon}</span>
                        </div>
                        <div className="cmd-pulse-info">
                            <h4>{evt.title}</h4>
                            <p>{evt.detail}</p>
                            <time>{evt.time}</time>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CmdLivePulse;
