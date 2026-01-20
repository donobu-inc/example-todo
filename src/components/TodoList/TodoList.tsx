import { TodoItem } from '../TodoItem'
import type { TodoListProps } from '../../types/todo'

export function TodoList({ todos, onToggle }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>No tasks yet. Add one above!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} />
      ))}
    </div>
  )
}
