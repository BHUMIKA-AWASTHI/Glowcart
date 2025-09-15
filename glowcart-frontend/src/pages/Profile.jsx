import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h2>You are not logged in</h2>
          <Link to="/login" className="btn">Login</Link>
          <Link to="/register" className="btn ghost" style={{ marginTop: "10px" }}>
            Sign Up
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>My Profile</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
    </div>
  );
}
