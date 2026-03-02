import React from "react";
import { useParams, Link } from "react-router-dom";

export default function ResourceDetails({
  resources,
  resourceTypes = [],
  buildings = [],
  facilities = [],
  cupboards = [],
  shelves = [],
  maintenance = [],
  user,
  isUnderMaintenance,
}) {
  const { id } = useParams();
  const resourceId = parseInt(id, 10);
  const resource = (resources || []).find(
    (r) => r.id === resourceId || r.id?.toString() === id
  );

  const getTypeName = (typeId) =>
    resourceTypes.find((t) => t.resource_type_id === typeId)?.type_name ?? resource?.type ?? "—";
  const getBuildingName = (buildingId) =>
    buildings.find((b) => b.building_id === buildingId)?.building_name ?? resource?.address ?? "—";

  if (!resource) {
    return (
      <div className="resource-details-page">
        <p style={{ color: "white" }}>Resource not found</p>
      </div>
    );
  }

  const name = resource.resource_name ?? resource.name;
  const typeId = resource.resource_type_id ?? resource.type;
  const buildingId = resource.building_id;
  const floorNumber = resource.floor_number;
  const description = resource.description ?? "";

  const resourceFacilities = facilities.filter((f) => f.resource_id === resource.id);
  const resourceCupboards = cupboards.filter((c) => c.resource_id === resource.id);
  const resourceMaintenance = maintenance.filter((m) => m.resource_id === resource.id);
  const underMaint = isUnderMaintenance?.(resource.id);

  return (
    <div className="resource-details-page">
      <h1>{name}</h1>

      {resource.photo && (
        <img
          src={resource.photo}
          alt={name}
          className="resource-photo"
        />
      )}

      <div className="resource-info">
        <p><strong>Type:</strong> {typeof typeId === "number" ? getTypeName(typeId) : typeId}</p>
        <p><strong>Location:</strong> {getBuildingName(buildingId)}, Floor {floorNumber ?? "—"}</p>
        <p><strong>Description:</strong> {description || "—"}</p>
      </div>

      {underMaint && (
        <div className="resource-maintenance-warning">
          ⛔ This resource is currently under maintenance. Booking is not available.
        </div>
      )}

      {/* Facilities */}
      {resourceFacilities.length > 0 && (
        <section className="resource-section">
          <h2 className="section-title">🛠️ Facilities</h2>
          <ul className="facility-list">
            {resourceFacilities.map((f) => (
              <li key={f.facility_id} className="facility-item">
                <strong>{f.facility_name}</strong>: {f.details}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Storage: Cupboards & Shelves */}
      {resourceCupboards.length > 0 && (
        <section className="resource-section">
          <h2 className="section-title">🗄️ Resource structure (storage)</h2>
          <p className="section-desc">Cupboards linked to this resource and their shelves.</p>
          {resourceCupboards.map((cup) => {
            const cupShelves = shelves.filter((s) => s.cupboard_id === cup.cupboard_id);
            return (
              <div key={cup.cupboard_id} className="cupboard-block">
                <h3 className="cupboard-name">{cup.cupboard_name}</h3>
                <p className="cupboard-meta">Total shelves: {cup.total_shelves}</p>
                <table className="shelf-table">
                  <thead>
                    <tr>
                      <th>Shelf #</th>
                      <th>Capacity</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cupShelves.map((s) => (
                      <tr key={s.shelf_id}>
                        <td>{s.shelf_number}</td>
                        <td>{s.capacity}</td>
                        <td>{s.description ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </section>
      )}

      {/* Maintenance schedule */}
      {resourceMaintenance.length > 0 && (
        <section className="resource-section">
          <h2 className="section-title">🔧 Maintenance schedule</h2>
          <ul className="maintenance-list">
            {resourceMaintenance.map((m) => (
              <li key={m.maintenance_id} className="maintenance-item">
                <strong>{m.maintenance_type}</strong> — {m.scheduled_date} — Status: {m.status}
                {m.notes && <span className="maintenance-notes"> — {m.notes}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="resource-actions">
        {!underMaint && (
          <Link to={`/bookings/new?resource=${resource.id}`} className="book-resource-btn">
            📅 Book this resource
          </Link>
        )}
        {user?.role === "admin" && (
          <Link to={`/edit/${resource.id}`}>
            <button type="button" className="edit-btn">Edit</button>
          </Link>
        )}
      </div>
    </div>
  );
}
