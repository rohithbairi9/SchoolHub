// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import { RiEmpathizeLine } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import { RiAdminLine } from "react-icons/ri";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import axios from "axios";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);

//   const { user } = useSelector((state) => state.auth.data);
//   useEffect(() => {
//     console.log("Logged in user:", user);
//   }, []);
//   // ✅ Columns with date formatting
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="red" style={{ fontWeight: "bold" }}>
//               Important
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0], // ✅ only YYYY-MM-DD
//     },
//   ];

//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // ✅ Fetch gallery images
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   // ✅ Fetch notices directly
//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   return (
//     <div className="container">
//       <Sidebar />
//       <div className="AfterSideBar">
//         <h1 style={{ color: "black" }}>OVERVIEW</h1>

//         {/* ✅ Overview Stats Section */}
//         <div className="maindiv">
//           <div className="one commondiv">
//             <div>
//               <h1>{data?.teacher || 0}</h1>
//               <p>Teachers</p>
//             </div>
//             <FaChalkboardTeacher className="overviewIcon" />
//           </div>
//           <div className="two commondiv">
//             <div>
//               <h1>{data?.student || 0}</h1>
//               <p>Students</p>
//             </div>
//             <FaUserAlt className="overviewIcon" />
//           </div>
//           <div className="three commondiv">
//             <div>
//               <h1>50</h1>
//               <p>Staffs</p>
//             </div>
//             <RiEmpathizeLine className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.admin || 0}</h1>
//               <p>Admins</p>
//             </div>
//             <RiAdminLine className="overviewIcon" />
//           </div>
//           <div className="four commondiv">
//             <div>
//               <h1>25</h1>
//               <p>Class rooms</p>
//             </div>
//             <SiGoogleclassroom className="overviewIcon" />
//           </div>
//           <div className="five commondiv">
//             <div>
//               <h1>10</h1>
//               <p>School bus</p>
//             </div>
//             <BiBus className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.notice || 0}</h1>
//               <p>Notices</p>
//             </div>
//             <BiNotepad className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.report || 0}</h1>
//               <p>Reports</p>
//             </div>
//             <MdPayment className="overviewIcon" />
//           </div>
//         </div>
//         <br />
//         <br />
//         {/* ✅ Gallery Hub Preview */}
//         <div className="gallery-preview">
//           <h1 style={{ color: "black" }}>Gallery HUB</h1>
//           <div className="gallery-images">
//             {gallery.length > 0 ? (
//               gallery.slice(0, 3).map((img, index) => (
//                 <img
//                   key={index}
//                   src={img.url}
//                   alt={`gallery-${index}`}
//                   className="gallery-thumb"
//                 />
//               ))
//             ) : (
//               <p>No images uploaded yet.</p>
//             )}
//           </div>
//           <button
//             className="view-gallery-btn"
//             onClick={() => navigate("/gallery")}
//           >
//             View Full Gallery
//           </button>
//         </div>

//         {/* ✅ Notices Section */}
//         <div className="patientDetails" style={{ marginTop: "20px" }}>
//           <h1 className="shiny-text" style={{ color: "black" }}>
//             NOTICES
//           </h1>
//           <div className="patientBox">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) =>
//                   index < 3 ? "important-row" : ""
//                 }
//                 pagination={false}
//               />
//             ) : (
//               <p style={{ textAlign: "center", padding: "20px", fontWeight: "bold" }}>
//                 No Notice yet
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;
// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import axios from "axios";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // Table columns for notices
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="red" style={{ fontWeight: "bold" }}>
//               Important
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // Fetch gallery images
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   // Fetch notices
//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   return (
//     <div className="container">
//       <Sidebar />
//       <div className="AfterSideBar">
//         <h1 style={{ color: "black" }}>OVERVIEW</h1>

