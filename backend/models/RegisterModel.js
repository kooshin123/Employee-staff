const Mango=require("mongoose")

const RegisterSchema=Mango.Schema({
    name:{type:String,required:true},
    phone:{type:Number,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    address:{type:String,required:true},
})

module.exports=Mango.model("Register",RegisterSchema)