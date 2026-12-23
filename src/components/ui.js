import styled from 'styled-components'

export const Row = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  margin: 8px 0;
`

export const Card = styled.article`
  display: flex;
  gap: 16px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  padding: 12px;
  margin: 12px 0;
`

export const Cover = styled.img`
  width: 80px;
  align-self: flex-start;
`

export const Button = styled.button`
  background: ${({ $primary, theme }) => ($primary ? theme.accent : 'transparent')};
  color: ${({ $primary, theme }) => ($primary ? '#ffffff' : theme.text)};
  border: 1px solid ${({ $primary, theme }) => ($primary ? theme.accent : theme.border)};
  border-radius: 6px;
  padding: 4px 10px;
  cursor: pointer;
`

export const Input = styled.input`
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 6px;
  padding: 4px 8px;
`

export const Muted = styled.p`
  color: ${({ theme }) => theme.muted};
  margin: 4px 0;
`
