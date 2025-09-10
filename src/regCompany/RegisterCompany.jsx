import { useState } from "react";
import axios from "axios";
import "./RegisterCompany.css";

function RegisterCompany() {
  const [companyName, setCompanyName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (!companyName || !ownerName || !email || !password) {
      setErr("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setErr("");
      setMsg("");

      const res = await axios.post("http://localhost:4000/api/auth/register-company", {
        companyName,
        ownerName,
        email,
        password,
      });

      setMsg("🎉 Company registered successfully! You can now log in.");
      setCompanyName("");
      setOwnerName("");
      setEmail("");
      setPassword("");

      // Optionally auto-redirect after 2s
      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);

    } catch (error) {
      console.error(error);
      setErr(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <form onSubmit={onSubmit} className="register-card">
        {/* Header */}
        <div className="header">
          <h2>Register Your Company 🏢</h2>
          <p>Create a new account as company owner</p>
        </div>

        {/* Inputs */}
        <div className="input-group">
          <label>Company Name</label>
          <input
            type="text"
            placeholder="Enter company name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Owner Name</label>
          <input
            type="text"
            placeholder="Enter owner name"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
          />
        </div>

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
            placeholder="Enter a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Register Button */}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Registering..." : "Register Company"}
        </button>

        {/* Error / Success */}
        {err && <p className="error-message">{err}</p>}
        {msg && <p className="success-message">{msg}</p>}

        {/* Footer */}
        <div className="footer">
          <p>
            Already have an account?{" "}
            <a href="/login">Login here</a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default RegisterCompany;
