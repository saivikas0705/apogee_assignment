import React, { useState } from 'react'

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('')
  const [type, setType] = useState('reminder')

  const submit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd({ id: Date.now(), title: text.trim(), done: false, type })
    setText('')
  }

  return (
    <form onSubmit={submit} className="flex gap-2 mb-4">
      <input
        className="flex-1 p-2 border rounded"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task"
      />
      <select className="p-2 border rounded" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="reminder">Reminder</option>
        <option value="email">Send Email</option>
        <option value="calendar">Calendar Invite</option>
        <option value="prioritise">Prioritise</option>
      </select>
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Add</button>
    </form>
  )
}

