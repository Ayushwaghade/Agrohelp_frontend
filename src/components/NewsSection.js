import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShareAlt } from "@fortawesome/free-solid-svg-icons";

const NewsSection = () => {
  return (
    <div className="container mt-4">
      <div className="card shadow-lg p-4">
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-center">
          <h3 className="mb-0">Latest News</h3>
          <h3 className="text-primary d-flex align-items-center">
            Share&nbsp;
            <FontAwesomeIcon icon={faShareAlt} className="ms-1" />
          </h3>
        </div>

        {/* Image Section */}
        <img
         src="./assets/news_1.png"
          alt="News"
          className="img-fluid rounded mt-3"
          width="350"
          height="200"
        />

        {/* Headline */}
        <h4 className="text-secondary mt-3">
          Headline: Predicted onion shortage is set to pinch consumers
        </h4>

        {/* News Content */}
        <p className="mt-2">
          India may face a significant onion supply shortage, leading to a potential price surge in early March.
          Despite stable prices due to a supply glut, industry representatives warn of a 30% drop in the rabi harvest.
          Deficient rainfall in 2023 led to a price increase, prompting the government to ban onion exports until March 2024.
        </p>
      </div>
    </div>
  );
};

export default NewsSection;
