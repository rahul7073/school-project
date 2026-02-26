const express = require("express")

const router = express.Router()

const supabase = require("../config/supabase")



/* GET ALL STUDENTS */

router.get("/exam/all", async(req,res)=>{

const {data,error} = await supabase
.from("talent_exam")
.select("*")
.order("id",{ascending:false})

if(error){

return res.json({

success:false

})

}


res.json({

success:true,
data:data

})

})



/* DELETE STUDENT */

router.delete("/exam/delete/:id", async(req,res)=>{

const id=req.params.id


await supabase
.from("talent_exam")
.delete()
.eq("id",id)


res.json({

success:true

})

})



module.exports=router