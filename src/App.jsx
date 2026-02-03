import React from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import useTasks from './hooks/useTasks'

export default function App() {
  const { tasks, addTask, toggleTask, removeTask, executeTask } = useTasks()

  const handleExecute = (id) => {
    const t = tasks.find(x => x.id === id)
    if (!t) return
    executeTask(id)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">ActionFlow</h1>
        <TaskForm onAdd={addTask} />
        <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} onExecute={handleExecute} />
      </div>
    </div>
  )
}

