import React, { useState } from "react";
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Auth = ({ setIsLoggedIn }) => {

  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [signupData, setSignupData] = useState({
    full_name: "",
    email: "",
    password: "",
    phone: ""
  });

  /* ---------------- LOGIN INPUT CHANGE ---------------- */

  const handleLoginChange = (e) => {

    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });

  };

  /* ---------------- SIGNUP INPUT CHANGE ---------------- */

  const handleSignupChange = (e) => {

    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value
    });

  };

  /* ---------------- LOGIN API ---------------- */

  const handleLogin = async () => {

    try {

      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginData)
      });

      const data = await res.json();

      if (res.ok && data.token) {

        /* STORE LOGIN DATA */

        localStorage.setItem("token", data.token);
        localStorage.setItem("email", data.user.email);
        localStorage.setItem("role", data.user.role);
        localStorage.setItem("user", JSON.stringify(data.user));

        setIsLoggedIn(true);

        navigate("/");

      } else {

        alert(data.message || "Login failed");

      }

    } catch (error) {

      console.error(error);
      alert("Server error");

    }

  };

  /* ---------------- SIGNUP API ---------------- */

  const handleSignup = async () => {

    try {

      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(signupData)
      });

      const data = await res.json();

      if (res.ok) {

        alert("Signup successful! Please login.");
        setIsSignup(false);

        setSignupData({
          full_name: "",
          email: "",
          password: "",
          phone: ""
        });

      } else {

        alert(data.message || "Signup failed");

      }

    } catch (err) {

      console.log(err);
      alert("Signup failed");

    }

  };

  return (

    <div className="auth-container">

      <div className={`auth-box ${isSignup ? "active" : ""}`}>

        {/* ---------------- LOGIN FORM ---------------- */}

        <div className="form login-form">

          <h2>Welcome Back</h2>

          <div className="input-box">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={loginData.email}
              onChange={handleLoginChange}
              required
            />
          </div>

          <div className="input-box">

            <Lock size={18} />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter Password"
              value={loginData.password}
              onChange={handleLoginChange}
              required
            />

            <span
              className="eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>

          </div>

          <button className="btn" onClick={handleLogin}>
            Login
          </button>

          <p>
            Don't have an account?
            <span onClick={() => setIsSignup(true)}> Sign Up</span>
          </p>

        </div>

        {/* ---------------- SIGNUP FORM ---------------- */}

        <div className="form signup-form">

          <h2>Create Account</h2>

          <div className="input-box">
            <User size={18} />
            <input
              type="text"
              name="full_name"
              placeholder="Full Name"
              value={signupData.full_name}
              onChange={handleSignupChange}
              required
            />
          </div>

          <div className="input-box">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={signupData.email}
              onChange={handleSignupChange}
              required
            />
          </div>

          <div className="input-box">
            <Phone size={18} />
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={signupData.phone}
              onChange={handleSignupChange}
              required
            />
          </div>

          <div className="input-box">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={signupData.password}
              onChange={handleSignupChange}
              required
            />
          </div>

          <button className="btn" onClick={handleSignup}>
            Sign Up
          </button>

          <p>
            Already have an account?
            <span onClick={() => setIsSignup(false)}> Login</span>
          </p>

        </div>

        {/* ---------------- SLIDER PANEL ---------------- */}

        <div className="slider-panel">

          <h2>{isSignup ? "Welcome Back!" : "Hello Friend!"}</h2>

          <p>
            {isSignup
              ? "Login to continue your journey"
              : "Register and explore amazing events"}
          </p>

          <button
            className="switch-btn"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>

        </div>

      </div>

    </div>

  );

};

export default Auth;