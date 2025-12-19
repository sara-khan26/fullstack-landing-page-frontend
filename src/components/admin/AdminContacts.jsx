import { useEffect, useState } from "react";
import API from "../../services/api";

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    API.get("/contact")
      .then((res) => setContacts(res.data))
      .catch(() => console.log("Error fetching contacts"));
  }, []);

  return (
    <div className="admin-page">
      <h2>Contact Form Responses</h2>

      <table>
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>City</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((contact) => (
            <tr key={contact._id}>
              <td>{contact.fullName}</td>
              <td>{contact.email}</td>
              <td>{contact.mobile}</td>
              <td>{contact.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminContacts;
