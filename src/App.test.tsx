import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  it('renders the title', () => {
    render(<App />)
    expect(screen.getByText('Todo List')).toBeInTheDocument()
  })

  it('renders initial demo tasks', () => {
    render(<App />)
    expect(screen.getByText('Welcome to your todo list!')).toBeInTheDocument()
    expect(screen.getByText('Add your first task using the input above')).toBeInTheDocument()
    expect(screen.getByText('Click a task to mark it complete')).toBeInTheDocument()
  })

  it('shows correct task count', () => {
    render(<App />)
    expect(screen.getByText('1 of 3 tasks completed')).toBeInTheDocument()
  })

  it('can add a new task', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByPlaceholderText('Add a new task...'), 'New test task')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByText('New test task')).toBeInTheDocument()
    expect(screen.getByText('1 of 4 tasks completed')).toBeInTheDocument()
  })

  it('can toggle a task', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Initially 1 of 3 completed
    expect(screen.getByText('1 of 3 tasks completed')).toBeInTheDocument()

    // Toggle second task to complete
    await user.click(screen.getByText('Add your first task using the input above'))

    // Now 2 of 3 completed
    expect(screen.getByText('2 of 3 tasks completed')).toBeInTheDocument()
  })
})
