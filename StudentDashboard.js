import { useEffect, useState, useCallback } from "react";
import Navbar from "./Navbar";

function StudentDashboard() {
    const [page, setPage] = useState("home");
    const [applications, setApplications] = useState([]);
    const [jobs, setJobs] = useState([]);

    const student = JSON.parse(localStorage.getItem("student"));

    // ✅ Fetch Jobs
    const fetchJobs = useCallback(async () => {
        if (!student) return;

        try {
            const res = await fetch("http://localhost:5000/api/jobs");
            const data = await res.json();

            const filtered = data.filter(
                job =>
                    Number(student.cgpa) >= Number(job.cgpa) &&
                    student.course.trim().toLowerCase() === job.course.trim().toLowerCase()
            );

            setJobs(filtered);
        } catch (err) {
            console.log("Error fetching jobs:", err);
        }
    }, [student]);

    // ✅ Fetch Applications (FIXED)
    const fetchApplications = useCallback(async () => {
        try {
            const res = await fetch("http://localhost:5000/api/applications");
            const data = await res.json();

            const myApps = data.filter(
                app => app.student?.email === student?.email
            );

            setApplications(myApps);
        } catch (error) {
            console.error(error);
        }
    }, [student]);

    // ✅ Load jobs on start
    useEffect(() => {
        fetchJobs();
    }, [fetchJobs]);

    // ✅ Load applications when opening status page
    useEffect(() => {
        if (page === "status") {
            fetchApplications();
        }
    }, [page, fetchApplications]);

    // ✅ AUTO REFRESH (VERY IMPORTANT 🔥)
    useEffect(() => {
        if (page === "status") {
            const interval = setInterval(() => {
                fetchApplications();
            }, 3000); // refresh every 3 sec

            return () => clearInterval(interval);
        }
    }, [page, fetchApplications]);

    // ✅ Apply Job
    const handleApply = async (jobId) => {
        try {
            const res = await fetch(`http://localhost:5000/api/jobs/${jobId}/apply`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ studentId: student._id })
            });

            const data = await res.json();
            alert(data.message);

            fetchApplications(); // refresh after apply
        } catch (err) {
            console.log(err);
            alert("Application failed");
        }
    };

    if (!student) return <h2>Please login first</h2>;

    return (
        <div>
            <Navbar setPage={setPage} role="student" />

            {/* HOME */}
            {page === "home" && (
                <>
                    <h2>Eligible Jobs</h2>

                    {jobs.length === 0 ? (
                        <p>No jobs available</p>
                    ) : (
                        jobs.map(job => (
                            <div key={job._id} style={{
                                background: "#1e293b",
                                padding: "15px",
                                margin: "10px 0",
                                borderRadius: "10px",
                                color: "white"
                            }}>
                                <h3>{job.company}</h3>
                                <p>Role: {job.role}</p>
                                <p>CGPA Required: {job.cgpa}</p>
                                <p>Course: {job.course}</p>

                                <button onClick={() => handleApply(job._id)}>
                                    Apply
                                </button>
                            </div>
                        ))
                    )}
                </>
            )}

            {/* STATUS */}
            {page === "status" && (
                <>
                    <h2>My Applications</h2>

                    {applications.length === 0 ? (
                        <p>No applications found</p>
                    ) : (
                        applications.map(app => (
                            <div key={app._id} style={{
                                background: "#1e293b",
                                padding: "15px",
                                margin: "10px 0",
                                borderRadius: "10px",
                                color: "white"
                            }}>
                                <h3>{app.job?.company}</h3>
                                <p>Role: {app.job?.role}</p>

                                <p>
                                    Status:{" "}
                                    <span style={{
                                        color:
                                            app.status === "Applied" ? "orange" :
                                                app.status === "selected" ? "green" :
                                                    "red"
                                    }}>
                                        {app.status || "Applied"}
                                    </span>
                                </p>
                            </div>
                        ))
                    )}
                </>
            )}
        </div>
    );
}

export default StudentDashboard;