import React, { useState } from "react";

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
    <form onSubmit={handleSubmit} className="post-form">
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
      ></textarea>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      <button type="submit">Post</button>
    </form>
  );
};

export default PostForm;
