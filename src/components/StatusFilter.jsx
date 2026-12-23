import { STATUSES } from '../constants.js'
import { Button, Row } from './ui.js'

export const StatusFilter = ({ value, onChange }) => (
  <Row>
    <Button $primary={value === 'all'} onClick={() => onChange('all')}>Все</Button>
    {Object.entries(STATUSES).map(([key, label]) => (
      <Button key={key} $primary={value === key} onClick={() => onChange(key)}>{label}</Button>
    ))}
  </Row>
)
