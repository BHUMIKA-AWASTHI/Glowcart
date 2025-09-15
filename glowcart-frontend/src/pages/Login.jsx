import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      if (showOtp) {
        // OTP verify API call
        const res = await api.post("/auth/verify-otp", { email, otp });
        if (res.data.success) {
          await login(email, password); // fallback to password login
          navigate("/");
        }
      } else {
        // normal login
        await login(email, password);
        navigate("/");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const requestOtp = async () => {
    try {
      await api.post("/auth/send-otp", { email });
      setShowOtp(true);
      alert("OTP sent to your email/phone!");
    } catch (err) {
      alert("Failed to send OTP");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {!showOtp && (
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        )}

        {showOtp && (
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
        )}

        <button className="btn" type="submit">
          {showOtp ? "Verify OTP & Login" : "Login"}
        </button>

        <button
          type="button"
          className="btn ghost"
          style={{ marginTop: "10px" }}
          onClick={requestOtp}
        >
          Login with OTP
        </button>

        <p style={{ marginTop: "10px" }}>
          Don’t have an account? <Link to="/register">Signup</Link>
        </p>
      </form>
    </div>
  );
}
