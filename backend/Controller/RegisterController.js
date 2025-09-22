const RegisterModel=require("../models/RegisterModel")
const bycript=require("bcryptjs")

const RegisterCrete=async (req,res)=>{
    try {
        const {name,phone,email,password,address}=req.body

        // Check Email
        const CheckEmail=await RegisterModel.findOne({email})
        if(CheckEmail){
            return res.status(400).json({Message:"Email already use"})
        }
        // pass
        const HashPassword = await bycript.hash(password,10)

        // create New Register
        const NewUser=RegisterModel({
            name,
            phone,
            email,
            password : HashPassword,
            address
        })
        // sve Data
        await NewUser.save()
        res.status(201).json(NewUser)
        // if(NewUser){
        //     // res.send(NewUser)
        // }
    } catch (error) {
        res.status(500).json({Message:"Server Error"})
    }
}

//  Login

const StaffLogin=async (req,res)=>{
    try {
         const {email,password}=req.body
         // checkemai
          const CheckEmail=await RegisterModel.findOne({email})
          if(!CheckEmail){
            return res.status(400).json({Message:"Email error"})
        }
        // compare passwor
       const checkPassword = await bycript.compare(password,CheckEmail.password)
if(!checkPassword){
  return res.status(400).json({Message:"Password is incorrect"})
}
        // login sucess
        res.status(200).json({Message:"Login Sucess",
            Register:CheckEmail})
 
        
    } catch (error) {
        res.status(500).json({Message:"Server error"})
        
    }

}

module.exports={RegisterCrete,StaffLogin}