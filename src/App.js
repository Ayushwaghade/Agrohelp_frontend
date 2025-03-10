import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./components/Home";
import Profile from "./components/Profile";
import PostDetail from "./components/PostDetail";
import PredictDisease from "./components/PredictDisease";
import Cropopedia from "./components/Cropopedia";
const App = () => {
  return (
    <Router>
      <div className="text-center">
        <Routes>
          <Route path="/profile/:userId" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/postproblem" element={<Home />} />
          <Route path="/cropdoc" element={<Home />} />
          <Route path="/cropopedia" element={<Home />} />
          <Route path="/post/:id" element={<PostDetail />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
