import React, { useState } from "react";

const CheckStatus = ({ complaints }) => {
  const [filter, setFilter] = useState("all");

  const filteredComplaints =
    filter === "all"
      ? complaints
      : complaints.filter((complaint) => complaint.status === filter);

  const statusCounts = {
    all: complaints.length,
    pending: complaints.filter((c) => c.status === "Pending").length,
    "in-progress": complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
    rejected: complaints.filter((c) => c.status === "Rejected").length,
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Check Complaint Status</h2>

      <div className="dashboard-nav">
        <div className="nav-tabs">
          <button
            className={`nav-tab ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All ({statusCounts.all})
          </button>
          <button
            className={`nav-tab ${filter === "pending" ? "active" : ""}`}
            onClick={() => setFilter("pending")}
          >
            Pending ({statusCounts.pending})
          </button>
          <button
            className={`nav-tab ${filter === "in-progress" ? "active" : ""}`}
            onClick={() => setFilter("in-progress")}
          >
            In Progress ({statusCounts["in-progress"]})
          </button>
          <button
            className={`nav-tab ${filter === "resolved" ? "active" : ""}`}
            onClick={() => setFilter("resolved")}
          >
            Resolved ({statusCounts.resolved})
          </button>
          <button
            className={`nav-tab ${filter === "rejected" ? "active" : ""}`}
            onClick={() => setFilter("rejected")}
          >
            Rejected ({statusCounts.rejected})
          </button>
        </div>
      </div>

      {filteredComplaints.length === 0 ? (
        <div className="complaint-card">
          <p>No complaints found for the selected status.</p>
        </div>
      ) : (
        filteredComplaints.map((complaint) => (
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
                Submitted: {new Date(complaint.createdAt).toLocaleDateString()}
              </span>
              <span>
                Last Updated:{" "}
                {new Date(complaint.updatedAt).toLocaleDateString()}
              </span>
            </div>
            <div className="complaint-description">{complaint.description}</div>
            <div className="complaint-meta">
              <span>
                <strong>Location:</strong> {complaint.address}
              </span>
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
};

export default CheckStatus;
