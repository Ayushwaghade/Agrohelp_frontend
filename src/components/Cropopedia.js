import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";
const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token"); // Check if the user is logged in

  const handleLogout = () => {
    localStorage.removeItem("token"); // Remove token on logout
    navigate("/login"); // Redirect to login
  };

  return (
    <>
      <h1>Welcome to Cropopedia</h1>
      <div></div>
    </>
  );
};

export default Navbar;
