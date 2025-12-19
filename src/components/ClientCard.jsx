const ClientCard = ({ client }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition">
      <img
        src={`http://localhost:5000/${client.image}`}
        alt={client.name}
        className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
      />

      <p className="text-gray-600 text-sm mb-4 italic">
        “{client.description}”
      </p>

      <h4 className="text-lg font-semibold text-gray-800">
        {client.name}
      </h4>

      <span className="text-sm text-gray-500">
        {client.designation}
      </span>
    </div>
  );
};

export default ClientCard;
