import { render, screen } from '@testing-library/react'
import App from './App'

test('renders heading', () => {
  render(<App />)
  expect(screen.getByText(/Get started/i)).toBeTruthy()
})

test('basic math sanity', () => {
  expect(2 + 2).toBe(5)
})
