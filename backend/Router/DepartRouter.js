const express=require("express")

const DepartMentCOntroller=require("../Controller/DepartmentCOntroller")
const router=express.Router()
router.post("/create/Depart",DepartMentCOntroller.CreateDepartment)
router.get("/readDepart",DepartMentCOntroller.ReadALlDepartment)
router.delete("/delete/depart/:id",DepartMentCOntroller.DeleteDepart)
module.exports=router