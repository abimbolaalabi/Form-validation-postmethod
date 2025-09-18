import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>👋 Welcome to Your Dashboard</h1>
        <p>You are now logged in!</p>

        <div className="quick-links">
          <h3>Quick Links</h3>
          <ul>
            <li><button className="link-btn">Profile</button></li>
            <li><button className="link-btn">Settings</button></li>
            <li><button className="link-btn logout">Logout</button></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
