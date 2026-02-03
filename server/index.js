const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
app.use(cors())
app.use(express.json())

const DATA = path.join(__dirname, 'tasks.json')

function readTasks() {
  try {
    const raw = fs.readFileSync(DATA, 'utf8')
    return JSON.parse(raw || '[]')
  } catch (e) {
    return []
  }
}

function writeTasks(tasks) {
  fs.writeFileSync(DATA, JSON.stringify(tasks, null, 2), 'utf8')
}

app.get('/tasks', (req, res) => {
  res.json(readTasks())
})

app.post('/tasks', (req, res) => {
  const tasks = readTasks()
  const task = req.body
  if (!task.id) task.id = Date.now()
  tasks.unshift(task)
  writeTasks(tasks)
  res.json(tasks)
})

app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id)
  const tasks = readTasks()
  const updated = tasks.map(t => t.id === id ? { ...t, ...req.body } : t)
  writeTasks(updated)
  res.json(updated)
})

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id)
  const tasks = readTasks().filter(t => t.id !== id)
  writeTasks(tasks)
  res.json(tasks)
})

app.post('/tasks/:id/execute', (req, res) => {
  const id = Number(req.params.id)
  const tasks = readTasks().map(t => {
    if (t.id !== id) return t
    return { ...t, done: true, executedAt: new Date().toISOString() }
  })
  writeTasks(tasks)
  res.json(tasks)
})

const port = process.env.PORT || 4000
app.listen(port, () => console.log(`ActionFlow API listening on http://localhost:${port}`))
