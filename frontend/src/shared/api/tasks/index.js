const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/tasks'

const headers = {
  'Content-Type': 'application/json',
}

const tasksApi = {
  getAll: () => fetch(BASE_URL).then((response) => response.json()),

  getById: (id) =>
  fetch(`${BASE_URL}/${id}`).then((response) => {
    if (!response.ok) {
      throw new Error('Task not found')
    }

    return response.json()
  }),
  add: (task) =>
    fetch(BASE_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(task),
    }).then((response) => response.json()),

  delete: (id) => fetch(`${BASE_URL}/${id}`, { method: 'DELETE' }),

  deleteAll: (tasks) =>
    Promise.all(tasks.map(({ id }) => tasksApi.delete(id))),

  toggleTaskComplete: (id, isDone) =>
    fetch(`${BASE_URL}/${id}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ isDone }),
    }),
}

export default tasksApi