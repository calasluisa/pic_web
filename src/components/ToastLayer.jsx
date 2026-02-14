import { useEffect, useState } from 'react'
import { subscribeToasts } from '../ui/toast.js'

export default function ToastLayer() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    return subscribeToasts(t => {
      setToasts(prev => [t, ...prev])
      setTimeout(() => {
        setToasts(prev => prev.filter(x => x.id !== t.id))
      }, 3000)
    })
  }, [])

  return (
    <div className="toast-layer" aria-live="polite" aria-atomic="true">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast--${t.type}`}>{t.message}</div>
      ))}
    </div>
  )
}
