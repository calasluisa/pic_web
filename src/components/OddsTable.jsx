import { useMemo } from 'react'
import { fixtures, teams } from '../data/fixtures.js'

export default function OddsTable() {
  const teamById = useMemo(() => new Map(teams.map(t => [t.id, t])), [])
  return (
    <section id="odds" className="section">
      <h2>Cuotas</h2>
      <table className="odds-table">
        <thead>
          <tr>
            <th>Partido</th>
            <th>Local</th>
            <th>Empate</th>
            <th>Visita</th>
          </tr>
        </thead>
        <tbody>
          {fixtures.map(f => (
            <tr key={f.id}>
              <td>{teamById.get(f.home).name} vs {teamById.get(f.away).name}</td>
              <td>{f.odds.home.toFixed(2)}</td>
              <td>{f.odds.draw.toFixed(2)}</td>
              <td>{f.odds.away.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
