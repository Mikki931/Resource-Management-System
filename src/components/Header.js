import React from "react";
import { Link } from "react-router-dom";
import logo from "./logo.png";

const Header = ({ user }) => {
  const isAdmin = user?.role === "admin";

  return (
    <nav className="header">
      <Link to="/" className="logo-link">
        <img src={logo} alt="logo" className="logo-img" />
      </Link>
      <div className="header-right">
        {user && (
          <span className="header-link">
            {isAdmin ? "Admin" : "User"}: {user.email}
          </span>
        )}
        <Link to="/profile" className="header-link">
          Profile
        </Link>
        {isAdmin && (
          <Link to="/settings" className="header-link">
            Settings
          </Link>
        )}
        <Link to="/login" className="header-link">
          Logout
        </Link>
      </div>
    </nav>
  );
};

export default Header;
