import { useState } from 'react'
import { useBookSearch } from '../hooks/useBookSearch.js'
import { useUpdateBooks } from '../hooks/useBooks.js'
import { Button, Input, Muted, Row } from './ui.js'

export const BookSearch = () => {
  const [text, setText] = useState('')
  const [title, setTitle] = useState('')
  const { data: results, isFetching, isError } = useBookSearch(title)
  const { mutate: updateBooks } = useUpdateBooks()

  const onSubmit = (event) => {
    event.preventDefault()
    setTitle(text.trim())
  }

  const addBook = (book) => {
    const newBook = { ...book, status: 'planned', page: 0, rating: 0, review: '', quotes: [] }
    updateBooks((books) =>
      books.some((item) => item.id === book.id) ? books : [...books, newBook],
    )
    setText('')
    setTitle('')
  }

  return (
    <section>
      <form onSubmit={onSubmit}>
        <Row>
          <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Название книги" />
          <Button $primary>Найти</Button>
        </Row>
      </form>
      {isFetching && <Muted>Ищем...</Muted>}
      {isError && <Muted>Не удалось выполнить поиск</Muted>}
      {results?.length === 0 && <Muted>Ничего не найдено</Muted>}
      {results?.map((book) => (
        <Row key={book.id}>
          <span>{book.title} — {book.author}</span>
          <Button onClick={() => addBook(book)}>Добавить</Button>
        </Row>
      ))}
    </section>
  )
}
