import { useUpdateBooks } from '../hooks/useBooks.js'
import { QuoteBlock } from './QuoteBlock.jsx'
import { Card, Cover, Row } from './ui.js'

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

  return (
    <Card>
      {book.cover && <Cover src={book.cover} alt={book.title} />}
      <div>
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <Row>
          <select value={book.status} onChange={(e) => updateBook({ status: e.target.value })}>
            <option value="planned">В планах</option>
            <option value="reading">Читаю</option>
            <option value="done">Прочитано</option>
          </select>
          <button onClick={removeBook}>Удалить</button>
        </Row>
        <Row>
          Страница
          <input type="number" min="0" value={book.page} onChange={(e) => updateBook({ page: Number(e.target.value) })} />
          из
          <input type="number" min="0" value={book.totalPages} onChange={(e) => updateBook({ totalPages: Number(e.target.value) })} />
        </Row>
        <progress value={book.page} max={book.totalPages || 1} />
        <QuoteBlock quotes={book.quotes} onChange={(quotes) => updateBook({ quotes })} />
      </div>
    </Card>
  )
}
