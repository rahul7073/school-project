const express=require("express")
const router=express.Router()
const supabase=require("../config/supabase")
const multer=require("multer")

const upload=multer({dest:"uploads/"})


// REGISTER STUDENT

router.post(
"/register",
upload.single("photo"),
async(req,res)=>{

try{

const {
student_name,
father_name,
mother_name,
dob,
address,
school,
mobile,
medium,
class:student_class
}=req.body


// Roll number generate

const letter=student_name.charAt(0).toUpperCase()

const {data:countData,error:countError}=await supabase

.from("talent_exam")
.select("id")
.ilike("student_name",letter+"%")


if(countError){

return res.json({
success:false,
message:"Count Error"
})

}

const roll=letter+(countData.length+1)


// INSERT DATA

const {data,error}=await supabase

.from("talent_exam")

.insert([{

student_name,
father_name,
mother_name,
dob,
address,
school,
mobile,
medium,
class:student_class,
roll,
photo:req.file.filename

}])

.select()

.single()


if(error){

console.log(error)

return res.json({
success:false,
message:"Insert Error"
})

}


res.json({

success:true,
student:data

})

}catch(err){

console.log(err)

res.status(500).json({

success:false,
message:"Server Error"

})

}

})



module.exports=router