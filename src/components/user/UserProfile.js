import React, { useState } from "react";

const UserProfile = () => {
  // User state
  const [user, setUser] = useState({
    name: "User Name",
    email: "user@example.com",
    avatar: "https://i.pravatar.cc/150?img=5",
    joined: "February 2025",
  });

  const [editing, setEditing] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  // Handle avatar change
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="admin-profile">
      {" "}
      {/* reuse admin-profile container */}
      <div className="profile-card">
        {" "}
        {/* reuse profile-card */}
        <div className="avatar-section">
          <img src={user.avatar} alt="User Avatar" className="profile-avatar" />

          {editing && (
            <>
              <input
                type="file"
                accept="image/*"
                id="avatar-upload-user"
                onChange={handleAvatarChange}
                style={{ display: "none" }}
              />
              <label htmlFor="avatar-upload-user" className="avatar-btn">
                Choose Photo
              </label>
              {selectedFileName && (
                <p className="avatar-filename">{selectedFileName}</p>
              )}
            </>
          )}
        </div>
        {editing ? (
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            className="profile-input"
          />
        ) : (
          <h2 className="profile-name">{user.name}</h2>
        )}
        {editing ? (
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            className="profile-input"
          />
        ) : (
          <p className="profile-email">{user.email}</p>
        )}
        <p className="profile-joined">Joined: {user.joined}</p>
        <button
          className="profile-edit-btn"
          onClick={() => setEditing(!editing)}
        >
          {editing ? "Save Changes" : "Edit Profile"}
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
