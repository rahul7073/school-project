import Topbar from "./components/Topbar"
import Navbar from "./components/Navbar"

import About from "./pages/About"
import Home from "./pages/Home"

import { Routes, Route } from "react-router-dom";


function App(){

return(

<div>

<Topbar/>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/about" element={<About/>}/>

</Routes>

</div>

)

}

export default App