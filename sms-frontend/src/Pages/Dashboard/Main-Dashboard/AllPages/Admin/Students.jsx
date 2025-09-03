// import React from "react";
// // import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import "./Students.css";

// const Students = () => {
//   const navigate = useNavigate();

// //   const {
// //     data: { user },
// //   } = useSelector((state) => state.auth);

//   // Dummy list of students (replace with backend data later)
//   const studentsList = [
//     {
//       id: 1,
//       name: "Alice Johnson",
//       email: "alice@example.com",
//       class: "10th Grade",
//       rollNo: "A01",
//     },
//     {
//       id: 2,
//       name: "Bob Smith",
//       email: "bob@example.com",
//       class: "9th Grade",
//       rollNo: "B02",
//     },
//   ];

//   return (
//     <div className="container">
//       <Sidebar />
//       <div className="AfterSideBar">
//         <div className="students-page">
//           <div className="header">
//             <h1>Students</h1>
//             <button
//               className="add-student-btn"
//               onClick={() => navigate("/addstudent")}
//             >
//               Add Student
//             </button>
//           </div>

//           <table className="students-table">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Roll No</th>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Class</th>
//               </tr>
//             </thead>
//             <tbody>
//               {studentsList.map((student) => (
//                 <tr key={student.id}>
//                   <td>{student.id}</td>
//                   <td>{student.rollNo}</td>
//                   <td>{student.name}</td>
//                   <td>{student.email}</td>
//                   <td>{student.class}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Students;

import React from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../GlobalFiles/Sidebar";
import "./Students.css";

const Students = () => {
  const navigate = useNavigate();

  const studentsList = [
    {
      studentID: "S001",
      rollNo: "A01",
      name: "Alice Johnson",
      email: "alice@example.com",
      class: "10th Grade",
    },
    {
      studentID: "S002",
      rollNo: "B02",
      name: "Bob Smith",
      email: "bob@example.com",
      class: "9th Grade",
    },
  ];

  return (
    <div className="container">
      <Sidebar />
      <div className="AfterSideBar">
        <div className="students-page">
          <div className="header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1>Students</h1>
            {/* Add Student Button */}
            <button
              className="add-student-btn"
              onClick={() => navigate("/addstudent")}
              style={{
                padding: "8px 16px",
                backgroundColor: "#2d79c0",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Add Student
            </button>
          </div>

          <table className="students-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Class</th>
              </tr>
            </thead>
            <tbody>
              {studentsList.map((student) => (
                <tr key={student.studentID}>
                  <td>{student.studentID}</td>
                  <td>{student.rollNo}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.class}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Students;
