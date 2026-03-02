import React, { useState } from "react";

const AdminProfile = () => {
  // Admin state
  const [admin, setAdmin] = useState({
    name: "Admin Name",
    role: "Administrator",
    email: "admin@resourcehub.com",
    avatar: "https://i.pravatar.cc/150?img=3",
    joined: "January 2025",
  });

  const [editing, setEditing] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState(""); // for file name display

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdmin({ ...admin, [name]: value });
  };

  // Handle avatar change
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAdmin({ ...admin, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="admin-profile">
      <div className="profile-card">
        <div className="avatar-section">
          <img
            src={admin.avatar}
            alt="Admin Avatar"
            className="profile-avatar"
          />

          {editing && (
            <>
              {/* Hidden real file input */}
              <input
                type="file"
                accept="image/*"
                id="avatar-upload"
                onChange={handleAvatarChange}
                style={{ display: "none" }}
              />
              {/* Custom file button */}
              <label htmlFor="avatar-upload" className="avatar-btn">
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
            value={admin.name}
            onChange={handleChange}
            className="profile-input"
          />
        ) : (
          <h2 className="profile-name">{admin.name}</h2>
        )}

        {editing ? (
          <input
            type="text"
            name="role"
            value={admin.role}
            onChange={handleChange}
            className="profile-input"
          />
        ) : (
          <p className="profile-role">{admin.role}</p>
        )}

        {editing ? (
          <input
            type="email"
            name="email"
            value={admin.email}
            onChange={handleChange}
            className="profile-input"
          />
        ) : (
          <p className="profile-email">{admin.email}</p>
        )}

        <p className="profile-joined">Joined: {admin.joined}</p>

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

export default AdminProfile;
