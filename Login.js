import { useState } from "react";
import AdminDashboard from "./AdminDashboard";
import StudentDashboard from "./StudentDashboard";
import Register from "./Register";

function Login() {
    const [role, setRole] = useState("");
    const [page, setPage] = useState("login");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleLogin = async () => {
        if (!role) {
            setError("⚠️ Please select a role");
            return;
        }

        setError("");

        // ================= STUDENT LOGIN =================
        if (role === "student") {
            try {
                const response = await fetch("http://localhost:5000/api/students/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (response.ok && data.student) {
                    // ✅ Save full student object with _id
                    localStorage.setItem("student", JSON.stringify(data.student));
                    console.log("Student saved:", data.student); // Debug log
                    setPage("student-dashboard");
                } else {
                    setError(data.message || "Login failed");
                }
            } catch (err) {
                console.error("Login error:", err);
                setError("Something went wrong. Please try again.");
            }
        }

        // ================= ADMIN LOGIN =================
        if (role === "admin") {
            if (email === "admin" && password === "Admin@123") {
                // ✅ Save admin object consistently
                localStorage.setItem("admin", JSON.stringify({ email }));
                setPage("admin-dashboard");
            } else {
                setError("Invalid admin credentials");
            }
        }
    };

    // ================= PAGE ROUTING =================
    if (page === "register") {
        return <Register setPage={setPage} />;
    }

    if (page === "student-dashboard") {
        return (
            <div className="main-bg">
                <StudentDashboard />
            </div>
        );
    }

    if (page === "admin-dashboard") {
        return (
            <div className="main-bg">
                <AdminDashboard />
            </div>
        );
    }

    // ================= LOGIN UI =================
    return (
        <div
            style={{
                height: "100vh",
                backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
        >
            <div
                style={{
                    background: "rgba(255,255,255,0.95)",
                    padding: "40px",
                    borderRadius: "12px",
                    textAlign: "center",
                    width: "320px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
                }}
            >
                <h2>Login</h2>

                <select
                    value={role}
                    onChange={(e) => {
                        setRole(e.target.value);
                        setError("");
                    }}
                    style={{ width: "100%", padding: "10px", marginTop: "10px" }}
                >
                    <option value="">Select Role</option>
                    <option value="student">Student</option>
                    <option value="admin">Admin</option>
                </select>

                {error && (
                    <p style={{ color: "red", marginTop: "10px" }}>
                        {error}
                    </p>
                )}

                <input
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                    style={inputStyle}
                />

                <button onClick={handleLogin} style={buttonStyle}>
                    Login
                </button>

                <button onClick={() => setPage("register")} style={linkButton}>
                    New Student? Register Here
                </button>
            </div>
        </div>
    );
}

// ✅ Styles
const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc"
};

const buttonStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
};

const linkButton = {
    marginTop: "10px",
    background: "transparent",
    border: "none",
    color: "#3b82f6",
    cursor: "pointer"
};

export default Login;