// Controller: attendenceController.js
import Attendance from "../model/Attendance.js";
import Employee from "../model/Employee.js";

export const markEntry = async (req, res) => {
  try {
    const { employeeID } = req.body;
    if (!employeeID) {
      return res.status(400).json({ message: "Employee ID is required" });
    }

    const employee = await Employee.findOne({ employeeID });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // Check if an entry without exit already exists
    const openAttendance = await Attendance.findOne({
      employeeID,
      exitTime: null,
    });
    if (openAttendance) {
      return res
        .status(400)
        .json({ message: "Employee has not marked exit for last entry" });
    }

    const attendance = new Attendance({ employeeID, entryTime: new Date() });
    await attendance.save();

    res.status(200).json({
      success: true,
      message: `Entry marked for ${employeeID}`,
      data: attendance,
    });
  } catch (err) {
    console.error("Error marking entry:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
