import { useEffect, useRef } from 'react'

// Escape и «Скасувати» закрывают диалог без подтверждения
export default function ConfirmDialog({ title, text, action, onConfirm, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    ref.current.showModal()
  }, [])

  const handleClose = () => {
    if (ref.current.returnValue === 'confirm') onConfirm()
    onClose()
  }

  return (
    <dialog ref={ref} aria-labelledby="confirm-title" aria-describedby="confirm-text" onClose={handleClose}>
      <h2 id="confirm-title">{title}</h2>
      <p id="confirm-text">{text}</p>
      <form method="dialog">
        <button className="secondary" value="cancel">Скасувати</button>
        <button className="danger" value="confirm">{action}</button>
      </form>
    </dialog>
  )
}
