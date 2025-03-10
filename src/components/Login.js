import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/auth.css";
import logo from "../assets/farmer.jpg";
import Navbar from "./Navbar";
const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate(); // Initialize navigate function

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json(); // Parse response JSON

      if (response.ok) {
        alert(data.userId);
        localStorage.setItem("token", data.token); // Store token
        localStorage.setItem("user_id", data.userId); // Store user ID

        navigate("/home"); // Redirect to Home page
      } else {
        alert(data.message || "Invalid email or password. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-container">
        <div className="login-left">
          <div className="content">
            <h1>Help Agro</h1>
            <p>
              AgroHelp is your one-stop platform for farmers, wholesalers, and
              agricultural enthusiasts. We connect farmers with resources,
              solutions, and expert guidance to enhance productivity and
              sustainability. Join us in building a future where agriculture
              thrives!
            </p>
          </div>
          <img alt="profile pic" className="farmer-pic" src={logo}></img>
        </div>
        <div className="auth-container">
          <div className="auth-card">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-success">
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
