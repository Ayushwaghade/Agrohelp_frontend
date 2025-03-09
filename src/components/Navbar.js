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
      <h2>AgroHelp</h2>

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
          style={{
            position: "absolute",
            background: "#fff",
            color: "#000",
            width: "300px",
            top: "50px",
            left: "50%",
            transform: "translateX(-50%)",
            border: "1px solid #ccc",
            borderRadius: "5px",
            padding: "10px",
          }}
        >
          <ul>
            {searchResults.map((result, index) => (
              <li key={index}>
                {result.type === "user" ? (
                  <Link to={`/profile/${result.id}`}>
                    {result.name} ({result.district})
                  </Link>
                ) : (
                  <Link to={`/post/${result.id}`}>{result.title}</Link>
                )}
              </li>
            ))}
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
