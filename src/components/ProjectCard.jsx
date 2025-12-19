const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <div className="overflow-hidden">
        <img
          src={`http://localhost:5000/${project.image}`}
          alt={project.name}
          className="w-full h-48 object-cover hover:scale-110 transition duration-300"
        />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {project.name}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        <button className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition">
          Read More
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
