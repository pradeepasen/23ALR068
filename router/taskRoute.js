const express = require("express");
const task = require("../model/task");
const router = express.Router();
router.post(
    "/addTask",
    async(req,res)=>{
        try{
            const resp = await task.Create({
                TaskID:req.body.TaskID,
                Duration:req.body.Duration,
                Impact:req.body.Impact
            });
            await resp.save();
            res.status(200).json("Task added successfully");
        }catch(err){
            res.status(500).json(err);
        }
    }
);
router.get(
    "/getTask",
    async(req,res)=>{
        try{
            const task = await task.find();
            res.status(200).json(task);
            
        }catch(err){
            res.status(500).json(err);
        }
    }
);
module.exports = router;