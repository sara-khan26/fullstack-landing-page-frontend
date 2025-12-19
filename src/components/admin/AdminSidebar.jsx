import "./AdminSidebar.css";

const AdminSidebar = ({ setActive }) => {
  return (
    <div className="admin-sidebar">
      <h2 className="admin-title">Admin Panel</h2>

      <button onClick={() => setActive("projects")}>Projects</button>
      <button onClick={() => setActive("clients")}>Clients</button>
      <button onClick={() => setActive("contacts")}>Contacts</button>
      <button onClick={() => setActive("subscribers")}>Subscribers</button>
    </div>
  );
};

export default AdminSidebar;
