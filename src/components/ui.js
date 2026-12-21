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
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 12px;
  margin: 12px 0;
`

export const Cover = styled.img`
  width: 80px;
  align-self: flex-start;
`
