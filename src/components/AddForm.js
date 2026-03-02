import React, { useState } from "react";

const AddForm = ({ addResource }) => {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("Active");
  const [photo, setPhoto] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !type.trim()) return;

    addResource({
      id: Date.now(),
      name,
      type,
      status,
      photo,
      address,
      description,
    });

    alert("Resource added successfully!"); // feedback

    // reset fields
    setName("");
    setType("");
    setStatus("Active");
    setPhoto("");
    setAddress("");
    setDescription("");
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add New Resource</h2>

      <input
        type="text"
        placeholder="Resource Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Resource Type"
        value={type}
        onChange={(e) => setType(e.target.value)}
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>
      <input
        type="text"
        placeholder="Photo URL"
        value={photo}
        onChange={(e) => setPhoto(e.target.value)}
      />
      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <textarea
        placeholder="Short Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="4"
      />

      <button type="submit" className="add-btn">
        Add Resource
      </button>
    </form>
  );
};

export default AddForm;
