import * as tasksRepository from '../repositories/tasks.js'

const parseId = (value) => (/^\d+$/.test(value) ? Number(value) : null)

export const getAll = async (req, res) => {
  res.json(await tasksRepository.findAll())
}

export const getById = async (req, res) => {
  const id = parseId(req.params.id)
  const task = id === null ? null : await tasksRepository.findById(id)

  if (!task) return res.status(404).json({ error: 'Not found' })
  res.json(task)
}

export const create = async (req, res) => {
  const title = typeof req.body.title === 'string' ? req.body.title.trim() : ''

  if (title.length === 0 || title.length > 200) {
    return res.status(400).json({ error: 'Invalid title' })
  }

  res.status(201).json(await tasksRepository.create(title))
}

export const toggleDone = async (req, res) => {
  const id = parseId(req.params.id)

  if (id === null) return res.status(404).json({ error: 'Not found' })
  if (typeof req.body.isDone !== 'boolean') {
    return res.status(400).json({ error: 'isDone must be boolean' })
  }

  const task = await tasksRepository.updateDone(id, req.body.isDone)

  if (!task) return res.status(404).json({ error: 'Not found' })
  res.json(task)
}

export const remove = async (req, res) => {
  const id = parseId(req.params.id)
  const isRemoved = id !== null && (await tasksRepository.remove(id))

  if (!isRemoved) return res.status(404).json({ error: 'Not found' })
  res.json({})
}