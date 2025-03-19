import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const addGoogleTranslateScript = () => {
      if (!document.getElementById("google-translate-script")) {
        const script = document.createElement("script");
        script.id = "google-translate-script";
        script.src =
          "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      }

      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          { pageLanguage: "en", autoDisplay: false },
          "google_translate_element"
        );
      };
    };

    addGoogleTranslateScript();
  }, []);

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
    <nav className="navbar navbar-expand-lg navbar-dark bg-success px-3">
      <h2 className="text-light fw-bold">AgroHelp</h2>

      {/* Search Bar */}
      <div className="d-flex position-relative mx-3">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search users or posts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="btn btn-light" onClick={handleSearch}>
          Search
        </button>

        {/* Search Results Dropdown */}
        {searchResults.length > 0 && (
          <div
            className="position-absolute bg-white text-dark border rounded shadow p-2"
            style={{
              width: "300px",
              top: "45px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: "1000",
            }}
          >
            <ul className="list-unstyled m-0">
              {searchResults.map((result, index) => (
                <li key={index} className="p-2 border-bottom">
                  {result.type === "user" ? (
                    <Link
                      className="text-dark text-decoration-none"
                      to={`/profile/${result.id}`}
                    >
                      {result.name} ({result.district})
                    </Link>
                  ) : (
                    <Link
                      className="text-dark text-decoration-none"
                      to={`/post/${result.id}`}
                    >
                      {result.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Google Translate Widget */}
      <div id="google_translate_element" className="mx-3"></div>

      {/* Login / Logout Section */}
      <div className="ms-3">
        {token ? (
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <>
            <Link className="btn btn-outline-light me-2" to="/login">
              Login
            </Link>
            <Link className="btn btn-warning" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
