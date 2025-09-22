const { model } = require("mongoose")
const DepartModel=require("../models/DepartMentModel")

const CreateDepartment=async (req,res)=>{
    try {
        const {DepartMent,Desc}=req.body

        const NewDepart=DepartModel({
            DepartMent,
            Desc
        })

        await NewDepart.save()
        res.status(201).json(NewDepart)
        
    } catch (error) {
        res.status(400).json({message:"server Error"})
        
    }
}

const ReadALlDepartment=async (req,res)=>{
    const NewReadALl=await DepartModel.find()
    if(NewReadALl){
        res.send(NewReadALl)
    }
}


const DeleteDepart=async (req,res)=>{
    const NewDelete=await DepartModel.deleteOne({_id:req.params.id})
    if(NewDelete){
        res.send(NewDelete)
    }
}

module.exports={CreateDepartment,ReadALlDepartment,DeleteDepart}