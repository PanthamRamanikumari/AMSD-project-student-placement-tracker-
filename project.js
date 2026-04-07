const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Student = require("./models/Student");
const Application = require("./models/Application");
const Job = require("./models/Job");

const app = express();
const PORT = 5000;

// ✅ Middleware (ONLY ONCE)
app.use(cors());
app.use(express.json());

/* ---------------- MONGODB ---------------- */
mongoose.connect("mongodb://127.0.0.1:27017/placementDB")
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("❌ MongoDB Error:", err));

/* ---------------- TEST ROUTE ---------------- */
app.get("/", (req, res) => {
    res.send("Server is running");
});

/* ---------------- STUDENT ROUTES ---------------- */
// Register
app.post("/api/students/register", async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        await newStudent.save();
        res.json({ message: "Student Registered Successfully" });
    } catch (error) {
        res.status(500).json({ message: "Registration Failed" });
    }
});

// Login
app.post("/api/students/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const student = await Student.findOne({ email });

        if (!student) return res.status(400).json({ message: "Student not found" });
        if (student.password !== password) return res.status(400).json({ message: "Invalid password" });

        res.json({ message: "Login successful", student });
    } catch (error) {
        res.status(500).json({ message: "Login failed" });
    }
});

/* ---------------- JOB ROUTES ---------------- */
// Post job
app.post("/api/jobs", async (req, res) => {
    try {
        const newJob = new Job(req.body);
        await newJob.save();
        res.json({ message: "Job posted successfully", job: newJob });
    } catch (err) {
        res.status(500).json({ message: "Job posting failed", error: err.message });
    }
});

// Get all jobs
app.get("/api/jobs", async (req, res) => {
    try {
        const jobs = await Job.find();
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch jobs" });
    }
});

// Get jobs by admin
app.get("/api/jobs/:adminEmail", async (req, res) => {
    try {
        const jobs = await Job.find({ adminId: req.params.adminEmail });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch jobs" });
    }
});

/* ---------------- APPLICATION ROUTES ---------------- */
// Apply
app.post("/api/jobs/:id/apply", async (req, res) => {
    try {
        const { studentId } = req.body;

        const exists = await Application.findOne({
            student: studentId,
            job: req.params.id
        });

        if (exists) {
            return res.status(400).json({ message: "Already applied" });
        }

        const newApplication = new Application({
            student: studentId,
            job: req.params.id
        });

        await newApplication.save();
        res.json({ message: "Applied successfully" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Apply failed" });
    }
});

// Student status
app.get("/api/students/:id/status", async (req, res) => {
    try {
        const applications = await Application.find({ student: req.params.id })
            .populate("job");
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch student applications" });
    }
});

// Admin view applications
app.get("/api/applications", async (req, res) => {
    try {
        const applications = await Application.find()
            .populate("student")
            .populate("job");

        res.json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching applications" });
    }
});

// Update status
app.put("/api/applications/:id", async (req, res) => {
    try {
        const { status } = req.body;

        await Application.findByIdAndUpdate(req.params.id, { status });

        res.json({ message: "Status updated successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating status" });
    }
});

/* ---------------- SERVER ---------------- */
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});