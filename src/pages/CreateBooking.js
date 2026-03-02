import React, { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const CreateBooking = ({
  resources,
  user,
  addBooking,
  maintenance,
  isUnderMaintenance,
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const availableResources = useMemo(
    () => (resources || []).filter((r) => !isUnderMaintenance?.(r.id)),
    [resources, isUnderMaintenance]
  );

  const preselectedId = searchParams.get("resource");
  const preselected = preselectedId ? parseInt(preselectedId, 10) : null;
  const initialResourceId =
    preselected && availableResources.some((r) => r.id === preselected)
      ? preselected
      : availableResources[0]?.id ?? 0;

  const [form, setForm] = useState({
    resource_id: initialResourceId,
    start_datetime: "",
    end_datetime: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.resource_id || !form.start_datetime || !form.end_datetime) return;
    addBooking({
      resource_id: Number(form.resource_id),
      start_datetime: form.start_datetime.replace("T", " ").slice(0, 19),
      end_datetime: form.end_datetime.replace("T", " ").slice(0, 19),
    });
    navigate("/bookings");
  };

  return (
    <div className="list-container create-booking-page">
      <h2>Create booking</h2>
      <p className="page-subtitle">
        Select a resource and choose start & end date/time. Resources under maintenance are not listed.
      </p>

      <form onSubmit={handleSubmit} className="add-form booking-form">
        <div className="input-group">
          <label htmlFor="resource_id">Resource</label>
          <select
            id="resource_id"
            name="resource_id"
            value={form.resource_id}
            onChange={handleChange}
            required
          >
            <option value="">Select resource</option>
            {availableResources.map((r) => (
              <option key={r.id} value={r.id}>
                {r.resource_name ?? r.name} (Building {r.building_id}, Floor {r.floor_number})
              </option>
            ))}
          </select>
        </div>
        <div className="input-group">
          <label htmlFor="start_datetime">Start date & time</label>
          <input
            id="start_datetime"
            name="start_datetime"
            type="datetime-local"
            value={form.start_datetime}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="end_datetime">End date & time</label>
          <input
            id="end_datetime"
            name="end_datetime"
            type="datetime-local"
            value={form.end_datetime}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="add-btn">Create booking</button>
          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/bookings")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBooking;
