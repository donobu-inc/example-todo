import type { HeaderProps } from '../../types/todo'

export function Header({ totalTasks, completedTasks }: HeaderProps) {
  return (
    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Todo List</h1>
      <p className="text-gray-500">
        {completedTasks} of {totalTasks} tasks completed
      </p>
    </div>
  )
}
