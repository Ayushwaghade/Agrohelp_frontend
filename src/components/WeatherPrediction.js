import React, { useState } from "react";

const WeatherPrediction = () => {
  const [date, setDate] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState("");

  const handlePredict = async () => {
    if (!date) {
      setError("Please select a date.");
      return;
    }

    setError(""); // Clear any previous errors

    try {
      const response = await fetch("http://127.0.0.1:5000/weather", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date }),
      });

      const data = await response.json();
      if (response.ok) {
        setPrediction(data);
      } else {
        setError(data.error || "Failed to fetch prediction");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div
      className="container mt-4 p-4 shadow-lg rounded bg-light"
      style={{ maxWidth: "400px" }}
    >
      <h3 className="text-center text-success">Weather Prediction</h3>

      <div className="mb-3">
        <label className="form-label">Select Date:</label>
        <input
          type="date"
          className="form-control"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <button className="btn btn-success w-100" onClick={handlePredict}>
        Predict Weather
      </button>

      {error && <p className="mt-3 text-danger">{error}</p>}

      {prediction && (
        <div className="mt-4 p-3 border rounded bg-white">
          <h5 className="text-primary">Predicted Values:</h5>
          <p>
            <strong>Temperature:</strong> {prediction.temperature}°C
          </p>
          <p>
            <strong>Humidity:</strong> {prediction.humidity}%
          </p>
          <p>
            <strong>Rainfall:</strong> {prediction.rainfall} mm
          </p>
        </div>
      )}
    </div>
  );
};

export default WeatherPrediction;
