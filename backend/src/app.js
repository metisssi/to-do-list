import express from 'express'
import cors from 'cors'
import tasksRouter from './routes/tasks.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? true }))
app.use(express.json())

app.use('/tasks', tasksRouter)

app.use(errorHandler)

export default app