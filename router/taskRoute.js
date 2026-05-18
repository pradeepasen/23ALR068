const express = require("express");
const Task = require("../model/task");
const router = express.Router();
router.post(
    "/addTask",
    async(req,res)=>{
        try{
            const data = await Task.create({
                name:req.body.name,
                availableHours:req.body.availableHours,
                Impact:req.body.Impact
            });
            res.status(200).json("Task added successfully");
        }catch(err){
            console.error("POST /api/task/addTask error:", err);
            res.status(500).json({message: err.message});
        }
    }
);
router.get(
    "/getTask",
    async(req,res)=>{
        try{
            const tasks = await Task.find();
            res.status(200).json(tasks);
        }catch(err){
            console.error("GET /api/task/getTask error:", err);
            res.status(500).json({message: err.message});
        }
    }
);
module.exports = router;