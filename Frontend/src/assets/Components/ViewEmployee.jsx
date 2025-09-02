import React, { useEffect, useState } from "react";
import "../CSS/ViewEmp.css";

function ViewEmployees() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/employees");
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?"))
      return;

    try {
      await fetch(`http://localhost:5000/api/employees/${id}`, {
        method: "DELETE",
      });
      setEmployees(employees.filter((emp) => emp._id !== id));
    } catch (err) {
      console.error("Error deleting employee:", err);
    }
  };

  return (
    <div className="tab-content">
      <h2>All Employees</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Salary</th>
            <th>Face</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td data-label="ID">{emp.employeeID}</td>
              <td data-label="Name">{emp.name}</td>
              <td data-label="Salary">{emp.salary}</td>
              <td data-label="Face">
                {emp.faceImage ? (
                  <img src={emp.faceImage} alt={emp.name} />
                ) : (
                  "N/A"
                )}
              </td>
              <td data-label="Action">
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(emp._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewEmployees;
