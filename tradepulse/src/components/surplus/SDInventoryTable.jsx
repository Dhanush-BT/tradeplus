const inventory = [
    {
        name: 'Basmati Rice (Prem)',
        icon: '🌾',
        iconBg: '#fef3c7',
        sme: 'AgroPunjab Coop',
        invLabel: '850 Tons',
        invWidth: '70%',
        invColor: '#3b82f6',
        surplus: '+24%',
        secv: { label: 'High (92)', dot: 'high', text: 'high' },
        action: { label: 'Route to UAE', style: 'green' },
    },
    {
        name: 'Alphonso Mangoes',
        icon: '🥭',
        iconBg: '#ffe4e6',
        sme: 'Ratnagiri Exports',
        invLabel: '120 Tons',
        invWidth: '90%',
        invColor: '#ef4444',
        surplus: '+45%',
        secv: { label: 'Med (65)', dot: 'med', text: 'med' },
        action: { label: 'Verify for US', style: 'green' },
    },
    {
        name: 'Cotton Textiles',
        icon: '🧵',
        iconBg: '#ede9fe',
        sme: 'Tirupur Mills',
        invLabel: '50k Units',
        invWidth: '45%',
        invColor: '#3b82f6',
        surplus: '+12%',
        secv: { label: 'High (88)', dot: 'high', text: 'high' },
        action: { label: 'Explore EU', style: 'outline' },
    },
    {
        name: 'Generic Pharma',
        icon: '💊',
        iconBg: '#dbeafe',
        sme: 'MedLife Solutions',
        invLabel: '2M Tablets',
        invWidth: '30%',
        invColor: '#6366f1',
        surplus: '+5%',
        secv: { label: 'High (95)', dot: 'high', text: 'high' },
        action: { label: 'Hold Stock', style: 'outline' },
    },
    {
        name: 'Spices (Chili)',
        icon: '🌶️',
        iconBg: '#fee2e2',
        sme: 'Guntur Trading',
        invLabel: '300 Tons',
        invWidth: '80%',
        invColor: '#ef4444',
        surplus: '+18%',
        secv: { label: 'Low (42)', dot: 'low', text: 'low' },
        action: { label: 'Route to Vietnam', style: 'red' },
    },
];

const SDInventoryTable = () => {
    return (
        <div className="sd-table-card">
            <div className="sd-table-header">
                <h2>Inventory Surplus Analysis</h2>
                <div className="sd-table-actions">
                    <button className="sd-btn-filter">
                        <span className="material-symbols-outlined">tune</span>
                        Filter
                    </button>
                    <button className="sd-btn-export">
                        <span className="material-symbols-outlined">download</span>
                        Export
                    </button>
                </div>
            </div>
            <table className="sd-table">
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>SME Source</th>
                        <th>Inventory Lvl</th>
                        <th>Pred. Surplus</th>
                        <th>SECV Readiness</th>
                        <th>Recommended Action</th>
                    </tr>
                </thead>
                <tbody>
                    {inventory.map((item, i) => (
                        <tr key={i}>
                            <td>
                                <div className="sd-product-name">
                                    <div
                                        className="sd-product-icon"
                                        style={{ background: item.iconBg }}
                                    >
                                        {item.icon}
                                    </div>
                                    {item.name}
                                </div>
                            </td>
                            <td className="sd-sme">{item.sme}</td>
                            <td>
                                <div className="sd-inv-bar-wrap">
                                    <div className="sd-inv-bar">
                                        <div
                                            className="sd-inv-bar-fill"
                                            style={{ width: item.invWidth, background: item.invColor }}
                                        />
                                    </div>
                                    <span className="sd-inv-label">{item.invLabel}</span>
                                </div>
                            </td>
                            <td className="sd-surplus">{item.surplus}</td>
                            <td>
                                <div className="sd-secv">
                                    <span className={`sd-secv-dot sd-secv-dot--${item.secv.dot}`} />
                                    <span className={`sd-secv-text sd-secv-text--${item.secv.text}`}>
                                        {item.secv.label}
                                    </span>
                                </div>
                            </td>
                            <td>
                                <button className={`sd-action-btn sd-action-btn--${item.action.style}`}>
                                    {item.action.label}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SDInventoryTable;
