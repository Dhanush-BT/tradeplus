import './Team.css';

const members = [
    { name: 'Hina Nastion', role: 'CEO & Founder', color: '#e8b4b8' },
    { name: 'David Chen', role: 'CTO', color: '#b4c9e8' },
    { name: 'Sarah Okonkwo', role: 'Head of Product', color: '#c9e8b4' },
    { name: 'Marcus Wei', role: 'Lead Engineer', color: '#e8d4b4' },
    { name: 'Dr. A. Patel', role: 'Data Science Lead', color: '#b4e8d4' },
];

const Team = () => {
    return (
        <section className="team section" id="team">
            <div className="container">
                <h2 className="section-title">Built by Experts</h2>
                <p className="section-subtitle">
                    Our leadership team brings decades of combined experience in trade, technology, and policy.
                </p>
                <div className="team-grid">
                    {members.map((m, i) => (
                        <div className="team-member" key={i}>
                            <div
                                className="member-avatar"
                                style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}dd)` }}
                            >
                                <span className="avatar-initials">
                                    {m.name.split(' ').map(n => n[0]).join('')}
                                </span>
                            </div>
                            <h4 className="member-name">{m.name}</h4>
                            <p className="member-role">{m.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
