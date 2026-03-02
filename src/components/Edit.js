import React, { useState } from "react";

const EditResourceForm = ({ resource, updateResource, navigate }) => {
  const [name, setName] = useState(resource.resource_name || resource.name || "");
  const [type, setType] = useState(resource.type ?? resource.resource_type_id ?? "");
  const [status, setStatus] = useState(resource.status || "Active");
  const [photo, setPhoto] = useState(resource.photo || "");
  const [address, setAddress] = useState(resource.address || "");
  const [description, setDescription] = useState(resource.description || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    updateResource({
      ...resource,
      name,
      resource_name: name,
      type,
      resource_type_id: typeof type === "number" ? type : resource.resource_type_id,
      status,
      photo,
      address,
      description,
    });

    alert("Resource updated successfully!"); // feedback
    navigate("/"); // go back to dashboard
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Edit Resource</h2>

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
        Update Resource
      </button>
    </form>
  );
};

export default EditResourceForm;
