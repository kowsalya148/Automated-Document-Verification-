import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Login.css";
import userIcon from "../assets/user.png";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: ""
  });

  const navigate = useNavigate();

  const showToast = (message, type) => {
    setToast({ show: true, message, type });

    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 3000);
  };

  const handleLogin = async () => {

    const cleanedUsername = username.trim();

    /* ================= ADMIN LOGIN ================= */
    if (cleanedUsername === "AD123456" && password === "2004-08-14") {
      localStorage.setItem("role", "admin");

      showToast("Login Successful", "success");

      setTimeout(() => {
        navigate("/admin");
      }, 1200);

      return;
    }

    /* ================= USERNAME VALIDATION ================= */
    const usernamePattern = /^[A-Za-z]{2}[0-9]{6}$/;

    if (!usernamePattern.test(cleanedUsername)) {
      showToast("Username must be 2 letters + 6 numbers (Eg: BP240510)", "error");
      return;
    }

    try {
      /* ================= USER LOGIN ================= */
      const res = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: cleanedUsername,
          password: password
        })
      });

      const data = await res.json();

      if (data.success) {

        localStorage.setItem("role", "user");
        localStorage.setItem("username", cleanedUsername);

        showToast("Login Successful", "success");

        setTimeout(() => {
          navigate("/upload");
        }, 1200);

      } else {
        showToast("Invalid Username or Password", "error");
      }

    } catch (error) {
      console.error(error);
      showToast("Server error. Try again later.", "error");
    }
  };

  return (
    <>
      <Header />

      {/* NAVBAR */}
      <div className="navbar">
        <a href="/">Home</a>
        <a href="/login">Registration / Login</a>
      </div>

      {/* TOAST MESSAGE */}
      {toast.show && (
        <div className={`login-toast ${toast.type}`}>
          {toast.type === "success" ? "✔ " : "✖ "} {toast.message}
        </div>
      )}

      <div className="login-page">
        <div className="login-card">

          <img src={userIcon} alt="User" className="login-icon" />

          <label>Username</label>
          <input
            type="text"
            placeholder="Register No / Admin"
            value={username}
            onChange={(e) => {
              let value = e.target.value.toUpperCase();

              // allow only 2 letters + 6 numbers
              if (/^[A-Za-z]{0,2}[0-9]{0,6}$/.test(value)) {
                setUsername(value);
              }
            }}
            maxLength={8}
          />

          <label>Password</label>
          <input
            type="date"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>SIGN IN</button>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Login;