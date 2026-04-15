const TaskModel = require('../models/TaskModel')

const getTask = async (req, res) => {
    try {
        const { status, priority } = req.query;

        let filter = {};

        if (status) filter.status = status;
        if (priority) filter.priority = priority;

        const tasks = await TaskModel.find(filter);

        return res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

const createTask = async (req, res) => {
    try {
        const data = req.body;

        const task = await TaskModel.create(data);

        return res.status(201).json({
            success: true,
            message: "Task Created",
            data: task
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Error"
        });
    }

    
};


const updateTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const updatedTask = await TaskModel.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!updatedTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({
            success: true,
            data: updatedTask
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal Error" });
    }
};

const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await TaskModel.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted"
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal Error" });
    }
};

const getTaskStats = async (req, res) => {
    try {
        const total = await TaskModel.countDocuments();

        const pending = await TaskModel.countDocuments({ status: "pending" });

        const completed = await TaskModel.countDocuments({ status: "completed" });

        const highPriority = await TaskModel.countDocuments({ priority: "high" });

        return res.status(200).json({
            total,
            pending,
            completed,
            highPriority
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal Error" });
    }
};

module.exports = {getTask, createTask,  updateTaskStatus, deleteTask, getTaskStats}