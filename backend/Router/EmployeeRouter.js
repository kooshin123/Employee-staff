const express =require("express")
const EmployeeController=require("../Controller/EmployeeController")
const UploadImage=require("../middleware/UploadImage")
const router=express.Router()

router.post("/employee",UploadImage.single("img"),EmployeeController.CreateEmployee)
router.get("/readAllEmployee",EmployeeController.ReadEmployee)
router.delete("/deleteemployee/:id",EmployeeController.DeleteEmployee)
router.put("/updateemployee/:id",UploadImage.single("img"),EmployeeController.Update)
module.exports=router