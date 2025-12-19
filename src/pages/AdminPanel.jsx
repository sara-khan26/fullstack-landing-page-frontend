import { useState } from "react";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminProjects from "../components/admin/AdminProjects";
import AdminClients from "../components/admin/AdminClients";
import AdminContacts from "../components/admin/AdminContacts";
import AdminSubscribers from "../components/admin/AdminSubscribers";
import "../components/admin/admin.css"; // 👈 make sure this is imported

const AdminPanel = () => {
  const [active, setActive] = useState("projects");

  const renderComponent = () => {
    switch (active) {
      case "projects":
        return <AdminProjects />;
      case "clients":
        return <AdminClients />;
      case "contacts":
        return <AdminContacts />;
      case "subscribers":
        return <AdminSubscribers />;
      default:
        return <AdminProjects />;
    }
  };

  return (
    <div className="admin-container">
      <AdminSidebar setActive={setActive} />
      <div className="admin-content">
        {renderComponent()}
      </div>
    </div>
  );
};

export default AdminPanel;
