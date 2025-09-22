const mang0=require("mongoose")

const DepartMentSchema=mang0.Schema({
    DepartMent:{type:String,required:true},
    Desc:{type:String,required:true}
})

module.exports=mang0.model("DepartMent",DepartMentSchema)