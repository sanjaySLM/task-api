import { Router } from 'express';
import {
  loadTask,
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getCount
} from '../controllers/tasksController.js';

const router = Router();

router.param('id', loadTask);

router.get('/', getTasks);
router.get('/count',getCount);

router.get('/:id', getTask);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
