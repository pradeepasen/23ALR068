const mongooose = require("mongoose");
const taskSchema = new mongooose.Schema(
    {
        TaskID:String,
        Duration:Number,
        Impact:Number
    }
);
const Task = mongooose.model("Task", taskSchema);
module.exports = Task;