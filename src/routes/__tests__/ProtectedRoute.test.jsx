import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from '../ProtectedRoute'
import { useAppStore } from '../../store/useAppStore'

const renderApp = () =>
  render(
    <MemoryRouter initialEntries={['/secret']}>
      <Routes>
        <Route path='/login' element={<p>Login page</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path='/secret' element={<p>Secret page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  )

test('redirects guests to the login page', () => {
  useAppStore.setState({ user: null })
  renderApp()
  expect(screen.getByText('Login page')).toBeInTheDocument()
})

test('lets a logged in user through', () => {
  useAppStore.setState({ user: { id: 1, name: 'Demo' } })
  renderApp()
  expect(screen.getByText('Secret page')).toBeInTheDocument()
})
