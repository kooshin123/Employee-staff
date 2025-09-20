const express=require("express")
const RegisterController=require("../Controller/RegisterController")
const router=express.Router()
router.post("/Register",RegisterController.RegisterCrete)
router.post("/login",RegisterController.StaffLogin)

module.exports=router