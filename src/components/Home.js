import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";
import "../styles/home.css";
import PostForm from "./Postform";
import PostList from "./PostList";
import Cropopedia from "./Cropopedia";
import PredictDisease from "./PredictDisease";
import NewsSection from "./NewsSection";
import WeatherPrediction from "./WeatherPrediction";
// import BarterTrading from "./BarterTrading";

const HomePage = () => {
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
      case "/weather":
        return <WeatherPrediction />;
      case "/trade":
        return <></>;

      default:
        return <h1>404 Page not found</h1>;
    }
  };

  return (
    <>
      <Sidebar />
      <div className="home">
        <Navbar />
        <h1 className="text-center my-3">Welcome to the Homepage</h1>

        {/* ✅ Main Content Layout with Flexbox */}
        <div className="content-container">
          <div className="main-content">{renderComponent()}</div>
          <div className="news-section">
            <NewsSection />
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
