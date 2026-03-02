import React, { useState } from "react";

const MaintenanceList = ({
  maintenance,
  resources,
  user,
  addMaintenance,
  updateMaintenanceStatus,
}) => {
  const isAdmin = user?.role === "admin";
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    resource_id: resources?.[0]?.id ?? 0,
    maintenance_type: "Inspection",
    scheduled_date: "",
    status: "Pending",
    notes: "",
  });

  const getResourceName = (id) =>
    resources?.find((r) => r.id === id)?.resource_name ??
    resources?.find((r) => r.id === id)?.name ??
    `Resource #${id}`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addMaintenance({
      resource_id: Number(form.resource_id),
      maintenance_type: form.maintenance_type,
      scheduled_date: form.scheduled_date,
      status: form.status,
      notes: form.notes,
    });
    setForm({
      resource_id: resources?.[0]?.id ?? 0,
      maintenance_type: "Inspection",
      scheduled_date: "",
      status: "Pending",
      notes: "",
    });
    setShowForm(false);
  };

  return (
    <div className="list-container">
      <h2>Maintenance schedule</h2>
      <p className="page-subtitle">
        View maintenance schedules. Resources under maintenance cannot be booked.
      </p>
      {isAdmin && (
        <div className="list-toolbar">
          <button
            type="button"
            className="add-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Cancel" : "+ Add maintenance"}
          </button>
        </div>
      )}

      {isAdmin && showForm && (
        <form onSubmit={handleSubmit} className="add-form maintenance-form">
          <div className="input-group">
            <label>Resource</label>
            <select
              name="resource_id"
              value={form.resource_id}
              onChange={handleChange}
              required
            >
              {resources?.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.resource_name ?? r.name}
                </option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label>Type</label>
            <select
              name="maintenance_type"
              value={form.maintenance_type}
              onChange={handleChange}
            >
              <option value="Inspection">Inspection</option>
              <option value="Repair">Repair</option>
              <option value="Cleaning">Cleaning</option>
            </select>
          </div>
          <div className="input-group">
            <label>Scheduled date</label>
            <input
              name="scheduled_date"
              type="date"
              value={form.scheduled_date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          <div className="input-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Maintenance notes"
              rows={2}
            />
          </div>
          <button type="submit" className="add-btn">Add maintenance</button>
        </form>
      )}

      <div className="table-wrap">
        <table className="resource-table">
          <thead>
            <tr>
              <th>Resource</th>
              <th>Type</th>
              <th>Scheduled date</th>
              <th>Status</th>
              <th>Notes</th>
              {isAdmin && <th>Update status</th>}
            </tr>
          </thead>
          <tbody>
            {maintenance.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="empty-cell">
                  No maintenance records.
                </td>
              </tr>
            ) : (
              maintenance.map((m) => (
                <tr key={m.maintenance_id}>
                  <td>{getResourceName(m.resource_id)}</td>
                  <td>{m.maintenance_type}</td>
                  <td>{m.scheduled_date}</td>
                  <td>
                    <span className={`maintenance-status status-${m.status?.replace(/\s/g, "-")?.toLowerCase()}`}>
                      {m.status}
                    </span>
                  </td>
                  <td>{m.notes || "—"}</td>
                  {isAdmin && (
                    <td>
                      <select
                        className="status-select"
                        value={m.status}
                        onChange={(e) =>
                          updateMaintenanceStatus(m.maintenance_id, e.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaintenanceList;