//         {/* Overview Stats */}
//         <div className="maindiv">
//           <div className="one commondiv">
//             <div>
//               <h1>{data?.teacher || 0}</h1>
//               <p>Teachers</p>
//             </div>
//             <FaChalkboardTeacher className="overviewIcon" />
//           </div>
//           <div className="two commondiv">
//             <div>
//               <h1>{data?.student || 0}</h1>
//               <p>Students</p>
//             </div>
//             <FaUserAlt className="overviewIcon" />
//           </div>
//           <div className="three commondiv">
//             <div>
//               <h1>50</h1>
//               <p>Staffs</p>
//             </div>
//             <RiEmpathizeLine className="overviewIcon" />
//           </div>
//           <div className="four commondiv">
//             <div>
//               <h1>25</h1>
//               <p>Class rooms</p>
//             </div>
//             <SiGoogleclassroom className="overviewIcon" />
//           </div>
//           <div className="five commondiv">
//             <div>
//               <h1>10</h1>
//               <p>School bus</p>
//             </div>
//             <BiBus className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.admin || 0}</h1>
//               <p>Admins</p>
//             </div>
//             <RiAdminLine className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.notice || 0}</h1>
//               <p>Notices</p>
//             </div>
//             <BiNotepad className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.report || 0}</h1>
//               <p>Reports</p>
//             </div>
//             <MdPayment className="overviewIcon" />
//           </div>
//         </div>

//         {/* Gallery Hub */}
//         <div className="gallery-preview" style={{ marginTop: "30px" }}>
//           <h1 style={{ color: "black" }}>Gallery HUB</h1>
//           <div className="gallery-images">
//             {gallery.length > 0 ? (
//               gallery.slice(0, 3).map((img, index) => (
//                 <img
//                   key={index}
//                   src={img.url} // ensure your backend returns {url: "..."} for each image
//                   alt={`gallery-${index}`}
//                   className="gallery-thumb"
//                 />
//               ))
//             ) : (
//               <p>No images uploaded yet.</p>
//             )}
//           </div>

//           {/* Buttons */}
//           <div className="gallery-buttons" style={{ marginTop: "10px" }}>
//             {user?.userType === "admin" && (
//               <button
//                 className="add-photo-btn"
//                 onClick={() => navigate("/add-gallery")}
//               >
//                 Add Photo
//               </button>
//             )}
//             <button
//               className="view-gallery-btn"
//               onClick={() => navigate("/gallery")}
//             >
//               View Full Gallery
//             </button>
//           </div>
//         </div>

//         {/* Notices Section */}
//         <div className="patientDetails" style={{ marginTop: "40px" }}>
//           <h1 className="shiny-text" style={{ color: "black" }}>
//             NOTICES
//           </h1>
//           <div className="patientBox">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) =>
//                   index < 3 ? "important-row" : ""
//                 }
//                 pagination={false}
//               />
//             ) : (
//               <p
//                 style={{
//                   textAlign: "center",
//                   padding: "20px",
//                   fontWeight: "bold",
//                 }}
//               >
//                 No Notice yet
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // Table columns for notices
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="green" style={{ fontWeight: "bold" }}>
//               NEW
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // Fetch gallery images
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   // Fetch notices
//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   // ================= Inline Add Photo =================
//   const handleAddPhotoClick = () => {
//     document.getElementById("gallery-file-input").click();
//   };

//   const handleFileSelect = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       await axios.post("http://localhost:7000/gallery", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Image successfully added!"); // ✅ toast success
//       fetchGallery(); // refresh gallery
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to upload image."); // ✅ toast error
//     }
//   };

//   return (
//     <div className="container">
//       <Sidebar />
//       <div className="AfterSideBar">
//         <h1 style={{ color: "black" }}>OVERVIEW</h1>

