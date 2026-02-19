import React, { useEffect, useState } from "react";
import axios from "axios"

const Login = ({ onLogin }) => {
    const api="http://localhost:4545"
    const [state,setState]=useState()
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    role: "user",
    department: "",
  });

  useEffect(()=>{
    const fetchdata=async()=>{
     const res=await axios.get(`${api}/api`)
     setState(res.data)
     console.log(res.data)
    };fetchdata();
  },[api])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.email || !formData.password) {
      alert("Please fill in all required fields");
      return;
    }

    if (!isLogin && !formData.name) {
      alert("Please enter your name");
      return;
    }

    // Mock authentication - in real app, this would be an API call
    const userData = {
      id: isLogin ? "user1" : Date.now().toString(),
      email: formData.email,
      name: isLogin
        ? formData.role === "admin"
          ? "Admin User"
          : "John Doe"
        : formData.name,
      role: formData.role,
      department: formData.department,
      loginTime: new Date().toISOString(),
    };

    onLogin(userData);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Smart Public Grievance System</h1>
        <p className="subtitle">
          {isLogin ? "Sign in to your account" : "Create a new account"}
        </p>

        {!isLogin && (
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>
        )}

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label>Password *</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="form-group">
          <label>Login As</label>
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="user">Citizen User</option>
            <option value="admin">Administrator</option>
          </select>
        </div>

        {formData.role === "admin" && !isLogin && (
          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="Enter your department"
            />
          </div>
        )}

        <button type="submit" className="btn">
          {isLogin ? "Sign In" : "Create Account"}
        </button>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin
              ? "Need an account? Sign up"
              : "Already have an account? Sign in"}
          </button>
        </div>

        {isLogin && (
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <p style={{ color: "#7f8c8d", marginBottom: "10px" }}>
              Demo Credentials:
            </p>
            <p style={{ fontSize: "14px", color: "#7f8c8d" }}>
              User: user@example.com / any password
              <br />
              Admin: admin@example.com / any password
            </p>
          </div>
        )}
      </form>
    </div>
  );
};

export default Login;
