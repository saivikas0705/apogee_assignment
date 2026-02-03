import { useEffect, useState } from 'react'
import * as taskService from '../services/taskService'

export default function useTasks() {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    let mounted = true
    taskService.getAll().then((data) => { if (mounted) setTasks(data) })
    return () => { mounted = false }
  }, [])

  const addTask = async (task) => {
    const updated = await taskService.create(task)
    setTasks(updated)
  }

  const toggleTask = async (id) => {
    const t = tasks.find(x => x.id === id)
    if (!t) return
    const updated = await taskService.update(id, { done: !t.done })
    setTasks(updated)
  }

  const removeTask = async (id) => {
    const updated = await taskService.remove(id)
    setTasks(updated)
  }

  const executeTask = async (id) => {
    const updated = await taskService.execute(id)
    setTasks(updated)
  }

  return { tasks, addTask, toggleTask, removeTask, executeTask }
}

