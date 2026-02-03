import React from 'react'
import TaskItem from './TaskItem'

export default function TaskList({ tasks, onToggle, onRemove, onExecute }) {
  if (!tasks || tasks.length === 0) return <p className="text-gray-500">No tasks yet.</p>

  return (
    <ul className="space-y-2">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onRemove={onRemove} onExecute={onExecute} />
      ))}
    </ul>
  )
}

