import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'

// Components
import SportsHeader from './components/SportsHeader.jsx'
import MatchList from './components/MatchList.jsx'
import PredictionPanel from './components/PredictionPanel.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import OddsTable from './components/OddsTable.jsx'
import SportsHero from './components/SportsHero.jsx'
import BetSlip from './components/BetSlip.jsx'
import ToastLayer from './components/ToastLayer.jsx'

// Helper to register React components as Web Components
function registerReactElement(tagName, Component) {
	if (customElements.get(tagName)) return
	class ReactCustomElement extends HTMLElement {
		constructor() {
			super()
			this._root = null
		}
		connectedCallback() {
			// Mount React component directly (light DOM) so global CSS applies
			this._root = createRoot(this)
			this._root.render(<Component />)
		}
		disconnectedCallback() {
			if (this._root) {
				this._root.unmount()
				this._root = null
			}
		}
	}
	customElements.define(tagName, ReactCustomElement)
}

// Register custom elements
registerReactElement('sports-header', SportsHeader)
registerReactElement('sports-hero', SportsHero)
registerReactElement('match-list', MatchList)
registerReactElement('prediction-panel', PredictionPanel)
registerReactElement('leaderboard-section', Leaderboard)
registerReactElement('odds-table', OddsTable)
registerReactElement('bet-slip', BetSlip)
registerReactElement('toast-layer', ToastLayer)

// Optional: mount React root if needed (not used here)