const sampleLeaders = [
  { user: 'Ana', points: 128 },
  { user: 'Luis', points: 115 },
  { user: 'María', points: 101 },
  { user: 'José', points: 96 }
]

export default function Leaderboard() {
  return (
    <section id="leaderboard" className="section">
      <h2>Ranking de Pronosticadores</h2>
      <ol className="leaderboard">
        {sampleLeaders.map(l => (
          <li key={l.user}>
            <span className="user">{l.user}</span>
            <span className="points">{l.points} pts</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
