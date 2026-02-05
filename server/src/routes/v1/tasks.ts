import { Router, Request, Response } from 'express';
import Task from '../../models/Task';
import { authenticate, authorize, AuthenticatedRequest } from '../../middleware/auth';
import { validateTask, handleValidationErrors } from '../../middleware/validation';
import { sendSuccess, sendError } from '../../utils/response';
import { Types } from 'mongoose';

const router = Router();

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get all tasks for the authenticated user
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks
 *       401:
 *         description: Unauthorized
 */
router.get('/', authenticate, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const tasks = await Task.find({ userId: req.user?.id }).sort({ createdAt: -1 });
    sendSuccess(res, 200, 'Tasks retrieved successfully', tasks);
  } catch (error) {
    sendError(res, 500, 'Server error', error instanceof Error ? error.message : 'Unknown error');
  }
});

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   get:
 *     summary: Get a specific task by ID
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Task found
 *       404:
 *         description: Task not found
 *       401:
 *         description: Unauthorized
 */
router.get('/:id', authenticate, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!Types.ObjectId.isValid(req.params.id)) {
      sendError(res, 400, 'Invalid task ID');
      return;
    }

    const task = await Task.findOne({
      _id: req.params.id,
      userId: req.user?.id,
    });

    if (!task) {
      sendError(res, 404, 'Task not found');
      return;
    }

    sendSuccess(res, 200, 'Task retrieved successfully', task);
  } catch (error) {
    sendError(res, 500, 'Server error', error instanceof Error ? error.message : 'Unknown error');
  }
});

/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, in-progress, completed]
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Task created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post(
  '/',
  authenticate,
  validateTask(),
  handleValidationErrors,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const { title, description, status, priority, dueDate } = req.body;

      const task = new Task({
        userId: req.user?.id,
        title,
        description,
        status: status || 'pending',
        priority: priority || 'medium',
        dueDate: dueDate ? new Date(dueDate) : undefined,
      });

      await task.save();
      sendSuccess(res, 201, 'Task created successfully', task);
    } catch (error) {
      sendError(res, 500, 'Server error', error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   put:
 *     summary: Update a task
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, in-progress, completed]
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Task updated successfully
 *       404:
 *         description: Task not found
 *       401:
 *         description: Unauthorized
 */
router.put(
  '/:id',
  authenticate,
  validateTask(),
  handleValidationErrors,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      if (!Types.ObjectId.isValid(req.params.id)) {
        sendError(res, 400, 'Invalid task ID');
        return;
      }

      const { title, description, status, priority, dueDate } = req.body;

      const task = await Task.findOneAndUpdate(
        {
          _id: req.params.id,
          userId: req.user?.id,
        },
        {
          title: title || undefined,
          description: description || undefined,
          status: status || undefined,
          priority: priority || undefined,
          dueDate: dueDate ? new Date(dueDate) : undefined,
        },
        { new: true, runValidators: true }
      );

      if (!task) {
        sendError(res, 404, 'Task not found');
        return;
      }

      sendSuccess(res, 200, 'Task updated successfully', task);
    } catch (error) {
      sendError(res, 500, 'Server error', error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *       404:
 *         description: Task not found
 *       401:
 *         description: Unauthorized
 */
router.delete('/:id', authenticate, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!Types.ObjectId.isValid(req.params.id)) {
      sendError(res, 400, 'Invalid task ID');
      return;
    }

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user?.id,
    });

    if (!task) {
      sendError(res, 404, 'Task not found');
      return;
    }

    sendSuccess(res, 200, 'Task deleted successfully');
  } catch (error) {
    sendError(res, 500, 'Server error', error instanceof Error ? error.message : 'Unknown error');
  }
});

/**
 * @swagger
 * /api/v1/tasks/admin/all:
 *   get:
 *     summary: Get all tasks (Admin only)
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of all tasks
 *       403:
 *         description: Forbidden - Admin access required
 *       401:
 *         description: Unauthorized
 */
router.get('/admin/all', authenticate, authorize('admin'), async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const tasks = await Task.find().populate('userId', 'username email').sort({ createdAt: -1 });
    sendSuccess(res, 200, 'All tasks retrieved successfully', tasks);
  } catch (error) {
    sendError(res, 500, 'Server error', error instanceof Error ? error.message : 'Unknown error');
  }
});

export default router;