//         {/* Overview Stats */}
//         <div className="maindiv">
//           <div className="one commondiv">
//             <div>
//               <h1>{data?.teacher || 0}</h1>
//               <p>Teachers</p>
//             </div>
//             <FaChalkboardTeacher className="overviewIcon" />
//           </div>
//           <div className="two commondiv">
//             <div>
//               <h1>{data?.student || 0}</h1>
//               <p>Students</p>
//             </div>
//             <FaUserAlt className="overviewIcon" />
//           </div>
//           <div className="three commondiv">
//             <div>
//               <h1>50</h1>
//               <p>Staffs</p>
//             </div>
//             <RiEmpathizeLine className="overviewIcon" />
//           </div>
//           <div className="four commondiv">
//             <div>
//               <h1>25</h1>
//               <p>Class rooms</p>
//             </div>
//             <SiGoogleclassroom className="overviewIcon" />
//           </div>
//           <div className="five commondiv">
//             <div>
//               <h1>10</h1>
//               <p>School bus</p>
//             </div>
//             <BiBus className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.admin || 0}</h1>
//               <p>Admins</p>
//             </div>
//             <RiAdminLine className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.notice || 0}</h1>
//               <p>Notices</p>
//             </div>
//             <BiNotepad className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.report || 0}</h1>
//               <p>Reports</p>
//             </div>
//             <MdPayment className="overviewIcon" />
//           </div>
//         </div>

//         {/* Gallery Hub */}
//         <div className="gallery-preview" style={{ marginTop: "30px" }}>
//           <h1 style={{ color: "black" }}>Gallery HUB</h1>
//           <div className="gallery-images">
//             {gallery.length > 0 ? (
//               gallery.slice(0, 3).map((img, index) => (
//                 <img
//                   key={index}
//                   src={img.url} // ensure your backend returns {url: "..."} for each image
//                   alt={`gallery-${index}`}
//                   className="gallery-thumb"
//                 />
//               ))
//             ) : (
//               <p>No images uploaded yet.</p>
//             )}
//           </div>

//           {/* Hidden file input */}
//           <input
//             type="file"
//             id="gallery-file-input"
//             style={{ display: "none" }}
//             onChange={handleFileSelect}
//           />

//           {/* Buttons */}
//           <div className="gallery-buttons" style={{ marginTop: "10px" }}>
//             {user?.userType === "admin" && (
//               <button
//                 className="add-photo-btn"
//                 onClick={handleAddPhotoClick}
//               >
//                 Add Photo
//               </button>
//             )}
//             <button
//               className="view-gallery-btn"
//               onClick={() => navigate("/gallery")}
//             >
//               View Full Gallery
//             </button>
//           </div>
//         </div>

//         {/* Notices Section */}
//         <div className="patientDetails" style={{ marginTop: "40px" }}>
//           <h1 className="shiny-text" style={{ color: "black" }}>
//             NOTICES
//           </h1>
//           <div className="patientBox">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) =>
//                   index < 3 ? "new-row" : ""
//                 }
//                 pagination={false}
//               />
//             ) : (
//               <p
//                 style={{
//                   textAlign: "center",
//                   padding: "20px",
//                   fontWeight: "bold",
//                 }}
//               >
//                 No Notice yet
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";
// import { motion } from "framer-motion";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // Table columns for notices
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="green" style={{ fontWeight: "bold" }}>
//               NEW
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // Fetch gallery images
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   // Fetch notices
//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   // ================= Inline Add Photo =================
//   // const handleAddPhotoClick = () => {
//   //   document.getElementById("gallery-file-input").click();
//   // };

//   const handleFileSelect = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       await axios.post("http://localhost:7000/gallery", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Image successfully added!"); // ✅ toast success
//       fetchGallery(); // refresh gallery
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to upload image."); // ✅ toast error
//     }
//   };

//   return (
//     <div className="container">
//       <Sidebar />
//       <div className="AfterSideBar">
//         <h1 style={{ color: "black" }}>OVERVIEW</h1>

