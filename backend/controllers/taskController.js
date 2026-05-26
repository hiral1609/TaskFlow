import mongoose from 'mongoose';
import Task from '../models/Task.js';
import { calculatePriorityScore } from '../utils/priority.js';

// GET all tasks (with filters & sorting)
export const getTasks = async (req, res, next) => {
  try {
    const { status, minImportance } = req.query;
    const filter = {};

    if (status) {
      if (status !== 'pending' && status !== 'completed') {
        return res.status(400).json({ error: "Status must be 'pending' or 'completed'" });
      }
      filter.status = status;
    }

    if (minImportance) {
      const imp = parseInt(minImportance, 10);
      if (isNaN(imp) || imp < 1 || imp > 5) {
        return res.status(400).json({ error: 'minImportance must be an integer between 1 and 5' });
      }
      filter.importance = { $gte: imp };
    }

    const tasks = await Task.find(filter).lean();
    
    // Compute dynamic priorityScore for each task
    const tasksWithScore = tasks.map(task => ({
      ...task,
      priorityScore: calculatePriorityScore(task.importance, task.dueDate, task.status)
    }));

    // Sort by priorityScore DESC
    tasksWithScore.sort((a, b) => b.priorityScore - a.priorityScore);

    res.json(tasksWithScore);
  } catch (error) {
    next(error);
  }
};

// CREATE task
export const createTask = async (req, res, next) => {
  try {
    const { title, description, importance, dueDate } = req.body;

    // Manual validations before saving
    if (!title || typeof title !== 'string') {
      return res.status(400).json({ error: 'Title is required and must be a string' });
    }
    if (title.trim().length < 3 || title.trim().length > 100) {
      return res.status(400).json({ error: 'Title must be between 3 and 100 characters' });
    }

    if (description && typeof description === 'string' && description.length > 500) {
      return res.status(400).json({ error: 'Description cannot exceed 500 characters' });
    }

    if (importance === undefined || importance === null) {
      return res.status(400).json({ error: 'Importance is required' });
    }
    const imp = parseInt(importance, 10);
    if (isNaN(imp) || imp < 1 || imp > 5) {
      return res.status(400).json({ error: 'Importance must be an integer between 1 and 5' });
    }

    if (!dueDate) {
      return res.status(400).json({ error: 'Due date is required' });
    }
    const due = new Date(dueDate);
    if (isNaN(due.getTime())) {
      return res.status(400).json({ error: 'Invalid due date format' });
    }
    if (due <= new Date()) {
      return res.status(400).json({ error: 'Due date must be in the future' });
    }

    const newTask = new Task({
      title: title.trim(),
      description: description ? description.trim() : '',
      importance: imp,
      dueDate: due,
      status: 'pending' // Defaults to pending
    });

    const savedTask = await newTask.save();
    
    // Convert to plain object to attach priorityScore
    const responseTask = savedTask.toObject();
    responseTask.priorityScore = calculatePriorityScore(
      responseTask.importance,
      responseTask.dueDate,
      responseTask.status
    );

    res.status(201).json(responseTask);
  } catch (error) {
    next(error);
  }
};

// UPDATE task (partial updates)
export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, importance, dueDate, status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }

    // Retrieve existing task first to validate updates
    const existingTask = await Task.findById(id);
    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Apply partial updates & validate
    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim().length < 3 || title.trim().length > 100) {
        return res.status(400).json({ error: 'Title must be between 3 and 100 characters' });
      }
      existingTask.title = title.trim();
    }

    if (description !== undefined) {
      if (description !== null && (typeof description !== 'string' || description.length > 500)) {
        return res.status(400).json({ error: 'Description cannot exceed 500 characters' });
      }
      existingTask.description = description ? description.trim() : '';
    }

    if (importance !== undefined) {
      const imp = parseInt(importance, 10);
      if (isNaN(imp) || imp < 1 || imp > 5) {
        return res.status(400).json({ error: 'Importance must be an integer between 1 and 5' });
      }
      existingTask.importance = imp;
    }

    if (dueDate !== undefined) {
      const due = new Date(dueDate);
      if (isNaN(due.getTime())) {
        return res.status(400).json({ error: 'Invalid due date format' });
      }
      // Note: "future date only during creation" - so we don't strictly require future date on update,
      // but let's let Mongoose/JS handle it.
      existingTask.dueDate = due;
    }

    if (status !== undefined) {
      if (status !== 'pending' && status !== 'completed') {
        return res.status(400).json({ error: "Status must be 'pending' or 'completed'" });
      }
      existingTask.status = status;
    }

    const updatedTask = await existingTask.save();

    // Map updated task to return with dynamic priorityScore
    const responseTask = updatedTask.toObject();
    responseTask.priorityScore = calculatePriorityScore(
      responseTask.importance,
      responseTask.dueDate,
      responseTask.status
    );

    res.json(responseTask);
  } catch (error) {
    next(error);
  }
};

// DELETE task
export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }

    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully', id });
  } catch (error) {
    next(error);
  }
};

// GET stats dashboard (Aggregation Pipeline Only)
export const getStats = async (req, res, next) => {
  try {
    const now = new Date();
    const stats = await Task.aggregate([
      {
        $facet: {
          summary: [
            {
              $group: {
                _id: null,
                totalTasks: { $sum: 1 },
                pendingTasks: {
                  $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
                },
                completedTasks: {
                  $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
                },
                averageImportance: { $avg: '$importance' },
                overdueTasks: {
                  $sum: {
                    $cond: [
                      {
                        $and: [
                          { $eq: ['$status', 'pending'] },
                          { $lt: ['$dueDate', now] }
                        ]
                      },
                      1,
                      0
                    ]
                  }
                }
              }
            }
          ],
          importanceGroups: [
            {
              $group: {
                _id: '$importance',
                count: { $sum: 1 }
              }
            }
          ]
        }
      }
    ]);

    const summary = stats[0]?.summary?.[0] || {
      totalTasks: 0,
      pendingTasks: 0,
      completedTasks: 0,
      averageImportance: 0,
      overdueTasks: 0
    };

    const tasksByImportance = {
      '1': 0,
      '2': 0,
      '3': 0,
      '4': 0,
      '5': 0
    };

    if (stats[0]?.importanceGroups) {
      stats[0].importanceGroups.forEach(group => {
        if (group._id >= 1 && group._id <= 5) {
          tasksByImportance[group._id.toString()] = group.count;
        }
      });
    }

    const response = {
      totalTasks: summary.totalTasks,
      pendingTasks: summary.pendingTasks,
      completedTasks: summary.completedTasks,
      averageImportance: summary.averageImportance ? Math.round(summary.averageImportance * 100) / 100 : 0,
      overdueTasks: summary.overdueTasks,
      tasksByImportance
    };

    res.json(response);
  } catch (error) {
    next(error);
  }
};
