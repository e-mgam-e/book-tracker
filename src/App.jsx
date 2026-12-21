import styled from 'styled-components'
import { BookSearch } from './components/BookSearch.jsx'
import { BookList } from './components/BookList.jsx'

const Page = styled.main`
  max-width: 640px;
  margin: 0 auto;
  padding: 16px;
  font-family: sans-serif;
`

export default function App() {
  return (
    <Page>
      <h1>Мои книги</h1>
      <BookSearch />
      <BookList />
    </Page>
  )
}
