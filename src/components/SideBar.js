import React from "react";
import { Link } from "react-router-dom";

export default function SideBar({ user }) {
  const isAdmin = user?.role === "admin";

  return (
    <div className="sidebar">
      <h2 className="logo">ResourceHub</h2>

      <ul className="menu">
        <li>
          <Link to="/dashboard">{isAdmin ? "Admin Dashboard" : "Dashboard"}</Link>
        </li>
        <li>
          <Link to="/resources">Resources</Link>
        </li>
        <li>
          <Link to="/bookings">{isAdmin ? "Manage Bookings" : "My Bookings"}</Link>
        </li>
        <li>
          <Link to="/maintenance">Maintenance</Link>
        </li>
        {isAdmin && (
          <>
            <li>
              <Link to="/manufacture">Manufacture</Link>
            </li>
            <li>
              <Link to="/users">Users</Link>
            </li>
            <li>
              <Link to="/settings">Settings</Link>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}
