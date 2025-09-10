import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OwnerDashboard.css";   // ✅ import css

function OwnerDashboard() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");

        async function fetchUsers() {
            try {
                const res = await fetch("http://localhost:4000/api/users", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await res.json();
                if (res.ok) setUsers(data);
            } catch (err) {
                console.error("Error fetching users", err);
            }
        }

        fetchUsers();
    }, []);

    return (
        <div className="dashboard-container">
            <div className="header-container">
                <h2>Owner Dashboard</h2>
                <button className="logout-btn" onClick={() => {
                    localStorage.clear();
                    navigate("/");  // ✅ Redirect to login on logout
                }}>
                    Logout
                </button>
            </div>
            
            <div className="btn-container">
                <button
                    className="logout-btn"
                    onClick={() => navigate("/owner/add-user")}
                >
                    + Add User
                </button>
            </div>
            <h3>Users in Your Company</h3>
            {users.length === 0 ? (
                <p>No users found.</p>
            ) : (
                <table className="user-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u._id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>{u.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default OwnerDashboard;
