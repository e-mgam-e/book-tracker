import styled from 'styled-components'
import { QuoteForm } from './QuoteForm.jsx'
import { Button, Muted } from './ui.js'

const Quote = styled.blockquote`
  margin: 8px 0;
  padding-left: 12px;
  border-left: 3px solid ${({ theme }) => theme.accent};
`

export const QuoteBlock = ({ quotes, onChange }) => {
  const addQuote = (quote) =>
    onChange([...quotes, { id: crypto.randomUUID(), favorite: false, ...quote }])

  const removeQuote = (id) => onChange(quotes.filter((quote) => quote.id !== id))

  const toggleFavorite = (id) =>
    onChange(quotes.map((quote) => (quote.id === id ? { ...quote, favorite: !quote.favorite } : quote)))

  return (
    <section>
      <h4>Цитаты</h4>
      {quotes.length === 0 && <Muted>Цитат пока нет</Muted>}
      {quotes.map((quote) => (
        <Quote key={quote.id}>
          <p>«{quote.text}»</p>
          {quote.note && <Muted>Заметка: {quote.note}</Muted>}
          <Button onClick={() => toggleFavorite(quote.id)}>{quote.favorite ? '★' : '☆'}</Button>{' '}
          <Button onClick={() => removeQuote(quote.id)}>×</Button>
        </Quote>
      ))}
      <QuoteForm onAdd={addQuote} />
    </section>
  )
}
