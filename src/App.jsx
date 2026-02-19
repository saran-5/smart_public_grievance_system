import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/Login";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);


  // Load data from localStorage on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    const savedComplaints = localStorage.getItem("complaints");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedComplaints) {
      setComplaints(JSON.parse(savedComplaints));
    } else {
      // Initialize with sample data
      const initialComplaints = [
        {
          id: 1,
          userId: "user1",
          title: "Road Damage",
          description: "Large pothole on main street causing traffic issues",
          category: "Road",
          address: "123 Main Street, City Center",
          photo: null,
          status: "In Progress",
          createdAt: new Date("2023-10-15").toISOString(),
          updatedAt: new Date("2023-10-16").toISOString(),
          adminFeedback: "Work order issued to maintenance department",
        },
        {
          id: 2,
          userId: "user2",
          title: "Water Leakage",
          description: "Continuous water leakage from pipeline near park",
          category: "Water",
          address: "Central Park Area, Sector 5",
          photo: null,
          status: "Resolved",
          createdAt: new Date("2023-10-10").toISOString(),
          updatedAt: new Date("2023-10-14").toISOString(),
          adminFeedback: "Pipeline repaired and leakage fixed",
        },
      ];
      setComplaints(initialComplaints);
      localStorage.setItem("complaints", JSON.stringify(initialComplaints));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("currentUser", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  const addComplaint = (complaint) => {
    const newComplaint = {
      ...complaint,
      id: Date.now(),
      userId: user.id,
      status: "Pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      adminFeedback: "",
    };
    const updatedComplaints = [...complaints, newComplaint];
    setComplaints(updatedComplaints);
    localStorage.setItem("complaints", JSON.stringify(updatedComplaints));
    return newComplaint;
  };

  const updateComplaint = (id, updates) => {
    const updatedComplaints = complaints.map((complaint) =>
      complaint.id === id
        ? { ...complaint, ...updates, updatedAt: new Date().toISOString() }
        : complaint
    );
    setComplaints(updatedComplaints);
    localStorage.setItem("complaints", JSON.stringify(updatedComplaints));
  };

  const getUserComplaints = () => {
    return complaints.filter((complaint) => complaint.userId === user.id);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path="/login"
            element={
              user ? (
                <Navigate
                  to={user.role === "admin" ? "/admin" : "/dashboard"}
                />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/dashboard"
            element={
              user && user.role === "user" ? (
                <UserDashboard
                  user={user}
                  onLogout={handleLogout}
                  complaints={getUserComplaints()}
                  onAddComplaint={addComplaint}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/admin"
            element={
              user && user.role === "admin" ? (
                <AdminDashboard
                  user={user}
                  onLogout={handleLogout}
                  complaints={complaints}
                  onUpdateComplaint={updateComplaint}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
