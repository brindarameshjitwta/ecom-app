import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup
} from "firebase/auth";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

const handleLogin = async () => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    console.log(auth.currentUser);
    toast.success("Login successful 🚀", { position: "top-right" });
    navigate("/home"); // redirect to homepage after login
  } catch (error) {
    toast.error(error.message, { position: "top-right" });
  }
};



  const handleSignup = async () => {
    if (password !== confirmPassword) {
      toast.error("Passwords do not match ❌", { position: "top-right" });
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      console.log(auth.currentUser);
      toast.success("Signup successful 🎉", { position: "top-right" });
      navigate("/home");
    } catch (error) {
      toast.error(error.message, { position: "top-right" });
    }
  };

const handleGoogleLogin = async () => {
  try {
    await signInWithPopup(auth, googleProvider);
    console.log(auth.currentUser);
    toast.success("Logged in with Google ✅", { position: "top-right" });
    navigate("/home"); // redirect to homepage after login
  } catch (error) {
    toast.error(error.message, { position: "top-right" });
  }
};
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !confirmPassword)) {
      toast.error("Please fill all required fields ❌", { position: "top-right" });
      return;
    }
    if (isLogin) handleLogin();
    else handleSignup();
  };

  return (
    <div className="login-container">
      {/* Only ONE ToastContainer */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        style={{ zIndex: 9999 }}
      />

      <div className="login-left">
        <h1>ShopEase</h1>
        <p>Your favorite products, one click away.</p>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2 className="login-title">
            {isLogin ? "Welcome Back 👋" : "Create Account 🎉"}
          </h2>
          <p className="login-subtitle">
            {isLogin
              ? "Sign in to continue shopping"
              : "Sign up to get started"}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {!isLogin && (
              <div className="input-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            )}

            <button type="submit" className="login-btn">
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>

          <button className="google-btn" onClick={handleGoogleLogin}>
            <img
              src="https://storage.googleapis.com/libraries-lib-production/images/GoogleLogo-canvas-404-300px.original.png"
              alt="Google logo"
            />
            Continue with Google
          </button>

          <p className="signup-text">
            {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "Sign Up" : "Login"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
