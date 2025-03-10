import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/search?query=${searchQuery}`
      );
      const data = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 20px",
        background: "#007f1b",
        color: "#fff",
      }}
    >
      <h2>AgroMitras</h2>

      <div>
        <input
          type="text"
          placeholder="Search users or posts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {searchResults.length > 0 && (
       
        <div
  className="position-absolute bg-white text-dark border rounded shadow-lg"
  style={{
    width: "320px",
    top: "50px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 1050,
  }}
>
  {/* Search Input */}
  <div className="p-2 border-bottom">
    <input
      type="text"
      className="form-control form-control-lg"
      placeholder="Search..."
    />
  </div>

  {/* Search Results */}
  <ul className="list-group list-group-flush">
    {searchResults.length > 0 ? (
      searchResults.map((result, index) => (
        <li key={index} className="list-group-item d-flex align-items-center">
          <div className="me-2">
            {result.type === "user" ? (
              <i className="bi bi-person-circle text-primary fs-5"></i> // Bootstrap icon for user
            ) : (
              <i className="bi bi-file-text text-success fs-5"></i> // Bootstrap icon for posts
            )}
          </div>
          <div>
            {result.type === "user" ? (
              <Link
                to={`/profile/${result.id}`}
                className="text-primary fw-bold text-decoration-none"
              >
                {result.name} <span className="text-muted">({result.district})</span>
              </Link>
            ) : (
              <Link
                to={`/post/${result.id}`}
                className="text-success fw-bold text-decoration-none"
              >
                {result.title}
              </Link>
            )}
          </div>
        </li>
      ))
    ) : (
      <li className="list-group-item text-muted text-center">No results found</li>
    )}
  </ul>
</div>

      )}

      <div>
        {token ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
