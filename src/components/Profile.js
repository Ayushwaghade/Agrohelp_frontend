import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/profile.css";
import defaultProfilePic from "../assets/farmer-image.jpg";

const Profile = () => {
  const { userId } = useParams();
  const loggedInUserId = localStorage.getItem("user_id"); // Get the logged-in user ID
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [userLevel, setUserLevel] = useState(null);
  const [userPoints, setUserPoints] = useState(null);

  useEffect(() => {
    if (!userId) {
      console.error("No user ID provided");
      return;
    }

    Promise.all([
      axios.get(`http://localhost:5000/api/profile/${userId}`),
      axios.get(`http://localhost:5000/api/user-level/${userId}`),
    ])
      .then(([profileResponse, levelResponse]) => {
        setUser(profileResponse.data);
        setEditedUser(profileResponse.data);
        setPreviewImage(
          profileResponse.data.profile_image || defaultProfilePic
        );

        setUserLevel(levelResponse.data.level);
        setUserPoints(levelResponse.data.points);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, [userId]);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);

    if (isEditing) {
      const formData = new FormData();
      formData.append("name", editedUser.name);
      formData.append("phone", editedUser.phone);
      formData.append("address", editedUser.address);
      formData.append("district", editedUser.district);
      formData.append("state", editedUser.state);
      formData.append("age", editedUser.age);
      formData.append("bio", editedUser.bio);
      formData.append("land_size", editedUser.land_size);
      formData.append("cultivation_type", editedUser.cultivation_type);
      formData.append("soil_type", editedUser.soil_type);
      if (selectedImage) {
        formData.append("profile_image", selectedImage);
      }

      axios
        .put(`http://localhost:5000/api/profile/${userId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then(() => {
          setUser({ ...editedUser, profile_image: previewImage });
        })
        .catch((error) => console.error("Error updating profile:", error));
    }
  };

  const handleChange = (e) => {
    setEditedUser({ ...editedUser, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewImage(URL.createObjectURL(file)); // Show preview
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <>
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

      <div className="container mt-4">
        <div className="row profile-wrapper">
          <div
            className="col-md-3 profile-sidebar"
            style={{ backgroundColor: "#c2deba" }}
          >
            <div className="profile-pic-container">
              <img
                src={defaultProfilePic}
                alt="Profile"
                className="profile-pic"
              />
              {/* <img
                src={user.profile_image ? user.profile_image : { previewImage }}
                alt="Profile"
                className="profile-pic"
              /> */}

              {isEditing && (
                <input
                  type="file"
                  accept="image/*"
                  className="form-control mt-2"
                  onChange={handleImageChange}
                />
              )}
            </div>

            <h4 className="profile-title">
              {isEditing ? (
                <input
                  type="text"
                  className="form-control text-center"
                  name="name"
                  value={editedUser.name || ""}
                  onChange={handleChange}
                />
              ) : (
                user.name
              )}
            </h4>
            <p className="profile-role">{user.role}</p>

            {/* Level Display */}
            <p className="profile-level">Level {userLevel || 1}</p>

            {/* XP Progress Bar */}
            <div className="progress" style={{ height: "10px" }}>
              <div
                className="progress-bar bg-success"
                role="progressbar"
                style={{ width: `${userPoints % 100}%` }} // XP bar based on max 100 XP per level
                aria-valuenow={userPoints % 100}
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>
            <p className="text-muted small">XP: {userPoints % 100} / 100</p>
            {loggedInUserId === userId && (
              <button
                className="btn btn-outline-primary mt-3"
                onClick={handleEditToggle}
              >
                {isEditing ? "Save Profile" : "Edit Profile"}
              </button>
            )}
          </div>

          <div className="col-md-9 profile-main">
            <div className="card p-4 mb-4 shadow-sm">
              <h3>INFORMATION</h3>

              <div className="row">
                <div className="col-md-6">
                  <p>
                    <strong>Phone No:</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="phone"
                        value={editedUser.phone || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      user.phone
                    )}
                  </p>
                  <p>
                    <strong>Age:</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="age"
                        value={editedUser.age || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      user.age
                    )}
                  </p>
                  <p>
                    <strong>District:</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="district"
                        value={editedUser.district || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      user.district
                    )}
                  </p>
                  <p>
                    <strong>State:</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="state"
                        value={editedUser.state || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      user.state
                    )}
                  </p>
                </div>

                <div className="col-md-6">
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>Address:</strong>{" "}
                    {isEditing ? (
                      <textarea
                        className="form-control"
                        name="address"
                        value={editedUser.address || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      user.address
                    )}
                  </p>
                  <p>
                    <strong>Bio:</strong>{" "}
                    {isEditing ? (
                      <textarea
                        className="form-control"
                        name="bio"
                        value={editedUser.bio || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      user.bio || "No bio available"
                    )}
                  </p>
                </div>
              </div>
            </div>
            {/* Farming Details */}
            <div className="card p-4 mb-4 shadow-sm">
              <h3>Farming Details</h3>
              <div className="row">
                <div className="col-md-6">
                  <p>
                    <strong>Land Size:</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="land_size"
                        value={editedUser.land_size || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      user.land_size || "Not provided"
                    )}
                  </p>
                  <p>
                    <strong>Cultivation Type:</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="cultivation_type"
                        value={editedUser.cultivation_type || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      user.cultivation_type || "Not provided"
                    )}
                  </p>
                </div>
                <div className="col-md-6">
                  <p>
                    <strong>Soil Type:</strong>{" "}
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="soil_type"
                        value={editedUser.soil_type || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      user.soil_type || "Not provided"
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Section */}
          <div className="card p-4 mb-4 shadow-sm">
            <h3>Your Activity</h3>
            <p>Ask questions and share farming knowledge!</p>
            <button className="btn btn-outline-success">Ask a Question</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
