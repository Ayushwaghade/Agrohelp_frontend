import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";
import "../styles/home.css";
import PostForm from "./Postform";
import PostList from "./PostList";
import Cropopedia from "./Cropopedia";
import PredictDisease from "./PredictDisease";
const HomePage = () => {
  // const [refresh, setRefresh] = useState(false);
  const location = useLocation();
  const renderComponent = () => {
    switch (location.pathname) {
      case "/postproblem":
        return <PostForm />;
      case "/":
        return <PostList />;
      case "/cropdoc":
        return <PredictDisease />;
      case "/cropopedia":
        return <Cropopedia />;
      default:
        return (
          <>
            <h1>404 Page not found</h1>
          </>
        ); // Handle unknown routes
    }
  };

  return (
    <>
      <Sidebar />
      <div className="home">
        <Navbar />
        <h1>Welcome to the Homepage</h1>
        {renderComponent()}
        {/* {location.pathname === "/postproblem" ? <PostForm /> : <PostList />} */}
      </div>
    </>
  );
};

export default HomePage;