//         {/* Overview Stats */}
//         <div className="maindiv">
//           <div className="one commondiv">
//             <div>
//               <h1>{data?.teacher || 0}</h1>
//               <p>Teachers</p>
//             </div>
//             <FaChalkboardTeacher className="overviewIcon" />
//           </div>
//           <div className="two commondiv">
//             <div>
//               <h1>{data?.student || 0}</h1>
//               <p>Students</p>
//             </div>
//             <FaUserAlt className="overviewIcon" />
//           </div>
//           <div className="three commondiv">
//             <div>
//               <h1>50</h1>
//               <p>Staffs</p>
//             </div>
//             <RiEmpathizeLine className="overviewIcon" />
//           </div>
//           <div className="four commondiv">
//             <div>
//               <h1>25</h1>
//               <p>Class rooms</p>
//             </div>
//             <SiGoogleclassroom className="overviewIcon" />
//           </div>
//           <div className="five commondiv">
//             <div>
//               <h1>10</h1>
//               <p>School bus</p>
//             </div>
//             <BiBus className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.admin || 0}</h1>
//               <p>Admins</p>
//             </div>
//             <RiAdminLine className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.notice || 0}</h1>
//               <p>Notices</p>
//             </div>
//             <BiNotepad className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.report || 0}</h1>
//               <p>Reports</p>
//             </div>
//             <MdPayment className="overviewIcon" />
//           </div>
//         </div>

//         {/* ================= Animated Gallery HUB ================= */}
//         <div className="gallery-preview" style={{ marginTop: "40px", padding: "20px" }}>
//           {/* Toast Notifications */}
//           <ToastContainer
//             position="top-right"
//             autoClose={3000}
//             hideProgressBar={false}
//             newestOnTop={false}
//             closeOnClick
//             rtl={false}
//             pauseOnFocusLoss
//             draggable
//             pauseOnHover
//           />

//           {/* Animated Header */}
//           <motion.h1
//             initial={{ y: -30, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             style={{
//               fontSize: "2.8rem",
//               fontWeight: "800",
//               textAlign: "center",
//               background: "linear-gradient(90deg, #6a11cb, #2575fc)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               marginBottom: "25px",
//             }}
//           >
//             Gallery HUB
//           </motion.h1>

//           {/* Gallery Images: 3 thumbnails */}

//           <div
//             className="gallery-images"
//             style={{
//               display: "flex",
//               justifyContent: "center",
//               gap: "15px",
//               flexWrap: "wrap",
//             }}
//           >
//             {gallery.length > 0 ? (
//               gallery.slice(0, 5).map((img, index) => (
//                 <motion.div
//                   key={img._id || index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   whileHover={{
//                     scale: 1.15,
//                     boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
//                   }}
//                   className="gallery-card"
//                   style={{
//                     position: "relative",
//                     borderRadius: "12px",
//                     overflow: "hidden",
//                     cursor: "pointer",
//                     background: "#fff",
//                     width: "180px",
//                     height: "180px",
//                   }}
//                 >
//                   <img
//                     src={img.url}
//                     alt={`gallery-${index}`}
//                     style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                   />
//                 </motion.div>
//               ))
//             ) : (
//               <p style={{ textAlign: "center", color: "#555", fontWeight: 500 }}>
//                 No images uploaded yet.
//               </p>
//             )}
//           </div>


//           {/* Hidden File Input */}
//           <input
//             type="file"
//             id="gallery-file-input"
//             style={{ display: "none" }}
//             onChange={handleFileSelect}
//           />

//           {/* Buttons */}
//           <div
//             className="gallery-buttons"
//             style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}
//           >
//             {user?.userType === "admin" && (
//               <motion.label
//                 htmlFor="gallery-file-input"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 style={{
//                   padding: "12px 28px",
//                   fontSize: "1rem",
//                   fontWeight: 600,
//                   color: "#fff",
//                   background: "linear-gradient(135deg, #6a11cb, #2575fc)",
//                   borderRadius: "12px",
//                   boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
//                   cursor: "pointer",
//                   transition: "all 0.3s ease",
//                 }}
//               >
//                 Add Photo
//               </motion.label>
//             )}

