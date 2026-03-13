import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import './App.css';

function Signup(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleSubmit = async (e)=>{
e.preventDefault();

const res = await fetch("http://localhost:5000/api/auth/signup",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name,
email,
password
})
});

const data = await res.json();

alert(data.message);

navigate("/");
}

return(
<div className="form-container">

<h2>Signup</h2>

<form onSubmit={handleSubmit}>

<input
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit">Register</button>

</form>

<p>
Already have account? <Link to="/">Login</Link>
</p>

</div>
)

}

export default Signup;