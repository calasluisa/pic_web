import TeamLogo from './TeamLogo.jsx'
import StadiumMap from './StadiumMap.jsx'
import { teams, fixtures } from '../data/fixtures.js'

export default function MatchDetails({ matchId }) {
  const match = fixtures.find(f => f.id === matchId)
  const teamById = new Map(teams.map(t => [t.id, t]))
  if (!match) {
    return (
      <div className="details">
        <p className="muted">No se encontró el partido seleccionado.</p>
      </div>
    )
  }
  const home = teamById.get(match.home)
  const away = teamById.get(match.away)
  const dt = new Date(match.kickoff)
  const time = dt.toLocaleString(undefined, {
    weekday: 'long', day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit'
  })
  // Small external stadium banner, minimal and non-invasive
  const stadiumImgUrl = (name) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')
    return `https://placehold.co/300x100?text=${encodeURIComponent(slug)}`
  }
  

  return (
    <div className="details">
      <img src={stadiumImgUrl(match.stadium.name)} alt={match.stadium.name} style={{width:'100%',height:'100px',objectFit:'cover',borderRadius:'12px',border:'1px solid rgba(255,255,255,0.12)',marginBottom:'12px'}} />
      <div className="details__teams">
        <div className="team">
          <TeamLogo name={home.name} color={home.color} size={56} />
          <div>
            <div className="name">{home.name}</div>
            <div className="muted">Local</div>
          </div>
        </div>
        <span className="vs">vs</span>
        <div className="team">
          <TeamLogo name={away.name} color={away.color} size={56} />
          <div>
            <div className="name">{away.name}</div>
            <div className="muted">Visita</div>
          </div>
        </div>
      </div>
      <div className="details__meta">
        <div><strong>Fecha:</strong> {time}</div>
        <div><strong>Estadio:</strong> {match.stadium.name} — {match.stadium.city}</div>
      </div>
      <div className="details__odds">
        <div className="chip">Local: {match.odds.home.toFixed(2)}</div>
        <div className="chip">Empate: {match.odds.draw.toFixed(2)}</div>
        <div className="chip">Visita: {match.odds.away.toFixed(2)}</div>
      </div>
      <StadiumMap lat={match.stadium.lat} lng={match.stadium.lng} name={match.stadium.name} />
    </div>
  )
}
