import { useState, useEffect, useCallback } from "react";
import Navbar from "./Navbar";

function AdminDashboard() {
    const [page, setPage] = useState("home");

    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [cgpa, setCgpa] = useState("");
    const [course, setCourse] = useState("");

    const admin = JSON.parse(localStorage.getItem("admin")) || {};

    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);

    // ✅ Fetch Jobs
    const fetchJobs = useCallback(async () => {
        try {
            if (!admin.email) return;

            const res = await fetch(`http://localhost:5000/api/jobs/${admin.email}`);
            const data = await res.json();
            setJobs(data);
        } catch (err) {
            console.error(err);
        }
    }, [admin.email]);

    // ✅ Fetch Applications
    const fetchApplications = useCallback(async () => {
        try {
            const res = await fetch("http://localhost:5000/api/applications");
            const data = await res.json();
            setApplications(data);
        } catch (err) {
            console.error(err);
        }
    }, []);

    // ✅ Load data
    useEffect(() => {
        fetchJobs();
        fetchApplications();
    }, [fetchJobs, fetchApplications]);

    // ✅ Post Job
    const postJob = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/jobs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    company,
                    role,
                    cgpa,
                    course,
                    adminId: admin.email
                })
            });

            const data = await res.json();
            alert(data.message);

            setCompany("");
            setRole("");
            setCgpa("");
            setCourse("");

            fetchJobs();
        } catch (error) {
            console.error(error);
        }
    };

    // ✅ FINAL FIX (instant UI + backend sync)
    const updateStatus = async (id, status) => {
        try {
            // 🔥 Instant UI update
            setApplications(prev =>
                prev.map(app =>
                    app._id === id ? { ...app, status } : app
                )
            );

            // 🔥 Backend update
            await fetch(`http://localhost:5000/api/applications/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status })
            });

        } catch (error) {
            console.error(error);
            alert("Update failed");
        }
    };

    if (!admin.email) {
        return <h2>Please login as admin</h2>;
    }
    console.log("ADMIN:", admin.email);
    console.log("APPLICATIONS:", applications);

    return (
        <div>
            <Navbar setPage={setPage} role="admin" />

            {/* HOME */}
            {page === "home" && (
                <>
                    <h2>Post Job</h2>
                    <input value={company} placeholder="Company" onChange={e => setCompany(e.target.value)} />
                    <input value={role} placeholder="Role" onChange={e => setRole(e.target.value)} />
                    <input value={cgpa} placeholder="CGPA" onChange={e => setCgpa(e.target.value)} />
                    <input value={course} placeholder="Course" onChange={e => setCourse(e.target.value)} />
                    <button onClick={postJob}>Post Job</button>

                    <h2>Posted Jobs</h2>
                    {jobs.map(job => {
                        const count = applications.filter(app => app.job?._id === job._id).length;

                        return (
                            <div key={job._id} style={{
                                background: "#1e293b",
                                padding: "15px",
                                margin: "10px 0",
                                color: "white"
                            }}>
                                <h3>{job.company}</h3>
                                <p>Role: {job.role}</p>
                                <p>Applications: {count}</p>
                            </div>
                        );
                    })}
                </>
            )}

            {/* APPLICATIONS */}
            {page === "applications" && (
                <>
                    <h2>Applications</h2>

                    {applications.length === 0 ? (
                        <p>No applications found</p>
                    ) : (
                        applications.map(app => (
                            <div key={app._id} style={{
                                background: "#1e293b",
                                padding: "15px",
                                margin: "10px 0",
                                color: "white"
                            }}>
                                <h3>{app.student?.name}</h3>
                                <p>Email: {app.student?.email}</p>
                                <p>Applied for: {app.job?.role}</p>
                                <p>Status: {app.status || "Applied"}</p>

                                <button onClick={() => updateStatus(app._id, "selected")}>
                                    Select
                                </button>
                                <button onClick={() => updateStatus(app._id, "rejected")}>
                                    Reject
                                </button>
                            </div>
                        ))
                    )}
                </>
            )}
        </div>
    );
}

export default AdminDashboard;