import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/all.css";
import logo from "../assets/logo.jpeg";
const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo">
        <img src={logo} alt="HelpAgro" /> {/* Update with actual logo path */}
      </div>
      <ul className="nav-links">
        <li>
          <NavLink exact="true" to="/" activeclass="active">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to={`/profile/${window.localStorage.getItem("user_id")}`}
            activeclass="active"
          >
            Profile
          </NavLink>
        </li>
        <li>
          <NavLink to="/postproblem" activeclass="active">
            Upload Problem
          </NavLink>
        </li>
        <li>
          <NavLink to="/cropdoc" activeclass="active">
            CropDoc
          </NavLink>
        </li>
        <li>
          <NavLink to="/cropopedia" activeclass="active">
            Cropopedia
          </NavLink>
        </li>
        <li>
          <NavLink to="/weather" activeclass="active">
            Weather Prediction
          </NavLink>
        </li>
        <li>
          <NavLink to="/location" activeclass="active">
            Location
          </NavLink>
        </li>
        <li>
          <NavLink to="/services" activeclass="active">
            Services
          </NavLink>
        </li>
        <li>
          <NavLink to="/share" activeclass="active">
            Share
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
