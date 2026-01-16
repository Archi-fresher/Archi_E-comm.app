import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = () => {
    axios
      .post("https://dummyjson.com/auth/login", user)
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        navigate("/home"); 
      })
      .catch(() => {
        alert("Invalid credentials");
      });
  };

  return (
    <>
    <div className="container">
    <h2>Login</h2>

<input
  name="username"
  placeholder="Username"
  onChange={handleChange}
/>

<input
  name="password"
  type="password"
  placeholder="Password"
  onChange={handleChange}
/>

<button onClick={handleLogin}>Login</button>
    </div>
      
    </>
  );
}

export default Login;