//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => navigate("/gallery")}
//               style={{
//                 padding: "12px 28px",
//                 fontSize: "1rem",
//                 fontWeight: 600,
//                 color: "#fff",
//                 background: "linear-gradient(135deg, #fc5c7d, #6a82fb)",
//                 borderRadius: "12px",
//                 boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
//                 cursor: "pointer",
//                 border: "none",
//                 transition: "all 0.3s ease",
//               }}
//             >
//               View Full Gallery
//             </motion.button>
//           </div>
//         </div>

//         {/* Notices Section */}
//         <div className="patientDetails" style={{ marginTop: "40px" }}>
//           <h1 className="shiny-text" style={{ color: "black" }}>
//             NOTICES
//           </h1>
//           <div className="patientBox">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) =>
//                   index < 3 ? "new-row" : ""
//                 }
//                 pagination={false}
//               />
//             ) : (
//               <p
//                 style={{
//                   textAlign: "center",
//                   padding: "20px",
//                   fontWeight: "bold",
//                 }}
//               >
//                 No Notice yet
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

import { Table, Tag } from "antd";
import React, { useEffect, useState } from "react";
import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
import { BiNotepad, BiBus } from "react-icons/bi";
import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
import { SiGoogleclassroom } from "react-icons/si";
import { MdPayment } from "react-icons/md";
import Sidebar from "./Sidebar";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./CommonCSS.scss";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { motion } from "framer-motion";

