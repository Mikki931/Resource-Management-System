// Schema-aligned mock data for Resource Booking & Management System

export const resourceTypes = [
  { resource_type_id: 1, type_name: "Room" },
  { resource_type_id: 2, type_name: "Lab" },
  { resource_type_id: 3, type_name: "Cupboard" },
  { resource_type_id: 4, type_name: "Equipment" },
];

export const buildings = [
  { building_id: 1, building_name: "Academic Block A", building_number: "Bldg A", total_floors: 3 },
  { building_id: 2, building_name: "Library", building_number: "Bldg B", total_floors: 2 },
  { building_id: 3, building_name: "Lab Complex", building_number: "Bldg C", total_floors: 2 },
];

export const resources = [
  {
    id: 1,
    resource_name: "Lecture Hall 101",
    resource_type_id: 1,
    building_id: 1,
    floor_number: 1,
    description: "Large lecture hall with seating for 120. Ideal for seminars and lectures.",
    photo: "https://assets.new.siemens.com/siemens/assets/api/uuid:0cb5ab7e-727d-4129-87e0-184815e47fb6/width:3840/quality:high/Digital-Building-Lifecycle-visual-RGB.jpg",
  },
  {
    id: 2,
    resource_name: "Computer Lab 1",
    resource_type_id: 2,
    building_id: 3,
    floor_number: 1,
    description: "Fully equipped computer lab with 30 workstations, LAN and software suite.",
    photo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
  },
  {
    id: 3,
    resource_name: "Storage Cupboard S1",
    resource_type_id: 3,
    building_id: 1,
    floor_number: 2,
    description: "Central storage cupboard for lab equipment and supplies.",
    photo: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800",
  },
  {
    id: 4,
    resource_name: "Projector Unit P1",
    resource_type_id: 4,
    building_id: 1,
    floor_number: 1,
    description: "Portable projector with HDMI and wireless connectivity.",
    photo: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=800",
  },
];

export const facilities = [
  { facility_id: 1, resource_id: 1, facility_name: "AC", details: "Central AC, thermostat controlled." },
  { facility_id: 2, resource_id: 1, facility_name: "Projector", details: "Ceiling-mounted 4K projector with screen." },
  { facility_id: 3, resource_id: 1, facility_name: "Wi-Fi", details: "Campus Wi-Fi, high bandwidth." },
  { facility_id: 4, resource_id: 1, facility_name: "Power backup", details: "UPS for 2 hours." },
  { facility_id: 5, resource_id: 2, facility_name: "AC", details: "Room AC." },
  { facility_id: 6, resource_id: 2, facility_name: "Wi-Fi", details: "Lab LAN and Wi-Fi." },
  { facility_id: 7, resource_id: 4, facility_name: "Wi-Fi", details: "Wireless casting supported." },
];

export const cupboards = [
  { cupboard_id: 1, resource_id: 3, cupboard_name: "Electronics Shelf Unit", total_shelves: 4 },
  { cupboard_id: 2, resource_id: 3, cupboard_name: "Consumables Unit", total_shelves: 3 },
];

export const shelves = [
  { shelf_id: 1, cupboard_id: 1, shelf_number: 1, capacity: 20, description: "Top shelf - small items" },
  { shelf_id: 2, cupboard_id: 1, shelf_number: 2, capacity: 15, description: "Medium equipment" },
  { shelf_id: 3, cupboard_id: 1, shelf_number: 3, capacity: 10, description: "Heavy items" },
  { shelf_id: 4, cupboard_id: 1, shelf_number: 4, capacity: 25, description: "Bottom - bulk" },
  { shelf_id: 5, cupboard_id: 2, shelf_number: 1, capacity: 30, description: "Stationery" },
  { shelf_id: 6, cupboard_id: 2, shelf_number: 2, capacity: 20, description: "Consumables" },
  { shelf_id: 7, cupboard_id: 2, shelf_number: 3, capacity: 15, description: "Reserved" },
];

export const maintenance = [
  {
    maintenance_id: 1,
    resource_id: 2,
    maintenance_type: "Inspection",
    scheduled_date: "2026-02-15",
    status: "Pending",
    notes: "Quarterly hardware and network check.",
  },
  {
    maintenance_id: 2,
    resource_id: 4,
    maintenance_type: "Repair",
    scheduled_date: "2026-02-01",
    status: "In Progress",
    notes: "Lamp replacement and calibration.",
  },
];

export const bookings = [
  {
    booking_id: 1,
    resource_id: 1,
    user_id: 2,
    start_datetime: "2026-02-10T09:00:00",
    end_datetime: "2026-02-10T11:00:00",
    status: "Approved",
    approver_id: 1,
    created_at: "2026-02-01T10:00:00",
  },
  {
    booking_id: 2,
    resource_id: 2,
    user_id: 2,
    start_datetime: "2026-02-12T14:00:00",
    end_datetime: "2026-02-12T16:00:00",
    status: "Pending",
    approver_id: null,
    created_at: "2026-02-02T09:00:00",
  },
  {
    booking_id: 3,
    resource_id: 1,
    user_id: 2,
    start_datetime: "2026-02-15T10:00:00",
    end_datetime: "2026-02-15T12:00:00",
    status: "Rejected",
    approver_id: 1,
    created_at: "2026-02-01T11:00:00",
  },
];
