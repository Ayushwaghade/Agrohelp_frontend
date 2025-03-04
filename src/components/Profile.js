import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/profile.css";
import profilePic from "../assets/farmer-image.jpg";

const Profile = () => {
  const [user, setUser] = useState({
    name: "Bharat Ganeshpure",
    phone: "9322152765",
    age: "40 years",
    district: "Pune",
    email: "bharatganeshpure@gmail.com",
    state: "Maharashtra",
    address:
      "Datta Mandir Chowk, Row House No. 4, Lunked Garden, Satyam Marg, Viman Nagar, Pune, Maharashtra 411014, India",
    level: "3.3",
    role: "Farmer",
    profileImage: profilePic,
    bio: "Passionate about organic farming and sustainable agriculture.",
    landSize: "5 hectares",
    cultivationType: "Mixed Farming",
    soilType: "Loamy Soil",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      setUser(editedUser); // Save changes when clicking 'Save'
    }
  };

  const handleChange = (e) => {
    setEditedUser({ ...editedUser, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Navbar with Back and Logout buttons */}
      <nav className="navbar navbar-light bg-darkgreen">
        <div className="container d-flex justify-content-between">
          <button
            className="btn btn-outline-light"
            onClick={() => window.history.back()}
          >
            <i className="bi bi-arrow-left"></i> Back
          </button>
          <button className="btn btn-danger">
            <i className="bi bi-box-arrow-right"></i> Logout
          </button>
        </div>
      </nav>

      {/* Profile Section */}
      <div className="container mt-4">
        <div className="row profile-wrapper">
          {/* Sidebar Profile Section */}
          <div
            className="col-md-3 profile-sidebar"
            style={{ backgroundColor: "#c2deba" }}
          >
            <img
              src={user.profileImage}
              alt="Profile"
              className="profile-pic"
            />
            <h4 className="profile-title">{user.name}</h4>
            <p className="profile-role">{user.role}</p>
            <p className="profile-rating">⭐ {user.level}</p>
          </div>

          {/* Main Content */}
          <div className="col-md-9 profile-main">
            {/* Information Section */}
            <div className="card p-4 mb-4 shadow-sm">
              <div className="d-flex justify-content-between align-items-center">
                <h3 className="mb-3">INFORMATION</h3>
                <button
                  className="btn btn-outline-primary"
                  onClick={handleEditToggle}
                >
                  {isEditing ? "Save" : "Edit"}
                </button>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <p>
                    <strong>Phone No:</strong> {user.phone}
                  </p>
                  <p>
                    <strong>Age:</strong> {user.age}
                  </p>
                  <p>
                    <strong>District:</strong> {user.district}
                  </p>
                </div>
                <div className="col-md-6">
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>State:</strong> {user.state}
                  </p>
                  <p>
                    <strong>Address:</strong> {user.address}
                  </p>
                </div>
              </div>

              {/* Editable Fields */}
              <div className="row">
                <div className="col-md-6">
                  <p>
                    <strong>Bio:</strong>{" "}
                    {isEditing ? (
                      <textarea
                        className="form-control"
                        name="bio"
                        value={editedUser.bio}
                        onChange={handleChange}
                      />
                    ) : (
                      user.bio
                    )}
                  </p>

                  <p>
                    <strong>Farmer Land (Hectares):</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="landSize"
                        value={editedUser.landSize}
                        onChange={handleChange}
                      />
                    ) : (
                      user.landSize
                    )}
                  </p>
                </div>
                <div className="col-md-6">
                  <p>
                    <strong>Type of Cultivation:</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="cultivationType"
                        value={editedUser.cultivationType}
                        onChange={handleChange}
                      />
                    ) : (
                      user.cultivationType
                    )}
                  </p>

                  <p>
                    <strong>Type of Soil:</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="soilType"
                        value={editedUser.soilType}
                        onChange={handleChange}
                      />
                    ) : (
                      user.soilType
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Activity Section */}
            <div className="card p-4 mb-4 shadow-sm">
              <h3 className="mb-3">YOUR ACTIVITY</h3>
              <h5>Which fertilizer is produced in summer?</h5>
              <p>
                <strong>Ans:</strong> Slow-Release Fertilizer is better in
                summer.
              </p>
              <button className="btn btn-outline-success">Ask Problem?</button>
            </div>

            {/* Social Media Section */}
            <div className="card p-4 shadow-sm">
              <h3 className="mb-3">SOCIAL MEDIA</h3>
              <div className="d-flex gap-3">
                <a href="/facebook" className="btn btn-outline-primary">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="/twitter" className="btn btn-outline-info">
                  <i className="bi bi-twitter"></i>
                </a>
                <a href="/insta" className="btn btn-outline-danger">
                  <i className="bi bi-instagram"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
