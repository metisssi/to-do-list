import { pool } from '../db.js'

const toTask = ({ id, title, is_done }) => ({ id, title, isDone: is_done })

export const findAll = async () => {
  const { rows } = await pool.query(
    'SELECT id, title, is_done FROM tasks ORDER BY id'
  )
  return rows.map(toTask)
}

export const findById = async (id) => {
  const { rows } = await pool.query(
    'SELECT id, title, is_done FROM tasks WHERE id = $1',
    [id]
  )
  return rows[0] ? toTask(rows[0]) : null
}

export const create = async (title) => {
  const { rows } = await pool.query(
    'INSERT INTO tasks (title) VALUES ($1) RETURNING id, title, is_done',
    [title]
  )
  return toTask(rows[0])
}

export const updateDone = async (id, isDone) => {
  const { rows } = await pool.query(
    'UPDATE tasks SET is_done = $1 WHERE id = $2 RETURNING id, title, is_done',
    [isDone, id]
  )
  return rows[0] ? toTask(rows[0]) : null
}

export const remove = async (id) => {
  const { rowCount } = await pool.query('DELETE FROM tasks WHERE id = $1', [id])
  return rowCount > 0
}