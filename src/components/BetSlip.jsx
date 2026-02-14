import { useEffect, useMemo, useState } from 'react'
import { fixtures, teams } from '../data/fixtures.js'
import { subscribe, removePick, clearPicks } from '../store.js'
import { showToast } from '../ui/toast.js'

export default function BetSlip() {
  const teamById = useMemo(() => new Map(teams.map(t => [t.id, t])), [])
  const [picks, setPicks] = useState({})

  useEffect(() => {
    return subscribe(s => setPicks(s.picks))
  }, [])

  const entries = Object.entries(picks)

  const confirm = () => {
    if (entries.length === 0) {
      showToast('No hay selecciones para confirmar', 'warn')
      return
    }
    clearPicks()
    showToast('Apuesta confirmada. ¡Suerte!', 'success')
  }

  return (
    <section id="betslip" className="section">
      <h2>Boleto</h2>
      {entries.length === 0 ? (
        <p className="muted">Tu boleto está vacío. Agrega selecciones desde los partidos.</p>
      ) : (
        <ul className="slip-list">
          {entries.map(([id, side]) => {
            const m = fixtures.find(f => f.id === id)
            const home = teamById.get(m.home).name
            const away = teamById.get(m.away).name
            const label = side === 'home' ? `Gana ${home}` : side === 'away' ? `Gana ${away}` : 'Empate'
            return (
              <li key={id}>
                <div>
                  <strong>{home} vs {away}</strong>
                  <div className="muted">{label}</div>
                </div>
                <button onClick={() => removePick(id)}>Quitar</button>
              </li>
            )
          })}
        </ul>
      )}
      <div className="slip-actions">
        <button onClick={confirm}>Confirmar apuesta</button>
        <button onClick={() => clearPicks()} style={{opacity:.85}}>Limpiar boleto</button>
      </div>
    </section>
  )
}
