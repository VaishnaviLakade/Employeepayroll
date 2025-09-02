import express from "express";
import { markAttendance } from "../Controller/attendenceController.js";

const router = express.Router();

// POST /api/attendance/mark
router.post("/mark", markAttendance);

export default router;
