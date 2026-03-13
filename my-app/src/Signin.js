import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import './App.css';

function Signin() {

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleSubmit = async (e) => {
e.preventDefault();

const res = await fetch("http://localhost:5000/api/auth/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
email,
password
})
});

const data = await res.json();

if(data.token){

localStorage.setItem("token",data.token);

navigate("/home");

}else{
alert("Login failed");
}

};

return (
<div className="form-container">
<h2>Signin</h2>

<form onSubmit={handleSubmit}>

<input
type="email"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit">Login</button>

</form>

<p>
Don't have account? <Link to="/signup">Signup</Link>
</p>

</div>
);
}

export default Signin;