import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../GlobalFiles/Sidebar";
import "./Teachers.css";

const Teachers = () => {
  const navigate = useNavigate();

  const {
    data: { user },
  } = useSelector((state) => state.auth);

  // Dummy list of teachers (replace with backend data later)
  const teachersList = [
    {
      id: 1,
      name: user?.name || "John Doe",
      email: user?.email || "john@example.com",
      subject: user?.subject || "Mathematics",
    },
  ];

  return (
    <div className="container">
      <Sidebar />
      <div className="AfterSideBar">
        <div className="teachers-page">
          <div className="header">
            <h1>Teachers</h1>
            <button
              className="add-teacher-btn"
              onClick={() => navigate("/addteacher")}
            >
              Add Teacher
            </button>
          </div>

          <table className="teachers-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
              </tr>
            </thead>
            <tbody>
              {teachersList.map((teacher) => (
                <tr key={teacher.id}>
                  <td>{teacher.id}</td>
                  <td>{teacher.name}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.subject}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Teachers;
