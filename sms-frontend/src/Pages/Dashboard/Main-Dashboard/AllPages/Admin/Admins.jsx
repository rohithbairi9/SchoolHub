import React from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../GlobalFiles/Sidebar";
import "./Admins.css"; // reuse the same table CSS as Students page

const Admins = () => {
  const navigate = useNavigate();

  // Dummy list of admins (replace with backend API call)
  const adminsList = [
    {
      adminID: "1001",
      name: "John Doe",
      age: 35,
      mobile: "9876543210",
      email: "john@example.com",
      gender: "Male",
      DOB: "1988-05-20",
      address: "123 Main Street",
      education: "MBA",
      password: "admin123",
    },
    {
      adminID: "1002",
      name: "Jane Smith",
      age: 29,
      mobile: "9876543211",
      email: "jane@example.com",
      gender: "Female",
      DOB: "1994-08-15",
      address: "456 Market Road",
      education: "B.Tech",
      password: "admin456",
    },
  ];

  return (
    <div className="container">
      <Sidebar />
      <div className="AfterSideBar">
        <div className="students-page">
          <div
            className="header"
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
          >
            <h1>Admins</h1>
            <button
              style={{
                padding: "8px 16px",
                backgroundColor: "#2d79c0",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
              onClick={() => navigate("/addadmin")}
            >
              Add Admin
            </button>
          </div>

          <table className="admins-table">
            <thead>
              <tr>
                <th>Admin ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Gender</th>
                <th>DOB</th>
                <th>Address</th>
                <th>Education</th>
                <th>Password</th>
              </tr>
            </thead>
            <tbody>
              {adminsList.map((admin) => (
                <tr key={admin.adminID}>
                  <td>{admin.adminID}</td>
                  <td>{admin.name}</td>
                  <td>{admin.age}</td>
                  <td>{admin.mobile}</td>
                  <td>{admin.email}</td>
                  <td>{admin.gender}</td>
                  <td>{admin.DOB}</td>
                  <td>{admin.address}</td>
                  <td>{admin.education}</td>
                  <td>{admin.password}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admins;
