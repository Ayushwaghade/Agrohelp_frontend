import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/auth.css";
import Navbar from "./Navbar";
import logo from "../assets/farmer.jpg";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "farmer", // Changed from "userType" to "role" to match backend
  });

  const navigate = useNavigate(); // Initialize navigate function

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    console.log("Sending Data:", formData); // Debugging log

    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData), // Send formData directly
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Registration failed");

      alert("Registration successful");
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      alert(error.message);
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
          <img alt="farmer logo" className="farmer-pic" src={logo}></img>
        </div>
        <div className="auth-container">
          <div className="auth-card-register">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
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
              <div className="mb-3">
                <label>User Type</label>
                <select
                  name="role" // Changed from "userType" to "role" to match backend
                  className="form-control"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="farmer">Farmer</option>
                  <option value="wholesaler">Wholesaler</option>
                </select>
              </div>
              <button type="submit" className="btn btn-success">
                Register
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
