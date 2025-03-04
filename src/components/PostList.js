import React, { useState, useEffect } from "react";
import "../styles/postlist.css";
const PostList = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/posts");
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error("Fetch posts error:", error);
    }
  };

  return (
    <div className="post-list">
      {posts.map((post) => (
        <div key={post.id} className="post">
          <h3>{post.title}</h3>
          <p>{post.description}</p>
          {post.image_path && (
            <img
              src={`http://localhost:5000/${post.image_path}`}
              alt="Post"
              className="post-image"
            />
          )}
          <small>
            Posted by {post.username} on{" "}
            {new Date(post.created_at).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
};

export default PostList;
