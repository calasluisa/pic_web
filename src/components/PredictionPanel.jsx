import { useMemo, useState } from 'react'
import { fixtures, teams } from '../data/fixtures.js'
import { addPrediction } from '../store.js'
import { showToast } from '../ui/toast.js'

export default function PredictionPanel() {
  const teamById = useMemo(() => new Map(teams.map(t => [t.id, t])), [])
  const [matchId, setMatchId] = useState(fixtures[0]?.id ?? '')
  const [side, setSide] = useState('home')
  const [confidence, setConfidence] = useState(60)
  const match = fixtures.find(f => f.id === matchId) || fixtures[0]

  const submit = e => {
    e.preventDefault()
    addPrediction({ matchId, side, confidence, ts: Date.now() })
    showToast('Pronóstico guardado', 'success')
  }

  return (
    <section id="predictions" className="section">
      <h2>Crear Pronóstico</h2>
      <form className="predict-form" onSubmit={submit}>
        <label>
          Partido
          <select value={matchId} onChange={e => setMatchId(e.target.value)}>
            {fixtures.map(f => {
              const home = teamById.get(f.home).name
              const away = teamById.get(f.away).name
              return <option key={f.id} value={f.id}>{home} vs {away}</option>
            })}
          </select>
        </label>
        <label className="radio-group">
          Resultado
          <div>
            <label><input type="radio" name="side" value="home" checked={side==='home'} onChange={e=>setSide(e.target.value)} /> Local</label>
            <label><input type="radio" name="side" value="draw" checked={side==='draw'} onChange={e=>setSide(e.target.value)} /> Empate</label>
            <label><input type="radio" name="side" value="away" checked={side==='away'} onChange={e=>setSide(e.target.value)} /> Visita</label>
          </div>
        </label>
        <label>
          Confianza: {confidence}%
          <input type="range" min="0" max="100" value={confidence} onChange={e=>setConfidence(Number(e.target.value))} />
        </label>
        <button type="submit">Enviar pronóstico</button>
      </form>
      <div className="preview">
        <strong>Vista previa:</strong> {labelFor(match, teamById, side)} — Confianza {confidence}%
        
      </div>
    </section>
  )
}

function labelFor(m, teamById, side) {
  if (!m) return 'Sin partido'
  const home = teamById.get(m.home).name
  const away = teamById.get(m.away).name
  if (side === 'home') return `Gana ${home}`
  if (side === 'away') return `Gana ${away}`
  return 'Empate'
}
