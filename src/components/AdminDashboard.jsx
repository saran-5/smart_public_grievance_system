import React, { useState } from "react";
import ComplaintCard from "./ComplaintCard";

const AdminDashboard = ({ user, onLogout, complaints, onUpdateComplaint }) => {
  const [activeTab, setActiveTab] = useState("all-complaints");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [feedback, setFeedback] = useState("");

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "Pending").length,
    inProgress: complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
    rejected: complaints.filter((c) => c.status === "Rejected").length,
  };

  const filteredComplaints = () => {
    switch (activeTab) {
      case "all-complaints":
        return complaints;
      case "pending":
        return complaints.filter((c) => c.status === "Pending");
      case "in-progress":
        return complaints.filter((c) => c.status === "In Progress");
      case "resolved":
        return complaints.filter((c) => c.status === "Resolved");
      case "rejected":
        return complaints.filter((c) => c.status === "Rejected");
      default:
        return complaints;
    }
  };

  const handleStatusUpdate = (complaintId, status) => {
    onUpdateComplaint(complaintId, { status });
  };

  const handleFeedbackSubmit = (complaintId) => {
    if (feedback.trim()) {
      onUpdateComplaint(complaintId, {
        adminFeedback: feedback,
        status: selectedComplaint.status,
      });
      setFeedback("");
      setSelectedComplaint(null);
    }
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-brand">
          <i className="fas fa-comments"></i> Grievance System - Admin
        </div>
        <div className="navbar-user">
          <span className="user-info">
            Welcome, {user.name} ({user.department})
          </span>
          <button className="logout-btn" onClick={onLogout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Manage and track all public complaints</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Total Complaints</div>
          </div>
          <div className="stat-card">
            <div className="stat-number stat-pending">{stats.pending}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-number stat-in-progress">
              {stats.inProgress}
            </div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card">
            <div className="stat-number stat-resolved">{stats.resolved}</div>
            <div className="stat-label">Resolved</div>
          </div>
          <div className="stat-card">
            <div className="stat-number stat-rejected">{stats.rejected}</div>
            <div className="stat-label">Rejected</div>
          </div>
        </div>

        <div className="dashboard-nav">
          <div className="nav-tabs">
            <button
              className={`nav-tab ${
                activeTab === "all-complaints" ? "active" : ""
              }`}
              onClick={() => setActiveTab("all-complaints")}
            >
              All Complaints ({stats.total})
            </button>
            <button
              className={`nav-tab ${activeTab === "pending" ? "active" : ""}`}
              onClick={() => setActiveTab("pending")}
            >
              Pending ({stats.pending})
            </button>
            <button
              className={`nav-tab ${
                activeTab === "in-progress" ? "active" : ""
              }`}
              onClick={() => setActiveTab("in-progress")}
            >
              In Progress ({stats.inProgress})
            </button>
            <button
              className={`nav-tab ${activeTab === "resolved" ? "active" : ""}`}
              onClick={() => setActiveTab("resolved")}
            >
              Resolved ({stats.resolved})
            </button>
            <button
              className={`nav-tab ${activeTab === "rejected" ? "active" : ""}`}
              onClick={() => setActiveTab("rejected")}
            >
              Rejected ({stats.rejected})
            </button>
          </div>
        </div>

        <div>
          {filteredComplaints().length === 0 ? (
            <div className="complaint-card">
              <p>No complaints found for the selected filter.</p>
            </div>
          ) : (
            filteredComplaints().map((complaint) => (
              <ComplaintCard
                key={complaint.id}
                complaint={complaint}
                onStatusUpdate={handleStatusUpdate}
                onFeedbackClick={setSelectedComplaint}
              />
            ))
          )}
        </div>

        {/* Feedback Modal */}
        {selectedComplaint && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
            }}
          >
            <div
              style={{
                background: "white",
                padding: "30px",
                borderRadius: "10px",
                width: "90%",
                maxWidth: "500px",
              }}
            >
              <h3 style={{ marginBottom: "20px" }}>
                Send Feedback for Complaint
              </h3>
              <div className="form-group">
                <label>Feedback Message</label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Enter feedback for the user..."
                  rows="4"
                />
              </div>
              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button
                  className="btn btn-success"
                  onClick={() => handleFeedbackSubmit(selectedComplaint.id)}
                >
                  Send Feedback
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setSelectedComplaint(null);
                    setFeedback("");
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
    