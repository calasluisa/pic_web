import { useMemo, useState, useMemo as useM, useEffect } from 'react'
import { fixtures, teams } from '../data/fixtures.js'
import MatchCard from './MatchCard.jsx'
import { subscribe, addPick, clearPicks } from '../store.js'
import { showToast } from '../ui/toast.js'
import Modal from './Modal.jsx'
import MatchDetails from './MatchDetails.jsx'

export default function MatchList() {
  const teamById = useMemo(() => new Map(teams.map(t => [t.id, t])), [])
  const [picks, setPicks] = useState({})
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    return subscribe(s => setPicks(s.picks))
  }, [])

  const onPick = (matchId, side) => {
    addPick(matchId, side)
    showToast('Selección agregada al boleto', 'success')
  }

  const onDetails = (matchId) => {
    setSelected(matchId)
  }

  const filtered = useM(() => {
    const q = query.trim().toLowerCase()
    if (!q) return fixtures
    return fixtures.filter(f => {
      const home = teamById.get(f.home).name.toLowerCase()
      const away = teamById.get(f.away).name.toLowerCase()
      return home.includes(q) || away.includes(q)
    })
  }, [query, teamById])

  return (
    <section id="matches" className="section">
      <h2>Partidos Destacados</h2>
      <div style={{display:'flex',gap:'12px',alignItems:'center',marginBottom:'12px'}}>
        <input
          aria-label="Buscar equipo"
          type="text"
          placeholder="Buscar equipo…"
          value={query}
          onChange={e=>setQuery(e.target.value)}
          style={{padding:'10px 12px', borderRadius:'10px', border:'1px solid rgba(255,255,255,0.12)', width:'260px'}}
        />
        <span style={{opacity:.75}}>Mostrando {filtered.length} de {fixtures.length}</span>
      </div>
      <div className="match-grid">
        {filtered.map(m => (
          <MatchCard key={m.id} match={m} teamById={teamById} onPick={onPick} onDetails={onDetails} />
        ))}
      </div>
      <div className="picks-summary">
        <h3>Tus selecciones</h3>
        {Object.keys(picks).length === 0 ? (
          <p>No has seleccionado pronósticos aún.</p>
        ) : (
          <ul>
            {Object.entries(picks).map(([id, side]) => {
              const m = fixtures.find(f => f.id === id)
              const home = teamById.get(m.home).name
              const away = teamById.get(m.away).name
              const label = side === 'home' ? `Gana ${home}` : side === 'away' ? `Gana ${away}` : 'Empate'
              return <li key={id}>{home} vs {away}: {label}</li>
            })}
          </ul>
        )}
        <div style={{marginTop:'8px'}}>
          <button onClick={() => clearPicks()}>Limpiar selecciones</button>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Detalles del partido">
        {selected && <MatchDetails matchId={selected} />}
      </Modal>
    </section>
  )
}
