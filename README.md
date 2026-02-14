# Pronósticos Deportivos — Web Components + React

Esta app transforma el proyecto Vite/React en una página de pronósticos deportivos usando Web Components que envuelven componentes React. Los elementos personalizados se declaran en `src/main.jsx` y se usan directamente en `index.html`.

## Ejecutar

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite y verás la página con encabezado, lista de partidos, formulario de pronósticos, ranking y tabla de cuotas.

## Elementos personalizados

- `sports-header`: Encabezado y navegación.
- `match-list`: Tarjetas de partidos con selección rápida.
- `prediction-panel`: Formulario para crear pronósticos y nivel de confianza.
- `leaderboard-section`: Ranking estático de pronosticadores.
- `odds-table`: Tabla de cuotas para los partidos.

## Componentes y datos

- Componentes en `src/components/*`.
- Datos de equipos y partidos en `src/data/fixtures.js`.
- Estilos en `src/index.css`.

## Notas

- Las imágenes de equipos son generadas como SVG con iniciales y colores para evitar uso de logos protegidos.
- No hay backend; el estado del formulario es local al componente.
