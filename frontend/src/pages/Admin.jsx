import { useEffect,useState } from "react"

export default function Admin(){

const [exam,setExam]=useState([])
const [search,setSearch]=useState("")

useEffect(()=>{
loadExam()
},[])


const loadExam=async()=>{

const res=await fetch(
"http://localhost:5000/admin/exam/all"
)

const data=await res.json()

setExam(data.data || [])

}



const deleteStudent=async(id)=>{

if(!window.confirm("Delete Student ?")) return

await fetch(
"http://localhost:5000/admin/exam/delete/"+id,
{
method:"DELETE"
})

loadExam()

}



const filtered=exam.filter((s)=>{

return(

s.roll?.toString().includes(search) ||

s.student_name?.toLowerCase().includes(search.toLowerCase()) ||

s.school?.toLowerCase().includes(search.toLowerCase())

)

})




return(

<div style={{
padding:"40px",
background:"#f4f6fb",
minHeight:"100vh",
fontFamily:"Segoe UI"
}}>

<h1 style={{
marginBottom:"20px",
fontSize:"32px"
}}>
Talent Exam Students
</h1>



{/* SEARCH + TOTAL */}

<div style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
marginBottom:"20px"
}}>


<input
placeholder="Search Roll / Name / School"
value={search}
onChange={(e)=>setSearch(e.target.value)}
style={{
padding:"12px",
width:"320px",
border:"1px solid #ccc",
borderRadius:"8px",
fontSize:"16px"
}}
/>



<h3 style={{
fontWeight:"bold"
}}>

Total Forms : {exam.length}

</h3>



</div>



{/* TABLE CARD */}

<div style={{

background:"white",
padding:"20px",
borderRadius:"10px",
boxShadow:"0px 5px 15px rgba(0,0,0,0.1)",
overflow:"auto"

}}>



<table
width="100%"
style={{

borderCollapse:"collapse",
fontSize:"15px"

}}

>


<thead>

<tr style={{
background:"#1e3a5f",
color:"white"
}}>

<th style={th}>Photo</th>

<th style={th}>Roll</th>

<th style={th}>Student Name</th>

<th style={th}>Father Name</th>

<th style={th}>DOB</th>

<th style={th}>Mobile</th>

<th style={th}>Medium</th>

<th style={th}>School</th>

<th style={th}>Address</th>

<th style={th}>Exam Date</th>

<th style={th}>Exam Time</th>

<th style={th}>Exam Center</th>

<th style={th}>Action</th>

</tr>

</thead>



<tbody>

{

filtered.map((s)=>(

<tr key={s.id}
style={{
textAlign:"center",
borderBottom:"1px solid #eee"
}}
>


<td>

<img
src={"http://localhost:5000/uploads/"+s.photo}

style={{
width:"60px",
height:"60px",
objectFit:"cover",
borderRadius:"6px"
}}
/>

</td>


<td>{s.roll}</td>

<td>{s.student_name}</td>

<td>{s.father_name}</td>

<td>{s.dob}</td>

<td>{s.mobile}</td>

<td>{s.medium}</td>

<td>{s.school}</td>

<td>{s.address}</td>

<td>20 March 2026</td>

<td>10:00 AM</td>

<td>Shriram Academy Bansur</td>



<td>


<div style={{
display:"flex",
gap:"6px",
justifyContent:"center"
}}>


<button

style={viewBtn}

onClick={()=>alert(JSON.stringify(s,null,2))}

>

View

</button>



<button style={editBtn}>

Edit

</button>



<button

style={deleteBtn}

onClick={()=>deleteStudent(s.id)}

>

Delete

</button>


</div>


</td>


</tr>

))

}

</tbody>


</table>


</div>



</div>

)

}



const th={

padding:"14px",
textAlign:"center"

}



const viewBtn={

background:"#3498db",
color:"white",
border:"none",
padding:"6px 14px",
borderRadius:"6px",
cursor:"pointer"

}



const editBtn={

background:"#f39c12",
color:"white",
border:"none",
padding:"6px 14px",
borderRadius:"6px",
cursor:"pointer"

}



const deleteBtn={

background:"#e74c3c",
color:"white",
border:"none",
padding:"6px 14px",
borderRadius:"6px",
cursor:"pointer"

}