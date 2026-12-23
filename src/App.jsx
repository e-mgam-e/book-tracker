import { useState } from 'react'
import styled, { createGlobalStyle, ThemeProvider } from 'styled-components'
import { themes } from './theme.js'
import { load, save } from './services/storage.js'
import { Header } from './components/Header.jsx'
import { BookSearch } from './components/BookSearch.jsx'
import { Stats } from './components/Stats.jsx'
import { StatusFilter } from './components/StatusFilter.jsx'
import { BookList } from './components/BookList.jsx'

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    font-family: sans-serif;
  }
`

const Page = styled.main`
  max-width: 680px;
  margin: 0 auto;
  padding: 16px;
`

export default function App() {
  const [themeName, setThemeName] = useState(() => load('theme', 'light'))
  const [filter, setFilter] = useState('all')

  const toggleTheme = () => {
    const next = themeName === 'light' ? 'dark' : 'light'
    setThemeName(next)
    save('theme', next)
  }

  return (
    <ThemeProvider theme={themes[themeName]}>
      <GlobalStyle />
      <Page>
        <Header themeName={themeName} onToggleTheme={toggleTheme} />
        <BookSearch />
        <Stats />
        <StatusFilter value={filter} onChange={setFilter} />
        <BookList filter={filter} />
      </Page>
    </ThemeProvider>
  )
}
