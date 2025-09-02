import Employee from "../model/Employee.js";

// Generate a short, human-readable Employee ID
function generateShortEmployeeID() {
  const random = Math.floor(1000 + Math.random() * 9000); // 4-digit number
  return `EMP${random}`; // e.g., EMP4821
}

export const getEmployeeByID = async (req, res) => {
  try {
    const emp = await Employee.findOne({ employeeID: req.params.id });
    if (!emp) return res.status(404).json({ message: "Employee not found" });

    console.log(emp);
    res.json(emp); // ✅ Send as JSON
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

export const addEmployee = async (req, res) => {
  try {
    const { name, salary, faceImage } = req.body;

    // Generate short Employee ID
    const employeeID = generateShortEmployeeID();

    const employee = new Employee({
      employeeID, // <--- short ID here
      name,
      salary,
      faceImage,
    });

    console.log("Emp id", employeeID);

    await employee.save();
    res.status(201).json({ message: "Employee added successfully", employee });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Error adding employee", error: error.message });
  }
};

// Get all employees
export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find(); // fetch all
    res.json(employees);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching employees", error: error.message });
  }
};

// Delete employee by ID
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete employee
    const deletedEmp = await Employee.findByIdAndDelete(id);

    if (!deletedEmp) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting employee", error });
  }
};

// Update Employee
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      updateData.faceImage = req.file.filename;
    }

    const employee = await Employee.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee updated successfully", employee });
  } catch (error) {
    res.status(500).json({ message: "Error updating employee", error });
  }
};
