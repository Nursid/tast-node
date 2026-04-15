const mongoose = require("mongoose")


const taskModel = new mongoose.Schema({
    title: {
        type: String,
        require: true
    },
    priority: {
        type: String,
        enum: ["low", "medium", 'high'],
        default: 'medium'
    },
    status: {
        type: String,
        enum: ["pending", 'in-progress', 'completed'],
        default: 'pending'
    },
},
    {
        timestamps: true
    })

module.exports = mongoose.model('Task', taskModel)