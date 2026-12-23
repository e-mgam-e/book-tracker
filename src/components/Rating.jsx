import styled from 'styled-components'

const Star = styled.span`
  cursor: pointer;
  font-size: 20px;
  color: ${({ $active, theme }) => ($active ? '#e0a800' : theme.border)};
`

export const Rating = ({ value, onChange }) => (
  <div>
    {[1, 2, 3, 4, 5].map((star) => (
      <Star key={star} $active={star <= value} onClick={() => onChange(star === value ? 0 : star)}>★</Star>
    ))}
  </div>
)
