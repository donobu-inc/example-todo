import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { TodoList } from './TodoList'

describe('TodoList', () => {
  const mockOnToggle = vi.fn()
  const mockTodos = [
    { id: '1', text: 'First task', completed: false },
    { id: '2', text: 'Second task', completed: true },
  ]

  beforeEach(() => {
    mockOnToggle.mockClear()
  })

  it('renders all todos', () => {
    render(<TodoList todos={mockTodos} onToggle={mockOnToggle} />)
    expect(screen.getByText('First task')).toBeInTheDocument()
    expect(screen.getByText('Second task')).toBeInTheDocument()
  })

  it('renders empty state message when no todos', () => {
    render(<TodoList todos={[]} onToggle={mockOnToggle} />)
    expect(screen.getByText('No tasks yet. Add one above!')).toBeInTheDocument()
  })

  it('renders the correct number of TodoItems', () => {
    render(<TodoList todos={mockTodos} onToggle={mockOnToggle} />)
    expect(screen.getAllByRole('checkbox')).toHaveLength(2)
  })
})
