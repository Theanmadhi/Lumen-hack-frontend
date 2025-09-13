import React, { useState } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  const [subscription, setSubscription] = useState("Standard Plan");

  const handleUpgrade = () => {
    setSubscription("Premium Plan");
  };

  const handleDowngrade = () => {
    setSubscription("Basic Plan");
  };

  const handleCancel = () => {
    setSubscription("No active subscription");
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Subscription Dashboard</h1>
      <div className="current-plan">
        <strong>Current Plan:</strong> {subscription}
      </div>

      <div className="actions-container">
        <button className="btn upgrade-btn" onClick={handleUpgrade}>
          Upgrade
        </button>
        <button className="btn downgrade-btn" onClick={handleDowngrade}>
          Downgrade
        </button>
        <button className="btn cancel-btn" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

