import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";

export default function Topbar(){

return(

<div className="topbar">

<div className="container topflex">


{/* LEFT */}

<div className="leftTop">

<span>  📞 7733902183               </span>

<span>📨 Shriramacacemybansur@gmail.com</span>

</div>


{/* RIGHT */}

<div className="rightTop">

<div className="infoBox">

<span>⏰ 8AM - 2PM</span>

<span>

📍 Shubhash Chowk, Kotputli Road,  
Bansur (Kotputli-Behror) - Raj.

</span>

</div>


<div className="icons">

<a href="#">

<FaFacebookF/>

</a>

<a href="#">

<FaInstagram/>

</a>

<a href="#">

<FaYoutube/>

</a>

<a href="#">

<FaLinkedinIn/>

</a>

</div>


</div>


</div>

</div>

)

}