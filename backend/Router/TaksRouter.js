const express =require("express")
const TaskCOntroller=require("../Controller/TaskController")

const router=express.Router()
router.post("/createTask",TaskCOntroller.createTask)
router.get("/readTask",TaskCOntroller.getAllTasks)
module.exports=router