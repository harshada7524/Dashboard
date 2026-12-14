import { render, screen } from '@testing-library/react'
import { DollarSign } from 'lucide-react'
import KpiCard from '../KpiCard'

test('shows the title and counts up to the final value', async () => {
  render(<KpiCard title='Revenue' prefix='$' value={1200} icon={DollarSign} change={5} />)
  expect(screen.getByText('Revenue')).toBeInTheDocument()
  expect(await screen.findByText('$1,200', {}, { timeout: 3000 })).toBeInTheDocument()
})
