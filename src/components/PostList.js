import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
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
    <div className="container mt-4">
      <div className="row flex-column align-items-center">
        {posts.map((post) => (
          <div key={post.id} className="col-md-8 mb-4 w-100">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">
                  <Link
                    to={`/post/${post.id}`}
                    className="text-decoration-none"
                  >
                    {post.title}
                  </Link>
                </h5>
                <p className="card-text">{post.description}</p>
                {post.image_path && (
                  <img
                    src={`http://localhost:5000/${post.image_path}`}
                    alt="Post"
                    className="img-fluid rounded mb-3 w-90"
                  />
                )}
                <small className="text-muted d-block">
                  Posted by {post.username} on{" "}
                  {new Date(post.created_at).toLocaleString()}
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;
