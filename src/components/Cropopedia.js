import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Cropopedia = () => {
  const [cropList, setCropList] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState("");
  const [cropInfo, setCropInfo] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/getCrops")
      .then((response) => response.json())
      .then((data) => setCropList(data))
      .catch((error) => console.error("Error fetching crops:", error));
  }, []);

  const handleGetInfo = () => {
    if (selectedCrop) {
      fetch(`http://127.0.0.1:5000/getCropInfo?crop_name=${selectedCrop}`)
        .then((response) => response.json())
        .then((data) => setCropInfo(data))
        .catch((error) => console.error("Error fetching crop info:", error));
    }
  };

  return (
    <div
      className="container mt-4 p-4"
      style={{ backgroundColor: "#DFF5D3", borderRadius: "10px" }}
    >
      <div className="row justify-content-center">
        <div className="col-md-6">
          <label htmlFor="crop" className="form-label fw-bold text-dark">
            Select a Crop:
          </label>
          <div className="input-group">
            <select
              id="crop"
              className="form-select"
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
            >
              <option value="">-- Select Crop --</option>
              {cropList.map((crop, index) => (
                <option key={index} value={crop}>
                  {crop}
                </option>
              ))}
            </select>
            <button className="btn btn-success" onClick={handleGetInfo}>
              Get Info
            </button>
          </div>
        </div>
      </div>

      {cropInfo && (
        <div
          className="mt-4 p-3 rounded"
          style={{ backgroundColor: "#F0F8E7" }}
        >
          <h2 className="text-center text-dark">
            {cropInfo.crop_name} Information
          </h2>
          <div className="table-responsive">
            <table className="table table-bordered mt-3">
              <tbody>
                {cropInfo.details &&
                  Object.entries(cropInfo.details).map(
                    ([key, value], index) => (
                      <tr key={index}>
                        <th style={{ backgroundColor: "#B8E0A5" }}>{key}</th>
                        <td>{value}</td>
                      </tr>
                    )
                  )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cropopedia;
