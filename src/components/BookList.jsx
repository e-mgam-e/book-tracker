import { useBooks } from '../hooks/useBooks.js'
import { BookCard } from './BookCard.jsx'

export const BookList = () => {
  const { data: books = [] } = useBooks()

  if (books.length === 0) {
    return <p>Список пуст. Найдите и добавьте книгу.</p>
  }

  return books.map((book) => <BookCard key={book.id} book={book} />)
}
