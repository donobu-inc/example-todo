import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TodoInput } from './TodoInput'

describe('TodoInput', () => {
  const mockOnAddTodo = vi.fn()

  beforeEach(() => {
    mockOnAddTodo.mockClear()
  })

  it('renders input and button', () => {
    render(<TodoInput onAddTodo={mockOnAddTodo} />)
    expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument()
  })

  it('calls onAddTodo with input value on submit', async () => {
    const user = userEvent.setup()
    render(<TodoInput onAddTodo={mockOnAddTodo} />)

    await user.type(screen.getByPlaceholderText('Add a new task...'), 'New task')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(mockOnAddTodo).toHaveBeenCalledWith('New task')
  })

  it('clears input after submission', async () => {
    const user = userEvent.setup()
    render(<TodoInput onAddTodo={mockOnAddTodo} />)

    const input = screen.getByPlaceholderText('Add a new task...')
    await user.type(input, 'New task')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(input).toHaveValue('')
  })

  it('does not submit empty text', async () => {
    const user = userEvent.setup()
    render(<TodoInput onAddTodo={mockOnAddTodo} />)

    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(mockOnAddTodo).not.toHaveBeenCalled()
  })

  it('does not submit whitespace-only text', async () => {
    const user = userEvent.setup()
    render(<TodoInput onAddTodo={mockOnAddTodo} />)

    await user.type(screen.getByPlaceholderText('Add a new task...'), '   ')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(mockOnAddTodo).not.toHaveBeenCalled()
  })

  it('trims whitespace from input', async () => {
    const user = userEvent.setup()
    render(<TodoInput onAddTodo={mockOnAddTodo} />)

    await user.type(screen.getByPlaceholderText('Add a new task...'), '  New task  ')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(mockOnAddTodo).toHaveBeenCalledWith('New task')
  })
})
