import express from 'express';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getStats
} from '../controllers/taskController.js';

const router = express.Router();

// Define stats route first to prevent matching ':id'
router.get('/stats', getStats);

router.route('/')
  .get(getTasks)
  .post(createTask);

router.route('/:id')
  .patch(updateTask)
  .delete(deleteTask);

export default router;
