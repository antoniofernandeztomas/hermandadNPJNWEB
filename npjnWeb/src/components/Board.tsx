import './Board.css';

const boardMembers = [
  { role: "Presidente", name: "D. Antonio Martínez" },
  { role: "Vicepresidente", name: "D. José López" },
  { role: "Secretario", name: "D. Francisco García" },
  { role: "Tesorero", name: "D. Manuel Ruiz" },
  { role: "Vocal de Cultos", name: "Dª. Carmen Sánchez" },
  { role: "Vocal de Caridad", name: "Dª. María Gómez" },
];

export default function Board() {
  return (
    <section id="junta" className="board-section">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Junta Directiva</h2>
          <div className="title-divider center-divider"></div>
          <p className="section-subtitle">Personas al servicio de la Hermandad</p>
        </div>

        <div className="board-grid">
          {boardMembers.map((member, index) => (
            <div key={index} className="board-card glass-panel">
              <div className="board-card-inner">
                <div className="board-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <h4 className="board-role">{member.role}</h4>
                <p className="board-name">{member.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
