import React from "react";
import { Link } from "react-router-dom";
import List from "./List";

const listProps = (p) => ({
  resources: p.resources,
  resourceTypes: p.resourceTypes,
  buildings: p.buildings,
  maintenance: p.maintenance,
  isUnderMaintenance: p.isUnderMaintenance,
  user: p.user,
});

const AdminDashboardView = (props) => {
  const { resources } = props;
  const stats = [
    { name: "Total Resources", value: resources.length },
    { name: "Buildings", value: props.buildings?.length ?? 0 },
    { name: "Active Maintenance", value: props.maintenance?.filter((m) => ["Pending", "Scheduled", "In Progress"].includes(m.status)).length ?? 0 },
    { name: "Upcoming Bookings", value: 5 },
  ];

  return (
    <>
      <div className="dashboard-actions">
        <Link to="/add">
          <button className="add-btn">+ Add Resource</button>
        </Link>
      </div>

      <div className="stats-cards">
        {stats.map((stat, idx) => (
          <div className="stat-card" key={idx}>
            <h3>{stat.value}</h3>
            <p>{stat.name}</p>
          </div>
        ))}
      </div>

      <List {...listProps(props)} />
    </>
  );
};

const UserDashboardView = (props) => {
  const { resources } = props;
  const listRes = resources;

  return (
    <div className="user-dashboard">
      <h2 className="dashboard-title">Welcome back</h2>
      <p className="dashboard-subtitle">
        Here are resources currently available to you.
      </p>
      <List {...listProps({ ...props, resources: listRes })} />
    </div>
  );
};

export default function Dashboard({
  resources,
  user,
  resourceTypes,
  buildings,
  maintenance,
  isUnderMaintenance,
}) {
  const isAdmin = user?.role === "admin";
  const props = {
    resources,
    user,
    resourceTypes: resourceTypes ?? [],
    buildings: buildings ?? [],
    maintenance: maintenance ?? [],
    isUnderMaintenance: isUnderMaintenance ?? (() => false),
  };

  return (
    <div className="dashboard">
      {isAdmin ? (
        <AdminDashboardView {...props} />
      ) : (
        <UserDashboardView {...props} />
      )}
    </div>
  );
}
