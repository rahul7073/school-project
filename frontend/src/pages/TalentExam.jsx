import { useState } from "react"
import logo from "../assets/logo.png"

export default function TalentExam(){

const [form,setForm]=useState({

student_name:"",
father_name:"",
mother_name:"",
dob:"",
address:"",
school:"",
mobile:"",
medium:"",
other_medium:""

})

const [photo,setPhoto]=useState(null)
const [preview,setPreview]=useState("")
const [student,setStudent]=useState(null)
const [error,setError]=useState("")


const handleChange=(e)=>{

setForm({
...form,
[e.target.name]:e.target.value
})

}


const handlePhoto=(e)=>{

const file=e.target.files[0]

setPhoto(file)

setPreview(URL.createObjectURL(file))

}



const submit=async(e)=>{

e.preventDefault()

if(
!form.student_name ||
!form.father_name ||
!form.mother_name ||
!form.dob ||
!form.address ||
!form.school ||
!form.mobile ||
!form.medium ||
!photo
){
setError("Please fill all details and upload photo")
return
}

setError("")

const data=new FormData()

data.append("student_name",form.student_name)
data.append("father_name",form.father_name)
data.append("mother_name",form.mother_name)
data.append("dob",form.dob)
data.append("address",form.address)
data.append("school",form.school)
data.append("mobile",form.mobile)
data.append(
"medium",
form.medium==="Other"
? form.other_medium
: form.medium
)
data.append("photo",photo)



const res=await fetch(
"http://localhost:5000/exam/register",
{
method:"POST",
body:data
}
)

const result=await res.json()

if(result.success){
setStudent(result.student)
}

}



return(

<div className="examPage">

<h1>Talent Exam Form</h1>

{

!student ? (


<form onSubmit={submit} className="examForm">


<label>Student Name *</label>

<input name="student_name" onChange={handleChange}/>


<label>Father Name *</label>

<input name="father_name" onChange={handleChange}/>


<label>Mother Name *</label>

<input name="mother_name" onChange={handleChange}/>


<label>DOB *</label>

<input type="date" name="dob" onChange={handleChange}/>

<label>Mobile Number *</label>

<input name="mobile" onChange={handleChange}/>

{/* MEDIUM ADDED */}

<label>Medium *</label>

<select name="medium" onChange={handleChange}>

<option value="">Select Medium</option>

<option>Hindi</option>

<option>English</option>

<option>Other</option>

</select>
{
form.medium==="Other" && (

<input
placeholder="Enter Medium"
name="other_medium"
onChange={handleChange}
/>

)

}


<label>Address *</label>

<input name="address" onChange={handleChange}/>


<label>School Name *</label>

<input name="school" onChange={handleChange}/>


<label>Passport Photo *</label>

<input type="file" onChange={handlePhoto}/>


{
preview && (
<img src={preview} className="photoPreview"/>
)
}


<button type="submit" className="submitBtn">
Submit Exam Form
</button>


{
error && (
<p className="errorMsg">
{error}
</p>
)
}


</form>

)

:

(

<div>

{/* ADMIT CARD */}

<div id="printArea" className="admit-card">


{/* HEADER */}

<div style={{
display:"flex",
alignItems:"center",
borderBottom:"3px solid black",
paddingBottom:"10px"
}}>

<img
src={logo}
style={{
width:"100px",
height:"100px",
border:"2px solid black",
marginRight:"20px"
}}
/>


<div style={{
flex:1,
textAlign:"center"
}}>


<h1>Shriram Academy</h1>

<p>
Shubhash Chowk, Kotputli Road,
Bansur (Kotputli-Behror) - Raj.
</p>

<p>
Mobile: 7733902183
</p>


<h2 style={{color:"red"}}>
Talent Search Exam Admit Card
</h2>


</div>

</div>



{/* STUDENT */}

<div style={{
display:"flex",
marginTop:"20px"
}}>


<div style={{
flex:2,
fontSize:"18px"
}}>


<p><b>Student Name:</b> {student.student_name}</p>

<p><b>Father Name:</b> {student.father_name}</p>

<p><b>Date of Birth:</b> {student.dob}</p>

<p><b>Mobile:</b> {student.mobile}</p>

<p><b>Medium:</b> {student.medium}</p>

<p><b>School Name:</b> {student.school}</p>

<p><b>Student Address:</b> {student.address}</p>

<p><b>Roll Number:</b> {student.roll}</p>

<p><b>Exam Date:</b> 20 March 2026</p>

<p><b>Exam Time:</b> 10:00 AM</p>

<p><b>Exam Center Address:</b> Shriram Academy Bansur</p>


</div>


<div style={{
width:"150px",
height:"180px",
border:"2px solid black",
marginLeft:"20px"
}}>

<img
src={preview}
style={{
width:"150px",
height:"180px"
}}
/>

</div>

</div>



<hr/>


<h2 style={{textAlign:"center"}}>

Exam Details

</h2>



<table border="1" width="100%" cellPadding="10">

<tbody>

<tr>

<th>Exam Name</th>
<th>Total Parts</th>
<th>Total Questions</th>
<th>Total Marks</th>
<th>Duration</th>
<th>Mode</th>

</tr>


<tr>

<td>National Talent Search Exam</td>
<td>3 Parts</td>
<td>80</td>
<td>100</td>
<td>2 Hours</td>
<td>Offline</td>

</tr>

</tbody>

</table>



<br/>


<table border="1" width="100%" cellPadding="10">

<tbody>

<tr>

<th>Part No</th>
<th>Subject</th>
<th>Questions</th>
<th>Marks</th>

</tr>


<tr>
<td>Part 1</td>
<td>Mathematics</td>
<td>30</td>
<td>40</td>
</tr>

<tr>
<td>Part 2</td>
<td>Reasoning</td>
<td>30</td>
<td>40</td>
</tr>

<tr>
<td>Part 3</td>
<td>General Knowledge</td>
<td>20</td>
<td>20</td>
</tr>

</tbody>

</table>



<hr/>


<h3>

Terms & Conditions

</h3>


<ol>

<li>Student must bring admit card.</li>
<li>Reach exam center 30 minutes before exam.</li>
<li>Mobile phone not allowed.</li>
<li>Use blue or black pen only.</li>
<li>Follow instructions of invigilator.</li>

</ol>



<br/>


<div style={{
display:"flex",
justifyContent:"space-between"
}}>


<div>
__________________ <br/>
Student Signature
</div>


<div>
__________________ <br/>
Teacher Signature
</div>


</div>


<hr/>


<center>

Shriram Academy Bansur Rajasthan

</center>


</div>



<br/>


<button
onClick={()=>window.print()}
className="submitBtn"
>
Download Admit Card
</button>




</div>

)

}

</div>

)

}