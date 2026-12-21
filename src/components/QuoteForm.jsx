import { useState } from 'react'
import { Row } from './ui.js'

export const QuoteForm = ({ onAdd }) => {
  const [text, setText] = useState('')
  const [note, setNote] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    if (!text.trim()) return
    onAdd({ text: text.trim(), note: note.trim() })
    setText('')
    setNote('')
  }

  return (
    <form onSubmit={onSubmit}>
      <Row>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Цитата" />
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Заметка" />
        <button>Добавить цитату</button>
      </Row>
    </form>
  )
}
