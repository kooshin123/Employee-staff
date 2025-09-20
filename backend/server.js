const express=require("express") 
const mango=require("mongoose")
const cors=require("cors")
const RegisterRouter=require("./Router/RegisterRouter")
const EmployeeRouter=require("./Router/EmployeeRouter")

const app =express()
app.use(express.json())
app.use(cors())
mango.connect("mongodb://localhost:27017/Staff_Employees").then(()=>{
    console.log("Sucess Connected")
})
app.use(RegisterRouter)
app.use(EmployeeRouter)
app.use("/images", express.static("images"))

app.listen(9000,()=> console.log("Server runnig with port 9000"))