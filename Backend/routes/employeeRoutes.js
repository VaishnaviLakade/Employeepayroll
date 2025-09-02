import express from "express";
import multer from "multer";
import {
  addEmployee,
  updateEmployee,
  getAllEmployees,
  deleteEmployee,
  getEmployeeByID,
} from "../Controller/empController.js";

import { markAttendance } from "../Controller/attendenceController.js";
const router = express.Router();

// Setup Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "backend/uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

router.post("/add", upload.single("faceImage"), addEmployee);
router.get("/", getAllEmployees);
router.get("/:id", getEmployeeByID); // for single employee
router.delete("/:id", deleteEmployee);
router.put("/update/:id", upload.single("faceImage"), updateEmployee);
router.post("/mark", markAttendance);

export default router;
