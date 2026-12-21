import { QuoteForm } from './QuoteForm.jsx'

export const QuoteBlock = ({ quotes, onChange }) => {
  const addQuote = (quote) => onChange([...quotes, { id: crypto.randomUUID(), ...quote }])

  const removeQuote = (id) => onChange(quotes.filter((quote) => quote.id !== id))

  return (
    <section>
      <h4>Цитаты</h4>
      {quotes.map((quote) => (
        <blockquote key={quote.id}>
          <p>«{quote.text}»</p>
          {quote.note && <small>Заметка: {quote.note}</small>}
          <button onClick={() => removeQuote(quote.id)}>×</button>
        </blockquote>
      ))}
      <QuoteForm onAdd={addQuote} />
    </section>
  )
}
