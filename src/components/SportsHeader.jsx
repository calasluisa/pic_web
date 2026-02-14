export default function SportsHeader() {
  return (
    <header className="sports-header">
      <div className="brand">
        <span className="ball">⚽</span>
        <h1>Pronósticos Deportivos</h1>
      </div>
      <nav className="nav">
        <a href="#matches">Partidos</a>
        <a href="#predictions">Pronósticos</a>
        <a href="#leaderboard">Ranking</a>
        <a href="#odds">Cuotas</a>
      </nav>
    </header>
  )
}
