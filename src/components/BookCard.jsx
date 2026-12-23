import { STATUSES } from '../constants.js'
import { useUpdateBooks } from '../hooks/useBooks.js'
import { QuoteBlock } from './QuoteBlock.jsx'
import { Rating } from './Rating.jsx'
import { Button, Card, Cover, Input, Muted, Row } from './ui.js'

export const BookCard = ({ book }) => {
  const { mutate: updateBooks } = useUpdateBooks()

  const updateBook = (fields) =>
    updateBooks((books) =>
      books.map((item) => (item.id === book.id ? { ...item, ...fields } : item)),
    )

  const removeBook = () => {
    if (confirm(`Удалить книгу «${book.title}»?`)) {
      updateBooks((books) => books.filter((item) => item.id !== book.id))
    }
  }

  const progress = book.totalPages ? Math.round((book.page / book.totalPages) * 100) : 0

  return (
    <Card>
      {book.cover && <Cover src={book.cover} alt={book.title} />}
      <div>
        <h3>{book.title}</h3>
        <Muted>{book.author}</Muted>
        <Row>
          <select value={book.status} onChange={(e) => updateBook({ status: e.target.value })}>
            {Object.entries(STATUSES).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
          <Button onClick={removeBook}>Удалить</Button>
        </Row>
        <Row>
          Страница
          <Input type="number" min="0" value={book.page} onChange={(e) => updateBook({ page: Number(e.target.value) })} />
          из
          <Input type="number" min="0" value={book.totalPages} onChange={(e) => updateBook({ totalPages: Number(e.target.value) })} />
          <span>{progress}%</span>
        </Row>
        <progress value={book.page} max={book.totalPages || 1} />
        <Rating value={book.rating} onChange={(rating) => updateBook({ rating })} />
        <textarea
          defaultValue={book.review}
          placeholder="Заметка о книге"
          onBlur={(e) => updateBook({ review: e.target.value })}
        />
        <QuoteBlock quotes={book.quotes} onChange={(quotes) => updateBook({ quotes })} />
      </div>
    </Card>
  )
}
