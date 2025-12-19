import { useEffect, useState } from "react";
import API from "../../services/api";

const AdminSubscribers = () => {
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    API.get("/subscribe")
      .then((res) => setSubscribers(res.data))
      .catch(() => console.log("Error fetching subscribers"));
  }, []);

  return (
    <div className="admin-page">
      <h2>Newsletter Subscribers</h2>

      <ul>
        {subscribers.map((sub) => (
          <li key={sub._id}>{sub.email}</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminSubscribers;
