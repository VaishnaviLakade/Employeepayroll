import React, { useState } from "react";
import AddEmployee from "./AddEmp";
import UpdateEmployee from "./UpdateEmp";
import ViewEmployee from "./ViewEmployee";
import MarkAttendance from "./MarkAttendance";
import "../CSS/Dashboard.css";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("add");

  return (
    <div className="dashboard-container">
      {/* Side Panel */}
      <div className="side-panel">
        <h2 className="panel-title">Employee Management</h2>
        <ul className="menu">
          <li
            className={activeTab === "add" ? "active" : ""}
            onClick={() => setActiveTab("add")}
          >
            Add Employee
          </li>
          <li
            className={activeTab === "update" ? "active" : ""}
            onClick={() => setActiveTab("update")}
          >
            Update Employee
          </li>

          <li
            className={activeTab === "view" ? "active" : ""}
            onClick={() => setActiveTab("view")}
          >
            View Employee
          </li>
          <li
            className={activeTab === "markattendance" ? "active" : ""}
            onClick={() => setActiveTab("markattendance")}
          >
            Mark Attendance
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {activeTab === "add" && <AddEmployee />}
        {activeTab === "update" && <UpdateEmployee />}
        {activeTab === "view" && <ViewEmployee />}
        {activeTab === "markattendance" && <MarkAttendance />}
      </div>
    </div>
  );
}

export default Dashboard;
