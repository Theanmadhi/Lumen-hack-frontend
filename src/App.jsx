import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import PlanCard from "./components/Plancard/Plancard";
import Subscriptioncard from "./components/Subcriptioncard/Subscriptioncard";
import ProfilePage from "./components/Profile/Profile";
import Dashboard from "./components/Dashboard/Dashboard";
import Footer from "./components/Footer/Footer";

const AboutPage = () => <div>About Page</div>;
const ContactPage = () => <div>Contact Page</div>;
const TermsPage = () => <div>Terms & Conditions</div>;

function App() {
  return (
    <div
      className="app-container"
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          {/* User routes */}
          <Route path="/" element={null} />
          <Route path="/plans" element={<PlanCard />} />
          <Route path="/manage-subscription" element={<Subscriptioncard />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />  {/* Dashboard route added */}

          {/* Redirect unknown routes to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
