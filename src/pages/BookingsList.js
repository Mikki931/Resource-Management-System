import React from "react";
import { Link } from "react-router-dom";

const formatDateTime = (dt) => {
  if (!dt) return "—";
  const d = typeof dt === "string" ? dt.replace("T", " ").slice(0, 16) : dt;
  return d;
};

const formatCreated = (dt) => {
  if (!dt) return "—";
  return typeof dt === "string" ? dt.replace("T", " ").slice(0, 19) : dt;
};

const BookingsList = ({
  bookings,
  resources,
  user,
  updateBookingStatus,
}) => {
  const isAdmin = user?.role === "admin";
  const userId = user?.id ?? 2;

  const myBookings = isAdmin ? bookings : bookings.filter((b) => b.user_id === userId);
  const getResourceName = (resourceId) =>
    resources.find((r) => r.id === resourceId)?.resource_name ??
    resources.find((r) => r.id === resourceId)?.name ??
    `Resource #${resourceId}`;

  return (
    <div className="list-container">
      <h2>{isAdmin ? "Manage Bookings" : "My Bookings"}</h2>
      <p className="page-subtitle">
        {isAdmin
          ? "Approve, reject, or change status of bookings."
          : "View your booking status and creation time."}
      </p>
      {!isAdmin && (
        <div className="list-toolbar">
          <Link to="/bookings/new" className="add-btn link-btn">+ Create booking</Link>
        </div>
      )}

      <div className="table-wrap">
        <table className="resource-table">
          <thead>
            <tr>
              <th>Resource</th>
              <th>Start</th>
              <th>End</th>
              <th>Status</th>
              <th>Created at</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {myBookings.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="empty-cell">
                  No bookings found.
                </td>
              </tr>
            ) : (
              myBookings.map((b) => (
                <tr key={b.booking_id}>
                  <td>{getResourceName(b.resource_id)}</td>
                  <td>{formatDateTime(b.start_datetime)}</td>
                  <td>{formatDateTime(b.end_datetime)}</td>
                  <td>
                    <span className={`booking-status status-${b.status?.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>{formatCreated(b.created_at)}</td>
                  {isAdmin && (
                    <td>
                      {b.status === "Pending" && (
                        <>
                          <button
                            type="button"
                            className="btn-approve"
                            onClick={() => updateBookingStatus(b.booking_id, "Approved")}
                          >
                            Approve
                          </button>
                          {" "}
                          <button
                            type="button"
                            className="btn-reject"
                            onClick={() => updateBookingStatus(b.booking_id, "Rejected")}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {b.status !== "Pending" && (
                        <select
                          className="status-select"
                          value={b.status}
                          onChange={(e) =>
                            updateBookingStatus(b.booking_id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Approved">Approved</option>
                          <option value="Rejected">Rejected</option>
                          <option value="Cancelled">Cancelled</option>
                          <option value="Completed">Completed</option>
                        </select>
                      )}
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

export default BookingsList;
