import { useState } from 'react'
import { Button, Input, Row } from './ui.js'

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
        <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Цитата" />
        <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Заметка" />
        <Button $primary>Добавить цитату</Button>
      </Row>
    </form>
  )
}
