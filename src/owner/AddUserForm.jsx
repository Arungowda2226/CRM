import { useState, useEffect } from "react";
import "./AddUserForm.css";

function AddUserForm({ onUserAdded }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("employee"); // default
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");
  const [token, setToken] = useState(""); // ✅ useState, not useEffect

  // ✅ load token from localStorage when component mounts
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) setToken(storedToken);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    setSuccess("");

    if (!name || !email) {
      setErr("Name and Email are required");
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          email,
          role,
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");

      setSuccess("✅ User created successfully!");
      setName("");
      setEmail("");
      setRole("employee");
      setPassword("");

      if (onUserAdded) onUserAdded(data); // optional callback for parent
    } catch (error) {
      setErr(error.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="add-user-card">
      <h3>Add New User</h3>

      {/* Name */}
      <div className="input-group">
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* Email */}
      <div className="input-group">
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Role */}
      <div className="input-group">
        <label>Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="employee">Employee</option>
          <option value="tl">Team Lead</option>
          <option value="manager">Manager</option>
        </select>
      </div>

      {/* Password (optional) */}
      <div className="input-group">
        <label>Password (optional)</label>
        <input
          type="password"
          placeholder="Leave blank = Pass@123"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {/* Submit */}
      <button type="submit" className="btn btn-primary">
        Create User
      </button>

      {/* Messages */}
      {err && <p className="error-message">{err}</p>}
      {success && <p className="success-message">{success}</p>}
    </form>
  );
}

export default AddUserForm;
