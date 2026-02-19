import React from "react";

const ComplaintCard = ({ complaint, onStatusUpdate, onFeedbackClick }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "#f39c12";
      case "In Progress":
        return "#3498db";
      case "Resolved":
        return "#27ae60";
      case "Rejected":
        return "#e74c3c";
      default:
        return "#95a5a6";
    }
  };

  return (
    <div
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
        <span>
          <strong>Category:</strong> {complaint.category}
        </span>
        <span>
          <strong>Submitted:</strong>{" "}
          {new Date(complaint.createdAt).toLocaleDateString()}
        </span>
        <span>
          <strong>User ID:</strong> {complaint.userId}
        </span>
      </div>

      <div className="complaint-description">
        <strong>Description:</strong> {complaint.description}
      </div>

      <div className="complaint-meta">
        <span>
          <strong>Location:</strong> {complaint.address}
        </span>
      </div>

      {complaint.photo && (
        <div style={{ marginTop: "10px" }}>
          <strong>Photo Evidence:</strong>
          <img
            src={complaint.photo}
            alt="Complaint evidence"
            style={{
              maxWidth: "200px",
              maxHeight: "150px",
              marginTop: "10px",
              borderRadius: "5px",
            }}
          />
        </div>
      )}

      {complaint.adminFeedback && (
        <div className="complaint-feedback">
          <div className="feedback-label">Previous Feedback:</div>
          {complaint.adminFeedback}
        </div>
      )}

      <div
        style={{
          marginTop: "15px",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <button
          className="btn btn-secondary"
          onClick={() => onStatusUpdate(complaint.id, "Pending")}
          disabled={complaint.status === "Pending"}
        >
          Mark Pending
        </button>
        <button
          className="btn btn-warning"
          onClick={() => onStatusUpdate(complaint.id, "In Progress")}
          disabled={complaint.status === "In Progress"}
        >
          Mark In Progress
        </button>
        <button
          className="btn btn-success"
          onClick={() => onStatusUpdate(complaint.id, "Resolved")}
          disabled={complaint.status === "Resolved"}
        >
          Mark Resolved
        </button>
        <button
          className="btn"
          style={{ background: "#e74c3c" }}
          onClick={() => onStatusUpdate(complaint.id, "Rejected")}
          disabled={complaint.status === "Rejected"}
        >
          Mark Rejected
        </button>
        <button
          className="btn"
          style={{ background: "#9b59b6" }}
          onClick={() => onFeedbackClick(complaint)}
        >
          Send Feedback
        </button>
      </div>
    </div>
  );
};

export default ComplaintCard;
