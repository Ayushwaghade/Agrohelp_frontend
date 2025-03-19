import React, { useState } from "react";

const PredictDisease = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [prediction, setPrediction] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile) {
      setError("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch(
        "http://localhost:5000/api/predict-disease",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      if (response.ok) {
        setPrediction(data.prediction);
        setError("");
      } else {
        setError(data.error || "Error predicting disease");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4 text-center">
        <h2 className="mb-4">🌿 Plant Disease Prediction</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="form-control"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            🔍 Predict
          </button>
        </form>

        {error && <p className="text-danger mt-3">{error}</p>}

        {prediction && (
          <p className="mt-3">
            <strong>Prediction:</strong>{" "}
            <span className="text-success">{prediction}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default PredictDisease;
