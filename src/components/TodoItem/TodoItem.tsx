import type { TodoItemProps } from '../../types/todo'

export function TodoItem({ todo, onToggle }: TodoItemProps) {
  return (
    <div
      onClick={() => onToggle(todo.id)}
      className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group"
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        onClick={(e) => e.stopPropagation()}
        className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
      />
      <span
        className={`flex-1 transition-all duration-200 ${
          todo.completed
            ? 'line-through text-gray-400'
            : 'text-gray-800 group-hover:text-gray-900'
        }`}
      >
        {todo.text}
      </span>
    </div>
  )
}
