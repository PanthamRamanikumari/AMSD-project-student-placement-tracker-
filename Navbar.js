import React from "react";

function Navbar({ setPage, role }) {
    return (
        <div style={{
            background: "#0f172a",
            padding: "10px",
            display: "flex",
            justifyContent: "space-around",
            color: "white"
        }}>
            <button onClick={() => setPage("home")}>Home</button>

            {/* ✅ Dynamic button */}
            <button onClick={() => setPage(role === "admin" ? "applications" : "status")}>
                {role === "admin" ? "Applications" : "My Status"}
            </button>
        </div>
    );
}

export default Navbar;