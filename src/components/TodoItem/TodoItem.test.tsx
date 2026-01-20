import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TodoItem } from './TodoItem'

describe('TodoItem', () => {
  const mockTodo = { id: '1', text: 'Test task', completed: false }
  const mockOnToggle = vi.fn()

  beforeEach(() => {
    mockOnToggle.mockClear()
  })

  it('renders the task text', () => {
    render(<TodoItem todo={mockTodo} onToggle={mockOnToggle} />)
    expect(screen.getByText('Test task')).toBeInTheDocument()
  })

  it('renders checkbox unchecked for incomplete todo', () => {
    render(<TodoItem todo={mockTodo} onToggle={mockOnToggle} />)
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('renders checkbox checked for completed todo', () => {
    render(<TodoItem todo={{ ...mockTodo, completed: true }} onToggle={mockOnToggle} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('calls onToggle when clicked', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={mockTodo} onToggle={mockOnToggle} />)

    await user.click(screen.getByText('Test task'))

    expect(mockOnToggle).toHaveBeenCalledWith('1')
  })

  it('calls onToggle when checkbox is clicked', async () => {
    const user = userEvent.setup()
    render(<TodoItem todo={mockTodo} onToggle={mockOnToggle} />)

    await user.click(screen.getByRole('checkbox'))

    expect(mockOnToggle).toHaveBeenCalledWith('1')
  })

  it('shows strikethrough text when completed', () => {
    render(<TodoItem todo={{ ...mockTodo, completed: true }} onToggle={mockOnToggle} />)
    expect(screen.getByText('Test task')).toHaveClass('line-through')
  })
})
