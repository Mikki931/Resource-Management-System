import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";

const List = ({
  resources,
  resourceTypes = [],
  buildings = [],
  maintenance = [],
  isUnderMaintenance,
  user,
}) => {
  const [typeFilter, setTypeFilter] = useState("");

  const getTypeName = (typeId) => {
    if (typeId == null) return "—";
    if (typeof typeId === "string") return typeId;
    return resourceTypes.find((t) => t.resource_type_id === typeId)?.type_name ?? "—";
  };
  const getBuildingName = (buildingId) =>
    buildings.find((b) => b.building_id === buildingId)?.building_name ?? "—";

  const filtered = useMemo(() => {
    if (!typeFilter) return resources;
    const typeId = parseInt(typeFilter, 10);
    return resources.filter((r) => r.resource_type_id === typeId);
  }, [resources, typeFilter]);

  const truncate = (str, len = 40) =>
    str && str.length > len ? str.slice(0, len) + "…" : str || "—";

  const isAdmin = user?.role === "admin";

  return (
    <div className="list-container">
      <h2>Resources</h2>

      <div className="list-toolbar">
        <label className="filter-label">
          Filter by type:
          <select
            className="filter-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="">All types</option>
            {resourceTypes.map((t) => (
              <option key={t.resource_type_id} value={t.resource_type_id}>
                {t.type_name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="table-wrap">
        <table className="resource-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Building</th>
              <th>Floor</th>
              <th>Description</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => {
              const underMaint = isUnderMaintenance?.(item.id);
              return (
                <tr key={item.id}>
                  <td>
                    <Link to={`/resources/${item.id}`}>
                      {item.resource_name ?? item.name}
                    </Link>
                  </td>
                  <td>{getTypeName(item.resource_type_id ?? item.type)}</td>
                  <td>{getBuildingName(item.building_id)}</td>
                  <td>{item.floor_number ?? "—"}</td>
                  <td>{truncate(item.description)}</td>
                  <td>
                    <span
                      className={
                        underMaint ? "status-under-maintenance" : "status-available"
                      }
                    >
                      {underMaint ? "Under maintenance" : "Available"}
                    </span>
                  </td>
                  <td>
                    <Link to={`/resources/${item.id}`} className="action-link">
                      View
                    </Link>
                    {isAdmin && (
                      <>
                        {" | "}
                        <Link to={`/edit/${item.id}`}>
                          <button type="button" className="edit-btn">
                            Edit
                          </button>
                        </Link>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default List;
