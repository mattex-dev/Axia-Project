const express = require('express');
const router = express.Router();

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    toggleTaskStatus
} = require('../controllers/taskController');

const { protect } = require('../middleware/authMiddleware');

// All routes protected
router.post('/', protect, createTask);
router.get('/', protect, getTasks);
router.get('/:id', protect, getTaskById);
router.put('/:id', protect, updateTask);
router.delete('/:id', protect, deleteTask);

// Toggle complete
router.put('/:id/toggle', protect, toggleTaskStatus);

module.exports = router;