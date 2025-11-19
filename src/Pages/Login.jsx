import React, { useState } from "react";
import "./Login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({ email: "", password: "" });

  const validate = () => {
    let newErrors = { email: "", password: "" };
    let valid = true;

    if (!email.trim()) {
      newErrors.email = "Email is required.";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email.";
      valid = false;
    }

    if (!password.trim()) {
      newErrors.password = "Password is required.";
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = "Minimum 6 characters.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleLogin = () => {
    if (!validate()) return;

    alert("Login successful!");
  };

  return (
    <div className="login-page">

      <div className="left-section">
        <div className="quote-card">
          <h3 className="quote-tag">MOTIVATION</h3>
          <h1 className="quote-text">
            Get <br /> Everything <br /> You Want
          </h1>
          <p className="quote-desc">
            Success comes from discipline, consistency & belief.
          </p>
        </div>
      </div>

      <div className="right-section">
        <div className="login-card">

          <h2 className="login-title">Welcome Back</h2>
          <p className="login-subtitle">Let’s get you signed in!</p>

        
          <div className="floating-input">
            <input
              type="email"
              className={errors.email ? "error" : ""}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label>Email Address</label>
          </div>
          {errors.email && <p className="error-msg">{errors.email}</p>}

         
          <div className="floating-input password">
            <input
              type={showPassword ? "text" : "password"}
              className={errors.password ? "error" : ""}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label>Password</label>

            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          {errors.password && <p className="error-msg">{errors.password}</p>}

          <div className="login-options">
            <label><input type="checkbox" /> Remember me</label>
            <a href="#" className="forgot-link">Forgot Password?</a>
          </div>

          <button className="btn-login" onClick={handleLogin}>
            Sign In
          </button>

          <p className="signup-msg">
            Don’t have an account? <span>Sign Up</span>
          </p>

        </div>
      </div>

    </div>
  );
};

export default Login;
