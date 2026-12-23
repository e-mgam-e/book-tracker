import styled from 'styled-components'
import { useBooks } from '../hooks/useBooks.js'

const Box = styled.div`
  display: flex;
  gap: 24px;
  margin: 16px 0;
  color: ${({ theme }) => theme.muted};
`

export const Stats = () => {
  const { data: books = [] } = useBooks()
  const done = books.filter((book) => book.status === 'done').length
  const quotes = books.reduce((sum, book) => sum + book.quotes.length, 0)

  return (
    <Box>
      <span>Книг: {books.length}</span>
      <span>Прочитано: {done}</span>
      <span>Цитат: {quotes}</span>
    </Box>
  )
}
