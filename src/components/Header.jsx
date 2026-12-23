import styled from 'styled-components'
import { Button } from './ui.js'

const Bar = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Header = ({ themeName, onToggleTheme }) => (
  <Bar>
    <h1>Мои книги</h1>
    <Button onClick={onToggleTheme}>{themeName === 'light' ? 'Тёмная тема' : 'Светлая тема'}</Button>
  </Bar>
)
