import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import AddResource from "./pages/AddResource";
import EditResource from "./pages/EditResource";
import Layout from "./Layout";
import List from "./pages/List";
import Dashboard from "./pages/Dashboard";
import ResourceDetails from "./components/ResourceDetails";
import Login from "./pages/Login";
import AdminProfile from "./components/AdminProfile";
import Manufacture from "./pages/Manufacture";
import BookingsList from "./pages/BookingsList";
import CreateBooking from "./pages/CreateBooking";
import MaintenanceList from "./pages/MaintenanceList";
import {
  resourceTypes,
  buildings,
  resources as initialResources,
  facilities,
  cupboards,
  shelves,
  maintenance as initialMaintenance,
  bookings as initialBookings,
} from "./data/mockData";

function App() {
  const [user, setUser] = useState(null);
  const [resources, setResources] = useState(initialResources);
  const [maintenance, setMaintenance] = useState(initialMaintenance);
  const [bookings, setBookings] = useState(initialBookings);

  const addResource = (resource) => {
    const nextId = (resources.length ? Math.max(...resources.map((r) => r.id)) : 0) + 1;
    setResources([
      ...resources,
      {
        id: nextId,
        resource_name: resource.name,
        resource_type_id: resource.resource_type_id ?? 1,
        building_id: resource.building_id ?? 1,
        floor_number: resource.floor_number ?? 1,
        description: resource.description ?? "",
        photo: resource.photo ?? "",
      },
    ]);
  };

  const updateResource = (updatedResource) => {
    setResources(
      resources.map((r) =>
        r.id === updatedResource.id
          ? { ...r, ...updatedResource, resource_name: updatedResource.resource_name ?? updatedResource.name }
          : r
      )
    );
  };

  const isUnderMaintenance = (resourceId) =>
    maintenance.some(
      (m) =>
        m.resource_id === resourceId &&
        ["Pending", "Scheduled", "In Progress"].includes(m.status)
    );

  const addBooking = (booking) => {
    const nextId = Math.max(0, ...bookings.map((b) => b.booking_id)) + 1;
    setBookings([
      ...bookings,
      {
        booking_id: nextId,
        resource_id: booking.resource_id,
        user_id: user?.id ?? 2,
        start_datetime: booking.start_datetime,
        end_datetime: booking.end_datetime,
        status: "Pending",
        approver_id: null,
        created_at: new Date().toISOString().slice(0, 19).replace("T", " "),
      },
    ]);
  };

  const updateBookingStatus = (bookingId, status, approverId = null) => {
    setBookings(
      bookings.map((b) =>
        b.booking_id === bookingId
          ? { ...b, status, approver_id: approverId ?? user?.id }
          : b
      )
    );
  };

  const addMaintenance = (record) => {
    const nextId = Math.max(0, ...maintenance.map((m) => m.maintenance_id)) + 1;
    setMaintenance([
      ...maintenance,
      {
        maintenance_id: nextId,
        resource_id: record.resource_id,
        maintenance_type: record.maintenance_type,
        scheduled_date: record.scheduled_date,
        status: record.status || "Pending",
        notes: record.notes || "",
      },
    ]);
  };

  const updateMaintenanceStatus = (maintenanceId, status) => {
    setMaintenance(
      maintenance.map((m) =>
        m.maintenance_id === maintenanceId ? { ...m, status } : m
      )
    );
  };

  // ✅ PROTECTED ROUTE
  const ProtectedRoute = ({ user }) => {
    return user ? <Outlet context={{ user }} /> : <Navigate to="/login" />;
  };

  return (
    <Router>
      <Routes>
        {/* LOGIN FIRST */}
        <Route path="/login" element={<Login setUser={setUser} />} />

        {/* PROTECTED DASHBOARD */}
        <Route element={<ProtectedRoute user={user} />}>
          <Route element={<Layout />}>
            <Route
              path="/"
              element={
                <Dashboard
                  resources={resources}
                  user={user}
                  resourceTypes={resourceTypes}
                  buildings={buildings}
                  maintenance={maintenance}
                  isUnderMaintenance={isUnderMaintenance}
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                <Dashboard
                  resources={resources}
                  user={user}
                  resourceTypes={resourceTypes}
                  buildings={buildings}
                  maintenance={maintenance}
                  isUnderMaintenance={isUnderMaintenance}
                />
              }
            />
            <Route
              path="/resources"
              element={
                <List
                  resources={resources}
                  resourceTypes={resourceTypes}
                  buildings={buildings}
                  maintenance={maintenance}
                  isUnderMaintenance={isUnderMaintenance}
                  user={user}
                />
              }
            />
            <Route path="/manufacture" element={<Manufacture />} />
            <Route path="/bookings" element={<BookingsList bookings={bookings} resources={resources} user={user} updateBookingStatus={updateBookingStatus} />} />
            <Route
              path="/bookings/new"
              element={
                <CreateBooking
                  resources={resources}
                  user={user}
                  addBooking={addBooking}
                  maintenance={maintenance}
                  isUnderMaintenance={isUnderMaintenance}
                />
              }
            />
            <Route
              path="/maintenance"
              element={
                <MaintenanceList
                  maintenance={maintenance}
                  resources={resources}
                  user={user}
                  addMaintenance={addMaintenance}
                  updateMaintenanceStatus={updateMaintenanceStatus}
                />
              }
            />
            <Route
              path="/add"
              element={
                <AddResource resources={resources} addResource={addResource} />
              }
            />
            <Route path="/profile" element={<AdminProfile />} />
            <Route
              path="/resources/:id"
              element={
                <ResourceDetails
                  resources={resources}
                  resourceTypes={resourceTypes}
                  buildings={buildings}
                  facilities={facilities}
                  cupboards={cupboards}
                  shelves={shelves}
                  maintenance={maintenance}
                  user={user}
                  isUnderMaintenance={isUnderMaintenance}
                />
              }
            />
            <Route
              path="/edit/:id"
              element={
                <EditResource
                  resources={resources}
                  updateResource={updateResource}
                />
              }
            />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
