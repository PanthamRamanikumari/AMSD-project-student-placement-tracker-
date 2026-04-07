import { useState } from "react";

function Register({ setPage }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [cgpa, setCgpa] = useState("");
    const [course, setCourse] = useState("");

    const handleRegister = async () => {
        const response = await fetch("http://localhost:5000/api/students/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password, cgpa, course })
        });

        const data = await response.json();

        if (response.ok) {
            alert("✅ Registration Successful");
            setPage("login");
        } else {
            alert(data.message);
        }
    };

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
                    width: "350px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
                    textAlign: "center"
                }}
            >
                <h2 style={{ marginBottom: "20px" }}>Student Registration</h2>

                <input
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={inputStyle}
                />

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={inputStyle}
                />

                <input
                    placeholder="CGPA"
                    value={cgpa}
                    onChange={(e) => setCgpa(e.target.value)}
                    style={inputStyle}
                />

                <input
                    placeholder="Course (e.g., CSE)"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    style={inputStyle}
                />

                <button onClick={handleRegister} style={buttonStyle}>
                    Register
                </button>

                <p style={{ marginTop: "15px" }}>
                    Already have an account?
                </p>

                <button
                    onClick={() => setPage("login")}
                    style={linkButton}
                >
                    Go to Login
                </button>
            </div>
        </div>
    );
}

// ✅ Reusable styles
const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none"
};

const buttonStyle = {
    width: "100%",
    padding: "10px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px"
};

const linkButton = {
    background: "transparent",
    border: "none",
    color: "#3b82f6",
    cursor: "pointer"
};

export default Register;