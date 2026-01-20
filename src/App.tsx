import { useState } from 'react'
import { Header, TodoInput, TodoList } from './components'
import { initialTodos } from './data/initialTodos'
import type { Todo } from './types/todo'

function App() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos)

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    }
    setTodos((prev) => [...prev, newTodo])
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const completedTasks = todos.filter((todo) => todo.completed).length

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto space-y-6">
        <Header totalTasks={todos.length} completedTasks={completedTasks} />
        <TodoInput onAddTodo={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} />
      </div>
    </div>
  )
}

export default App
