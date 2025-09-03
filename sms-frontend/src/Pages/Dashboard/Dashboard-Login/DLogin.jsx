
import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import { Radio, Drawer } from "antd";
import school from "../../../img/school.jpg";
import admin from "../../../img/admin.jpg";
import "./DLogin.scss";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import {
  AdminLogin,
  forgetPassword,
  StudentLogin,
  TeacherLogin,
} from "../../../Redux/auth/action";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminRegister from "../Main-Dashboard/AllPages/AdminRegister";

const notify = (text) => toast(text);

const DLogin = () => {
  const [open, setOpen] = useState(false);
  const [Loading, setLoading] = useState(false);
  const [placement, SetPlacement] = useState("Student");
  const [formvalue, setFormvalue] = useState({ ID: "", password: "" });
  const [ForgetPassword, setForgetPassword] = useState({ type: "", email: "" });
  const [forgetLoading, setforgetLoading] = useState(false);
  const [adminRegister, setAdminRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const { data } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  const Handlechange = (e) => {
    setFormvalue({ ...formvalue, [e.target.name]: e.target.value });
  };

  // const HandleSubmit = (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   if (formvalue.ID && formvalue.password) {
  //     if (placement === "Student") {
  //       dispatch(StudentLogin({ ...formvalue, studentID: formvalue.ID })).then((res) => {
  //         setLoading(false);
  //         if (res.message === "Successful") {
  //           notify("Login Successful");
  //           return navigate("/dashboard");
  //         }
  //         notify(res.message === "Wrong credentials" ? "Wrong credentials" : "Something went wrong");
  //       });
  //     } else if (placement === "Teacher") {
  //       dispatch(TeacherLogin({ ...formvalue, teacherID: formvalue.ID })).then((res) => {
  //         setLoading(false);
  //         if (res.message === "Successful") {
  //           notify("Login Successful");
  //           return navigate("/dashboard");
  //         }
  //         notify(res.message === "Wrong credentials" ? "Wrong credentials" : "Something went wrong");
  //       });
  //     } else if (placement === "Admin") {
  //       dispatch(AdminLogin({ ...formvalue, adminID: formvalue.ID })).then((res) => {
  //         setLoading(false);
  //         if (res.message === "Successful") {
  //           notify("Login Successful");
  //           return navigate("/dashboard");
  //         }
  //         notify(res.message === "Wrong credentials" ? "Wrong credentials" : "Something went wrong");
  //       });
  //     }
  //   }
  // };

  const HandleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    if (formvalue.ID && formvalue.password) {
      let res;
      if (placement === "Student") {
        res = await dispatch(StudentLogin({ ...formvalue, studentID: formvalue.ID }));
      } else if (placement === "Teacher") {
        res = await dispatch(TeacherLogin({ ...formvalue, teacherID: formvalue.ID }));
      } else if (placement === "Admin") {
        res = await dispatch(AdminLogin({ ...formvalue, adminID: formvalue.ID }));
      }
  
      setLoading(false);
      if (res.message === "Successful") {
        notify("Login Successful");
        navigate("/dashboard");
      } else {
        notify(res?.message || "Something went wrong");
      }
    }
  };
  
  const HandleForgetPassword = (e) => {
    setForgetPassword({ ...ForgetPassword, [e.target.name]: e.target.value });
  };

  const HandleChangePassword = () => {
    if (!ForgetPassword.type || !ForgetPassword.email) {
      return notify("Please fill all details");
    }
    setforgetLoading(true);
    dispatch(forgetPassword(ForgetPassword)).then((data) => {
      setforgetLoading(false);
      if (!data.success) {
        return notify("User Not Found");
      }
      setForgetPassword({ type: "", email: "" });
      setOpen(false);
      notify("Account details sent");
    });
  };

  if (data?.isAuthenticated === true) {
    return <Navigate to={"/dashboard"} />;
  }
  // return <Navigate to={"/dashboard"} />;

  return (
    <>
      <ToastContainer />
      <div className="mainLoginPage">
        {/* LEFT SIDE */}
        <div className="leftside">
          <h1 className="title">
            School<span className="highlight">HUB</span>
          </h1>

          <div className="scrollInfo">
             {/* <marquee style={{fontSize:'20px'}}>
                Welcome to SchoolHUB! Manage students, teachers, dashboards, notices, and school activities.
             </marquee> */}
             {/* <marquee style={{ fontSize: '20px', fontWeight: 'bold', color: '#17212c' }}>
               🎓 Welcome to SchoolHUB! Manage - 👩‍🏫 Teachers | 👨‍🎓 Students | 📊 Dashboards | 📢 Notices | 🏫 Activities ✨
            </marquee> */}

          </div>

          <img src={school} alt="banner" className="schoolImage" />

          <button
            onClick={() => setAdminRegister(true)}
            className="adminRegisterBtn"
          >
            Register as Admin
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="rightside">
          {adminRegister ? (
            <AdminRegister onSuccess={() => setAdminRegister(false)} onClose={() => setAdminRegister(false)} />
          ) : (
            <>
              <h1>Login</h1>
              <div>
                <Radio.Group
                  value={placement}
                  onChange={(e) => SetPlacement(e.target.value)}
                  className="radiogroup"
                >
                  <Radio.Button value="Student" className="radiobutton">
                    Student
                  </Radio.Button>
                  <Radio.Button value="Teacher" className="radiobutton">
                    Teacher
                  </Radio.Button>
                  <Radio.Button value="Admin" className="radiobutton">
                    Admin
                  </Radio.Button>
                </Radio.Group>
              </div>

              <div className="Profileimg">
                <img src={admin} alt="profile" />
              </div>

              <form style={{ marginTop: "10px" }} onSubmit={HandleSubmit}>
              <h3>{placement} ID</h3>
              <input
                type="text"
                name="ID"
                value={formvalue.ID}
                onChange={Handlechange}
                required
              />

              <h3>Password</h3>
              <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formvalue.password}
                  onChange={Handlechange}
                  required
                  style={{ paddingRight: "35px" }}
                />
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "10px",
                    cursor: "pointer",
                    color: "#555"
                  }}
                >
                  {showPassword ? <EyeOff size={23} style={{marginTop:'5px'}}/> : <Eye size={23} style={{marginTop:'5px'}}/>}
                </span>
              </div>

              <button type="submit">
                {Loading ? "Loading..." : "Submit"}
              </button>

              <p className="forgetText">
                Forget Password?{" "}
                <span onClick={() => setOpen(true)} className="forgetLink">
                  Get it on Email!
                </span>
              </p>
            </form>
            </>
          )}
        </div>
      </div>

      {/* Drawer for forget password */}
      <Drawer
        title="Forget Password"
        placement="left"
        onClose={() => setOpen(false)}
        open={open}
      >
        <div>
          <label className="drawerLabel">Choose Type</label>
          <select
            name="type"
            value={ForgetPassword.type}
            onChange={HandleForgetPassword}
            required
            className="drawerSelect"
          >
            <option value="">User Type</option>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div>
          <label className="drawerLabel">Enter Email</label>
          <input
            type="email"
            placeholder="example@mail.com"
            name="email"
            value={ForgetPassword.email}
            onChange={HandleForgetPassword}
            required
            className="drawerInput"
          />
        </div>
        <button onClick={HandleChangePassword} className="drawerBtn">
          {forgetLoading ? "Loading..." : "Send Mail"}
        </button>
      </Drawer>
    </>
  );
};

export default DLogin;
