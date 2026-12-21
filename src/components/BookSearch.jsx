import { useState } from 'react'
import { useBookSearch } from '../hooks/useBookSearch.js'
import { useUpdateBooks } from '../hooks/useBooks.js'
import { Row } from './ui.js'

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
    const newBook = { ...book, status: 'planned', page: 0, quotes: [] }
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
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Название книги" />
          <button>Найти</button>
        </Row>
      </form>
      {isFetching && <p>Ищем...</p>}
      {isError && <p>Не удалось выполнить поиск</p>}
      {results?.length === 0 && <p>Ничего не найдено</p>}
      {results?.map((book) => (
        <Row key={book.id}>
          <span>{book.title} — {book.author}</span>
          <button onClick={() => addBook(book)}>Добавить</button>
        </Row>
      ))}
    </section>
  )
}
