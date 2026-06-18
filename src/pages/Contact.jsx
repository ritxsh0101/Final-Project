import {useState} from "react";


function Contact(){


const [message,setMessage]=useState("");


return(

<div className="contact">


<h1>
Contact Us
</h1>


<input placeholder="Name"/>


<input placeholder="Email"/>


<textarea

placeholder="Your message"

onChange={
e=>setMessage(e.target.value)
}

/>


<button>
Send Message
</button>


</div>

)


}


export default Contact;