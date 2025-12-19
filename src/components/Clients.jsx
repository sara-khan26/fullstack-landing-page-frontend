import { useEffect, useState } from "react";
import API from "../services/api";
import ClientCard from "./ClientCard";

const Clients = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    API.get("/clients")
      .then((res) => setClients(res.data))
      .catch(() => console.log("Error fetching clients"));
  }, []);

  return (
    <section id="clients" className="py-20 bg-white">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Happy Clients
      </h2>

      <div className="max-w-5xl mx-auto px-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {clients.map((client) => (
          <ClientCard key={client._id} client={client} />
        ))}
      </div>
    </section>
  );
};

export default Clients;
