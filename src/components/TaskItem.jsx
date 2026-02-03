import React from 'react'

export default function TaskItem({ task, onToggle, onRemove, onExecute }) {
  return (
    <li className="flex items-center justify-between p-3 bg-white rounded shadow-sm">
      <div className="flex items-center gap-3">
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <div>
          <div className={task.done ? 'line-through text-gray-400' : ''}>{task.title}</div>
          <div className="text-xs text-gray-500">{task.type}</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="text-green-600" onClick={() => onExecute && onExecute(task.id)}>Execute</button>
        <button className="text-red-500" onClick={() => onRemove(task.id)}>Remove</button>
      </div>
    </li>
  )
}

