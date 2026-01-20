export interface Todo {
  id: string
  text: string
  completed: boolean
}

export interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
}

export interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
}

export interface TodoInputProps {
  onAddTodo: (text: string) => void
}

export interface HeaderProps {
  totalTasks: number
  completedTasks: number
}
