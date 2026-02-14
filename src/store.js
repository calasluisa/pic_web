const STORAGE_KEY = 'sports-store-v1'

const et = new EventTarget()
let state = {
  picks: {}, // { matchId: side }
  predictions: [] // { matchId, side, confidence, ts }
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) state = { ...state, ...JSON.parse(raw) }
  } catch {}
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

function emit() {
  et.dispatchEvent(new CustomEvent('state', { detail: state }))
}

export function subscribe(cb) {
  const handler = (e) => cb(e.detail)
  et.addEventListener('state', handler)
  // immediate sync
  cb(state)
  return () => et.removeEventListener('state', handler)
}

export function getState() { return state }

export function addPick(matchId, side) {
  state = { ...state, picks: { ...state.picks, [matchId]: side } }
  save(); emit()
}
export function removePick(matchId) {
  const { [matchId]: _, ...rest } = state.picks
  state = { ...state, picks: rest }
  save(); emit()
}
export function clearPicks() {
  state = { ...state, picks: {} }
  save(); emit()
}

export function addPrediction(pred) {
  state = { ...state, predictions: [pred, ...state.predictions] }
  save(); emit()
}

// initialize
load()
