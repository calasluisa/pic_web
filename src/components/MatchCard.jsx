import TeamLogo from './TeamLogo.jsx'

export default function MatchCard({ match, teamById, onPick, onDetails }) {
  const home = teamById.get(match.home)
  const away = teamById.get(match.away)
  const dt = new Date(match.kickoff)
  const time = dt.toLocaleString(undefined, {
    weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
  })

  return (
    <div className="match-card">
      <div className="teams">
        <div className="team">
          <TeamLogo name={home.name} color={home.color} />
          <span className="name">{home.name}</span>
        </div>
        <span className="vs">vs</span>
        <div className="team">
          <TeamLogo name={away.name} color={away.color} />
          <span className="name">{away.name}</span>
        </div>
      </div>
      <div className="meta">
        <span className="time">{time}</span>
        <span className="venue">{match.venue}</span>
      </div>
      <div className="odds">
        <span>Local: {match.odds.home.toFixed(2)}</span>
        <span>Empate: {match.odds.draw.toFixed(2)}</span>
        <span>Visita: {match.odds.away.toFixed(2)}</span>
      </div>
      {onPick && (
        <div className="actions">
          <button onClick={() => onPick(match.id, 'home')}>Gana {home.name}</button>
          <button onClick={() => onPick(match.id, 'draw')}>Empate</button>
          <button onClick={() => onPick(match.id, 'away')}>Gana {away.name}</button>
          {onDetails && <button onClick={() => onDetails(match.id)}>Detalles</button>}
        </div>
      )}
    </div>
  )
}
