import { useState } from "react";
import API from "../../services/api";
import ImageCropper from "./ImageCropper";

const AdminProjects = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageSrc, setImageSrc] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    setImageSrc(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("image", croppedImage);

    try {
      await API.post("/projects", formData);
      alert("Project added with cropped image");
    } catch {
      alert("Error");
    }
  };




  return (
    <div className="admin-page">
      <h2>Add Project</h2>

      <input type="file" onChange={handleImageSelect} />

      {imageSrc && (
        <ImageCropper
          image={imageSrc}
          setCroppedImage={setCroppedImage}
        />
      )}

      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Project Name"
          onChange={(e) => setName(e.target.value)}
          required
        />
        <textarea
          placeholder="Project Description"
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit">Add Project</button>
      </form>
    </div>
  );
};

export default AdminProjects;
