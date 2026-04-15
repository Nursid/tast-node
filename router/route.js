const express = require('express');
const router = express.Router();

const {
    getTask,
    createTask,
    updateTaskStatus,
    deleteTask,
    getTaskStats
} = require('../controller/taskController');

router.post('/tasks', createTask);
router.get('/tasks', getTask);
router.patch('/tasks/:id', updateTaskStatus);
router.delete('/tasks/:id', deleteTask);
router.get('/tasks/stats', getTaskStats);

module.exports = router;