import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";
import "../styles/home.css";
import PostForm from "./Postform";
import PostList from "./PostList";
const HomePage = () => {
  const [refresh, setRefresh] = useState(false);
  const location = useLocation();
  return (
    <>
      <Sidebar />
      <div className="home">
        <Navbar />
        <h1>Welcome to the Homepage</h1>
        {location.pathname === "/postproblem" ? <PostForm /> : <PostList />}
      </div>
    </>
  );
};

export default HomePage;
