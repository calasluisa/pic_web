const et = new EventTarget()
let id = 0

export function showToast(message, type = 'info') {
  const toast = { id: ++id, message, type }
  et.dispatchEvent(new CustomEvent('toast', { detail: toast }))
}

export function subscribeToasts(cb) {
  const handler = (e) => cb(e.detail)
  et.addEventListener('toast', handler)
  return () => et.removeEventListener('toast', handler)
}
