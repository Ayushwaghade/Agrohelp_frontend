import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const PostDetail = () => {
  const { id } = useParams(); // Get post ID from URL
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [userId, setUserId] = useState(null);

  // Fetch userId from localStorage on mount
  useEffect(() => {
    const storedUserId = localStorage.getItem("user_id");
    if (storedUserId) {
      setUserId(parseInt(storedUserId)); // Convert string to number
    }
  }, []);

  // Fetch post details and comments
  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/posts/${id}`);
      if (!response.ok) throw new Error("Post not found");
      const data = await response.json();
      setPost(data.post);
      setComments(data.comments); // ✅ Ensure comments are properly set
    } catch (error) {
      console.error("Fetch post error:", error);
    }
  };

  // ✅ Allow all users except the post owner to comment
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || userId == null) return; // ✅ Allow all users to comment

    try {
      const response = await fetch("http://localhost:5000/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          post_id: id,
          user_id: userId,
          comment_text: newComment,
        }),
      });

      if (!response.ok) throw new Error("Failed to post comment");

      setNewComment("");
      fetchPost(); // Refresh comments after adding a new one
    } catch (error) {
      console.error("Post comment error:", error);
    }
  };

  // ✅ Handle upvotes & increase comment owner’s points
  const handleVote = async (commentId, type, commentOwnerId) => {
    console.log("Voting Data:", { commentId, userId, type, commentOwnerId }); // ✅ Debugging

    try {
      const response = await fetch("http://localhost:5000/api/comments/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          comment_id: commentId,
          user_id: userId,
          vote_type: type,
          comment_owner_id: commentOwnerId, // ✅ Make sure this is sent
        }),
      });

      const data = await response.json();
      console.log("Vote Response:", data); // ✅ Debugging

      if (!response.ok) throw new Error(data.message);

      // Update UI after voting
      setComments((prevComments) =>
        prevComments.map((comment) =>
          comment.id === commentId
            ? {
                ...comment,
                upvotes:
                  type === "upvote" ? comment.upvotes + 1 : comment.upvotes,
                downvotes:
                  type === "downvote"
                    ? comment.downvotes + 1
                    : comment.downvotes,
              }
            : comment
        )
      );
    } catch (error) {
      console.error("Vote error:", error);
    }
  };

  if (!post) return <p>Loading post...</p>;

  return (
    <div className="post-detail">
      <h2>{post.title}</h2>
      <p>{post.description}</p>
      {post.image_path && (
        <img src={`http://localhost:5000/${post.image_path}`} alt="Post" />
      )}
      <small>Posted on {new Date(post.created_at).toLocaleString()}</small>

      <h3>Comments</h3>
      {comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        <ul>
          {comments.map((comment) => (
            <li key={comment.id}>
              <strong>User {comment.user_id}:</strong> {comment.content}
              <div>
                <button
                  onClick={() =>
                    handleVote(comment.id, "upvote", comment.user_id)
                  }
                  disabled={comment.user_id === userId} // ✅ Prevent self-voting
                >
                  👍 {comment.upvotes}
                </button>
                <button
                  onClick={() =>
                    handleVote(comment.id, "downvote", comment.user_id)
                  }
                  disabled={comment.user_id === userId} // ✅ Prevent self-voting
                >
                  👎 {comment.downvotes}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {userId !== null && ( // ✅ Allow all users except null
        <form onSubmit={handleCommentSubmit}>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            required
          />
          <button type="submit">Post Comment</button>
        </form>
      )}
    </div>
  );
};

export default PostDetail;
