const mango=require("mongoose")

const EmployeeSchema=mango.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true},
    Depart:{type:String, required:true},
    position:{type:String, required:true},
    DOB:{type:String, required:true},
    salary:{type:Number, required:true},
    imgage:{type:String, required:true},
})

module.exports=mango.model("Employee",EmployeeSchema)