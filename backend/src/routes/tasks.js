import { Router } from 'express'
import * as controller from '../controllers/tasks.js'

const router = Router()

router.get('/', controller.getAll)
router.get('/:id', controller.getById)
router.post('/', controller.create)
router.patch('/:id', controller.toggleDone)
router.delete('/:id', controller.remove)

export default router