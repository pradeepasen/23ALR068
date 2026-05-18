const mongooose = require("mongoose");
const taskSchema = new mongooose.Schema(
    {
        name:String,
        availableHours:Number,
        Impact:Number
    }
);
const Task = mongooose.model("Task", taskSchema);
module.exports = Task;