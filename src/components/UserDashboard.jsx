import React, { useState } from "react";
import NewComplaint from "./NewComplaint";
import CheckStatus from "./CheckStatus";
import Profile from "./Profile";

const UserDashboard = ({ user, onLogout, complaints, onAddComplaint }) => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "Pending").length,
    inProgress: complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div>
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
                <div className="stat-number stat-resolved">
                  {stats.resolved}
                </div>
                <div className="stat-label">Resolved</div>
              </div>
            </div>

            <h2 style={{ marginBottom: "20px" }}>Recent Complaints</h2>
            {complaints.length === 0 ? (
              <div className="complaint-card">
                <p>No complaints submitted yet.</p>
              </div>
            ) : (
              complaints.slice(0, 5).map((complaint) => (
                <div
                  key={complaint.id}
                  className={`complaint-card ${complaint.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  <div className="complaint-header">
                    <div className="complaint-title">{complaint.title}</div>
                    <div
                      className={`complaint-status status-${complaint.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {complaint.status}
                    </div>
                  </div>
                  <div className="complaint-meta">
                    <span>Category: {complaint.category}</span>
                    <span>
                      Submitted:{" "}
                      {new Date(complaint.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="complaint-description">
                    {complaint.description}
                  </div>
                  {complaint.adminFeedback && (
                    <div className="complaint-feedback">
                      <div className="feedback-label">Admin Feedback:</div>
                      {complaint.adminFeedback}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        );
      case "new-complaint":
        return <NewComplaint onAddComplaint={onAddComplaint} />;
      case "check-status":
        return <CheckStatus complaints={complaints} />;
      case "profile":
        return <Profile user={user} />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-brand">
          <i className="fas fa-comments"></i> Grievance System
        </div>
        <div className="navbar-user">
          <span className="user-info">Welcome, {user.name}</span>
          <button className="logout-btn" onClick={onLogout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Citizen Dashboard</h1>
          <p>Submit and track your complaints efficiently</p>
        </div>

        <div className="dashboard-nav">
          <div className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === "dashboard" ? "active" : ""}`}
              onClick={() => setActiveTab("dashboard")}
            >
              <i className="fas fa-home"></i> Dashboard
            </button>
            <button
              className={`nav-tab ${
                activeTab === "new-complaint" ? "active" : ""
              }`}
              onClick={() => setActiveTab("new-complaint")}
            >
              <i className="fas fa-plus"></i> New Complaint
            </button>
            <button
              className={`nav-tab ${
                activeTab === "check-status" ? "active" : ""
              }`}
              onClick={() => setActiveTab("check-status")}
            >
              <i className="fas fa-search"></i> Check Status
            </button>
            <button
              className={`nav-tab ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              <i className="fas fa-user"></i> Profile
            </button>
          </div>
        </div>

        {renderContent()}
      </div>
    </div>
  );
};

export default UserDashboard;
