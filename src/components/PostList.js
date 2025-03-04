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
    // <div className="post-list"  >
    //   {posts.map((post) => (
    //     <div key={post.id} className="post card">
    //       <h3>{post.title}</h3>
    //       <p>{post.description}</p>
    //       {post.image_path && (
    //         <img
    //           src={`http://localhost:5000/${post.image_path}`}
    //           alt="Post"
    //           className="post-image"
    //         />
    //       )}
    //       <small>
    //         Posted by {post.username} on{" "}
    //         {new Date(post.created_at).toLocaleString()}
    //       </small>
    //     </div>
    //   ))}
    // </div>
    <div className="container mt-4">
      <div className="row">
        {posts.map((post) => (
          <div key={post.id} className="col-md-6 mb-4">
            <div className="card shadow-sm h-100">
              {post.image_path && (
                <img
                  src={`http://localhost:5000/${post.image_path}`}
                  alt="Post"
                  className="card-img-top"
                  style={{ maxHeight: "250px", objectFit: "cover" }}
                />
              )}
              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-text">{post.description}</p>
              </div>
              <div className="card-footer text-muted text-center">
                <small>
                  Posted by <strong>{post.username}</strong> on{" "}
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
