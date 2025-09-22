
const EmployeeModel=require("../models/EmplyeeModel")

const CreateEmployee = async (req, res) => {
  try {
    const { name, email, Depart, position,salary, DOB } = req.body;

    const NewEmployee = new EmployeeModel({
      name,
      email,
      Depart,
      position,
      salary,
      DOB,
      imgage: req.file ? req.file.filename : null, // handle if no file
    });

    await NewEmployee.save();
    res.status(201).json(NewEmployee);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const ReadEmployee=async (req,res)=>{
  const NewReadEmployee=await EmployeeModel.find()
  if(NewReadEmployee){
    res.send(NewReadEmployee)
  }
}


// update
const Update = async (req, res) => {
  try {
    const { name, email, Depart, position,salary, DOB } = req.body;

    const result = await EmployeeModel.updateOne(
      { _id: req.params.id },
      {
        $set: {
          name,
          email,
          Depart,
          position,
          salary,
          DOB,
          imgage: req.file ? req.file.filename : undefined,
        },
      }
    );

    res.status(200).json({ message: "Success Update", result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Read Single
const ReadSingleData=async (req,res)=>{
  const NewSingleReadData=await EmployeeModel.find({_id:req.params.id})
  if(NewSingleReadData){
    res.send(NewSingleReadData)
  }
}

// Delete

const DeleteEmployee=async (req,res)=>{
  const NewDelete=await EmployeeModel.deleteOne({_id:req.params.id})
  if(NewDelete){
    res.send("Sucess Delete")
  }
}

module.exports={CreateEmployee,ReadEmployee,DeleteEmployee,Update,ReadSingleData}