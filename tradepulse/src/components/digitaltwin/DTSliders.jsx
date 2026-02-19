import { useState } from 'react';

const defaultSliders = [
    { label: 'Supply Volume', value: 125, unit: '%', valueClass: 'dt-slider-value--teal' },
    { label: 'Tariff Change', value: 50, displayValue: '+2.5%', valueClass: 'dt-slider-value--teal' },
    { label: 'Logistics Friction', value: 20, displayValue: 'Low', valueClass: 'dt-slider-value--green' },
    { label: 'Diaspora Demand', value: 85, displayValue: 'Spike', valueClass: 'dt-slider-value--red' },
];

const DTSliders = () => {
    const [sliders, setSliders] = useState(defaultSliders);

    const handleChange = (index, newVal) => {
        setSliders((prev) =>
            prev.map((s, i) => (i === index ? { ...s, value: Number(newVal) } : s))
        );
    };

    return (
        <div className="dt-sliders">
            {sliders.map((slider, i) => (
                <div className="dt-slider-group" key={i}>
                    <div className="dt-slider-header">
                        <span className="dt-slider-label">{slider.label}</span>
                        <span className={`dt-slider-value ${slider.valueClass}`}>
                            {slider.displayValue || `${slider.value}${slider.unit || ''}`}
                        </span>
                    </div>
                    <input
                        type="range"
                        className="dt-slider-track"
                        min="0"
                        max="200"
                        value={slider.value}
                        onChange={(e) => handleChange(i, e.target.value)}
                    />
                </div>
            ))}
            <button className="dt-export-btn">
                <span className="material-symbols-outlined">download</span>
                Export Simulation Report
            </button>
        </div>
    );
};

export default DTSliders;
