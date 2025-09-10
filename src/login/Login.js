import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate(); // ✅ Initialize

  async function onSubmit(e) {
    console.log(email, "email");
    console.log(password, "password");

    e.preventDefault();
    if (!email || !password) {
      setErr("Please fill all fields");
      return;
    }
    setErr("");

    try {
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      console.log(data, "thisIsData");
      if (!res.ok) {
        setErr(data.message || "Login failed");
        return;
      }

      // ✅ Save token in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ Redirect based on role
      if (data.user.role === "superAdmin") navigate("/super-admin");
      else if (data.user.role === "owner") navigate("/owner-dashboard");
      else if (data.user.role === "manager") navigate("/manager-dashboard");
      else if (data.user.role === "tl") navigate("/tl-dashboard");
      else navigate("/employee-dashboard");
    } catch (err) {
      setErr("Something went wrong. Try again.");
    }
  }

  return (
    <div className="app-container">
      <form onSubmit={onSubmit} className="login-card">
        {/* Header */}
        <div className="header">
          <h2>Welcome Back 👋</h2>
          <p>Sign in to your account</p>
        </div>

        {/* Inputs */}
        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Login Button */}
        <button type="submit" className="btn btn-primary">
          Sign In
        </button>

        {/* Error */}
        {err && <p className="error-message">{err}</p>}

        {/* Divider */}
        <div className="divider">
          <span>or</span>
        </div>

        {/* Register Company Button */}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/register-company")} // ✅ Navigate
        >
          + Register Company
        </button>

        {/* Footer */}
        <div className="footer">
          <p>
            Forgot your password? <a href="#">Reset here</a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
