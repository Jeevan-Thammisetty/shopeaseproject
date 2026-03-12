import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/AdminNavbar.css";

const AdminNavbar = () => {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/userlogin");
  };

  return (
    <nav className="admin-navbar">

      <div className="admin-logo">
        ShopEase Admin
      </div>

      <div className="admin-links">

        <Link to="/admin/categories" className="admin-link">
          Categories
        </Link>

        <Link to="/admin/users" className="admin-link">
          Users
        </Link>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>

      </div>

    </nav>
  );
};

export default AdminNavbar;