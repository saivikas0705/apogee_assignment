const API = 'http://localhost:4000'

export async function getAll() {
  try {
    const res = await fetch(API + '/tasks')
    if (!res.ok) throw new Error('network')
    return await res.json()
  } catch (e) {
    try {
      const raw = localStorage.getItem('actionflow_tasks')
      return raw ? JSON.parse(raw) : []
    } catch (e2) { return [] }
  }
}

export async function create(task) {
  const res = await fetch(API + '/tasks', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  })
  return res.ok ? res.json() : getAll()
}

export async function update(id, patch) {
  const res = await fetch(API + '/tasks/' + id, {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch)
  })
  return res.ok ? res.json() : getAll()
}

export async function remove(id) {
  const res = await fetch(API + '/tasks/' + id, { method: 'DELETE' })
  return res.ok ? res.json() : getAll()
}

export async function execute(id) {
  const res = await fetch(API + '/tasks/' + id + '/execute', { method: 'POST' })
  return res.ok ? res.json() : getAll()
}

export function saveLocal(tasks) {
  try { localStorage.setItem('actionflow_tasks', JSON.stringify(tasks)) } catch (e) {}
}

