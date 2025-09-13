
import React from "react";
import "./Profile.css";

const userProfile = {
  name: "John Doe",
  email: "john.doe@example.com",
  avatarUrl: "https://i.pravatar.cc/150?img=3", // example avatar image
  bio: "Web developer with a passion for creating interactive applications.",
};

const ProfilePage = () => {
  return (
    <div className="profile-page-container">
      {<div className="profile-card">
        <img className="profile-avatar" src={userProfile.avatarUrl} alt="Profile avatar" />
        <h1 className="profile-name">{userProfile.name}</h1>
        <p className="profile-email">{userProfile.email}</p>
        <p className="profile-bio">{userProfile.bio}</p>
        <button className="profile-edit-btn">Edit Profile</button>
      </div> }
    </div>
  );
};

export default ProfilePage;

