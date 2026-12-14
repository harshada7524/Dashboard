import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Inventory from '../Inventory'

jest.mock('../../api/hooks', () => ({
  useProducts: () => ({
    isLoading: false,
    isError: false,
    refetch: () => {},
    data: [
      { id: 1, name: 'Wireless Mouse', category: 'Accessories', price: 25, stock: 120 },
      { id: 2, name: 'Webcam HD', category: 'Video', price: 55, stock: 9 },
    ],
  }),
}))

test('shows stock badges', () => {
  render(<Inventory />)
  expect(screen.getByText('In stock')).toBeInTheDocument()
  expect(screen.getByText('Low stock')).toBeInTheDocument()
})

test('filters products by search text', async () => {
  render(<Inventory />)
  await userEvent.type(screen.getByPlaceholderText('Search products...'), 'webcam')
  await waitFor(() => expect(screen.queryByText('Wireless Mouse')).not.toBeInTheDocument())
  expect(screen.getByText('Webcam HD')).toBeInTheDocument()
})
