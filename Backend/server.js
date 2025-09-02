import express from "express";
import path from "path";

import cors from "cors";

import connectDB from "./config/db.js";
import employeeRoutes from "./routes/employeeRoutes.js";

import attendanceRoutes from "./routes/attendanceRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "backend/uploads"))
);

// Routes
app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);

// Connect DB & Start server
connectDB();

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
