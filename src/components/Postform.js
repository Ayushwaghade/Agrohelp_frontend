import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const PostForm = ({ onPostCreated }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submissionData = new FormData();
    submissionData.append("title", formData.title);
    submissionData.append("description", formData.description);
    if (formData.image) {
      submissionData.append("image", formData.image);
    }

    try {
      const response = await fetch("http://localhost:5000/api/posts", {
        method: "POST",
        body: submissionData, // No need for headers when using FormData
      });

      const textResponse = await response.text(); // Get raw response first
      console.log("Raw response:", textResponse);

      const data = JSON.parse(textResponse); // Now parse JSON
      if (!response.ok) throw new Error(data.message || "Post failed");

      alert("Post created successfully!");
      onPostCreated(); // Refresh the post list
    } catch (error) {
      console.error("Post error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-center">Create a Post</h5>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                name="title"
                className="form-control"
                placeholder="Title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <textarea
                name="description"
                className="form-control"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <div className="mb-3">
              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={handleImageChange}
              />
            </div>
            <button type="submit" className="btn btn-success w-100">
              Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostForm;
