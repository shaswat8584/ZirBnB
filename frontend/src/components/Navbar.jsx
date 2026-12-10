import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    navigate(q ? `/listings?q=${encodeURIComponent(q)}` : "/listings");
  };

  const handleLogout = async () => {
    try {
      await api.get("/auth/logout");
    } finally {
      logout();
      navigate("/listings");
    }
  };

  return (
    <nav className="navbar navbar-expand-md navbar-light bg-body-tertiary border-bottom sticky-top">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/listings">
          <i className="fa-regular fa-compass"></i>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        {/* left */}
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <Link className="nav-link" to="/listings">
              Explore
            </Link>
          </div>
          {/* center */}
          <div className="navbar-nav ms-auto">
            <form className="d-flex" role="search" onSubmit={handleSearch}>
              <input
                className="form-control me-2 search-input"
                type="search"
                placeholder="Search"
                aria-label="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="btn btn-search" type="submit">
                <i className="fa-solid fa-magnifying-glass"></i> Search
              </button>
            </form>
          </div>
          {/* right */}
          <div className="navbar-nav ms-auto align-items-md-center">
            <Link className="nav-link" to="/listings/new">
              Add Listing
            </Link>

            {currentUser ? (
              <>
                <span className="nav-link text-muted">
                  @{currentUser.username}
                </span>
                <button
                  type="button"
                  className="btn btn-link nav-link fw-bold"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <b>
                  <Link className="nav-link" to="/signup">
                    Signup
                  </Link>
                </b>

                <b>
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </b>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
