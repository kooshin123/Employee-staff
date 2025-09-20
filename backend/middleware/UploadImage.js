const multer=require("multer")

const StrogeMulter=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"images")
    },
    filename:(req,file,cb)=>{
        cb(null,file.originalname)
    }
})

const UploadImage=multer({
    storage:StrogeMulter
})

module.exports=UploadImage