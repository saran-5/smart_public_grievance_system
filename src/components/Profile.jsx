import React from "react";

const Profile = ({ user }) => {
  return (
    <div className="complaint-form">
      <h2 style={{ marginBottom: "30px" }}>User Profile</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "20px",
          alignItems: "start",
        }}
      >
        <div
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            background: "#3498db",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "36px",
            color: "white",
            fontWeight: "bold",
          }}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <div style={{ marginBottom: "25px" }}>
            <h3 style={{ color: "#2c3e50", marginBottom: "5px" }}>
              {user.name}
            </h3>
            <p style={{ color: "#7f8c8d" }}>
              {user.role === "admin" ? "System Administrator" : "Citizen User"}
            </p>
          </div>

          <div style={{ display: "grid", gap: "15px" }}>
            <div>
              <strong>Email:</strong> {user.email}
            </div>
            {user.department && (
              <div>
                <strong>Department:</strong> {user.department}
              </div>
            )}
            <div>
              <strong>User ID:</strong> {user.id}
            </div>
            <div>
              <strong>Last Login:</strong>{" "}
              {new Date(user.loginTime).toLocaleString()}
            </div>
            <div>
              <strong>Account Type:</strong>{" "}
              {user.role === "admin" ? "Administrator" : "Citizen"}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          background: "#f8f9fa",
          borderRadius: "8px",
        }}
      >
        <h4 style={{ marginBottom: "15px", color: "#2c3e50" }}>
          About Smart Public Grievance System
        </h4>
        <p style={{ lineHeight: "1.6", marginBottom: "15px" }}>
          This platform enables citizens to report public issues efficiently and
          track their resolution in real-time. Our goal is to bridge the gap
          between the public and authorities through transparent and accountable
          grievance management.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          <div>
            <i
              className="fas fa-bolt"
              style={{ color: "#3498db", marginRight: "8px" }}
            ></i>
            <strong>Fast Service</strong>
          </div>
          <div>
            <i
              className="fas fa-eye"
              style={{ color: "#3498db", marginRight: "8px" }}
            ></i>
            <strong>Transparent Process</strong>
          </div>
          <div>
            <i
              className="fas fa-chart-line"
              style={{ color: "#3498db", marginRight: "8px" }}
            ></i>
            <strong>Real-time Tracking</strong>
          </div>
          <div>
            <i
              className="fas fa-shield-alt"
              style={{ color: "#3498db", marginRight: "8px" }}
            ></i>
            <strong>Accountability</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
