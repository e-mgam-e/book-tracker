import { useBooks } from '../hooks/useBooks.js'
import { BookCard } from './BookCard.jsx'
import { Muted } from './ui.js'

export const BookList = ({ filter }) => {
  const { data: books = [], isLoading } = useBooks()

  if (isLoading) {
    return <Muted>Загрузка...</Muted>
  }

  const visible = filter === 'all' ? books : books.filter((book) => book.status === filter)

  if (visible.length === 0) {
    return <Muted>Здесь пока пусто. Найдите и добавьте книгу.</Muted>
  }

  return visible.map((book) => <BookCard key={book.id} book={book} />)
}