const FrontPage = () => {
  const [gallery, setGallery] = useState([]);
  const [notices, setNotices] = useState([]);
  const [uploading, setUploading] = useState(false); 

  const { user } = useSelector((state) => state.auth.data);
  const {
    dashboard: { data },
  } = useSelector((store) => store.data);

  const navigate = useNavigate();

  // Table columns for notices
  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (text, record, index) => (
        <>
          {text}{" "}
          {index < 3 && (
            <Tag color="green" style={{ fontWeight: "bold" }}>
              NEW
            </Tag>
          )}
        </>
      ),
    },
    { title: "Details", dataIndex: "details", key: "details" },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (date) => new Date(date).toISOString().split("T")[0],
    },
  ];

  // Fetch gallery images
  const fetchGallery = async () => {
    try {
      const res = await axios.get("http://localhost:7000/gallery");
      setGallery(res.data);
    } catch (err) {
      console.error("Error fetching gallery:", err);
    }
  };

  // Fetch notices
  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:7000/notices");
      setNotices(res.data);
    } catch (err) {
      console.error("Error fetching notices:", err);
    }
  };

  useEffect(() => {
    fetchGallery();
    fetchNotices();
  }, []);

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true); // start uploading
      await axios.post("http://localhost:7000/gallery", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Image successfully added!");
      fetchGallery();
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload image.");
    } finally {
      setUploading(false); // reset state
    }
  };

  return (
    <div className="container">
      <Sidebar />
      <div className="AfterSideBar">
        {/* ================= Overview ================= */}
        <h1 style={{ color: "black" }}>OVERVIEW</h1>

        <div className="maindiv">
          <div className="one commondiv">
            <div>
              <h1>{data?.teacher || 0}</h1>
              <p>Teachers</p>
            </div>
            <FaChalkboardTeacher className="overviewIcon" />
          </div>
          <div className="two commondiv">
            <div>
              <h1>{data?.student || 0}</h1>
              <p>Students</p>
            </div>
            <FaUserAlt className="overviewIcon" />
          </div>
          <div className="three commondiv">
            <div>
              <h1>50</h1>
              <p>Staffs</p>
            </div>
            <RiEmpathizeLine className="overviewIcon" />
          </div>
          <div className="four commondiv">
            <div>
              <h1>25</h1>
              <p>Class rooms</p>
            </div>
            <SiGoogleclassroom className="overviewIcon" />
          </div>
          <div className="five commondiv">
            <div>
              <h1>10</h1>
              <p>School bus</p>
            </div>
            <BiBus className="overviewIcon" />
          </div>
          <div className="six commondiv">
            <div>
              <h1>{data?.admin || 0}</h1>
              <p>Admins</p>
            </div>
            <RiAdminLine className="overviewIcon" />
          </div>
          <div className="six commondiv">
            <div>
              <h1>{data?.notice || 0}</h1>
              <p>Notices</p>
            </div>
            <BiNotepad className="overviewIcon" />
          </div>
          <div className="six commondiv">
            <div>
              <h1>{data?.report || 0}</h1>
              <p>Reports</p>
            </div>
            <MdPayment className="overviewIcon" />
          </div>
        </div>

        {/* ================= Gallery HUB ================= */}
        <h1 style={{ color: "black", marginTop: "40px" }}>GALLERY HUB</h1>

        <div
          className="gallery-preview"
          style={{
            marginTop: "20px",
            padding: "20px",
            background: "#fff",
            borderRadius: "12px",
          }}
        >
          {/* Toast Notifications */}
          <ToastContainer position="top-right" autoClose={3000} />

          {/* Gallery Images */}
          <div
            className="gallery-images"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              flexWrap: "wrap",
              paddingTop:'50px',
            }}
          >
            {gallery.length > 0 ? (
              gallery.slice(0, 5).map((img, index) => (
                <motion.div
                  key={img._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.15,
                    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
                  }}
                  className="gallery-card"
                  style={{
                    position: "relative",
                    borderRadius: "12px",
                    overflow: "hidden",
                    cursor: "pointer",
                    background: "#fff",
                    width: "180px",
                    height: "180px",
                  }}
                >
                  <img
                    src={img.url}
                    alt={`gallery-${index}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </motion.div>
              ))
            ) : (
              <p style={{ textAlign: "center", color: "#555", fontWeight: 500 }}>
                No images uploaded yet.
              </p>
            )}
          </div>

          {/* Hidden File Input */}
          <input
            type="file"
            id="gallery-file-input"
            style={{ display: "none" }}
            onChange={handleFileSelect}
          />

          {/* Buttons */}
          <div
            className="gallery-buttons"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "25px",
              marginTop: "30px",
            }}
          >
            {/* {user?.userType === "admin" && (
              <motion.label
                htmlFor="gallery-file-input"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "12px 28px",
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: "#fff",
                  background: "linear-gradient(135deg, #6a11cb, #2575fc)",
                  borderRadius: "12px",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Add Photo
              </motion.label>
            )} */}
            {user?.userType === "admin" && (
              <motion.label
                htmlFor="gallery-file-input"
                whileHover={{ scale: uploading ? 1 : 1.05 }}
                whileTap={{ scale: uploading ? 1 : 0.95 }}
                style={{
                  padding: "12px 28px",
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: "#fff",
                  background: uploading
                    ? "linear-gradient(135deg, #999, #bbb)" // greyed out look
                    : "linear-gradient(135deg, #6a11cb, #2575fc)",
                  borderRadius: "12px",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                  cursor: uploading ? "not-allowed" : "pointer",
                  pointerEvents: uploading ? "none" : "auto",
                  transition: "all 0.3s ease",
                }}
              >
                {uploading ? "Uploading..." : "Add Photo"}
              </motion.label>
            )}


            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/gallery")}
              style={{
                padding: "12px 28px",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#fff",
                background: "linear-gradient(135deg, #fc5c7d, #6a82fb)",
                borderRadius: "12px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                cursor: "pointer",
                border: "none",
                transition: "all 0.3s ease",
              }}
            >
              View Full Gallery
            </motion.button>
          </div>
        </div>

        {/* ================= Notices ================= */}
        <div className="patientDetails" style={{ marginTop: "40px" }}>
          <h1 className="shiny-text" style={{ color: "black" }}>
            NOTICES
          </h1>
          <div className="patientBox">
            {notices.length > 0 ? (
              <Table
                columns={columns}
                dataSource={notices}
                rowClassName={(record, index) => (index < 3 ? "new-row" : "")}
                pagination={false}
              />
            ) : (
              <p
                style={{
                  textAlign: "center",
                  padding: "20px",
                  fontWeight: "bold",
                }}
              >
                No Notice yet
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrontPage;


