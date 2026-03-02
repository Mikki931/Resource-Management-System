import React from "react";

// Simple mock data following your schema idea
const mockManufactureData = [
  {
    resource_id: 1,
    resource_name: "Lecture Hall Projector",
    resource_type: "Electronics",
    building_name: "Academic Block A",
    floor_number: 2,
    status: "Active",
  },
  {
    resource_id: 2,
    resource_name: "Library Bookshelf",
    resource_type: "Furniture",
    building_name: "Library",
    floor_number: 1,
    status: "Inactive",
  },
];

const Manufacture = () => {
  return (
    <div className="list-container">
      <h2>Manufacture / Inventory Overview</h2>
      <table className="resource-table">
        <thead>
          <tr>
            <th>Resource ID</th>
            <th>Resource Name</th>
            <th>Type</th>
            <th>Building</th>
            <th>Floor</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {mockManufactureData.map((row) => (
            <tr key={row.resource_id}>
              <td>{row.resource_id}</td>
              <td>{row.resource_name}</td>
              <td>{row.resource_type}</td>
              <td>{row.building_name}</td>
              <td>{row.floor_number}</td>
              <td>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Manufacture;

