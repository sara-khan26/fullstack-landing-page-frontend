import { useState } from "react";
import API from "../../services/api";
import ImageCropper from "./ImageCropper";

const AdminClients = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [designation, setDesignation] = useState("");
  const [imageSrc, setImageSrc] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    setImageSrc(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!croppedImage) {
      alert("Please crop the image first");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("designation", designation);
    formData.append("image", croppedImage);

    try {
      await API.post("/clients", formData);
      alert("Client added successfully");
    } catch {
      alert("Error adding client");
    }
  };

  return (
    <div className="admin-page">
      <h2>Add Client</h2>

      <form className="admin-form" onSubmit={handleSubmit}>
        <input type="file" onChange={handleImageSelect} required />

        {imageSrc && (
          <ImageCropper
            image={imageSrc}
            setCroppedImage={setCroppedImage}
          />
        )}

        <input
          type="text"
          placeholder="Client Name"
          onChange={(e) => setName(e.target.value)}
          required
        />

        <textarea
          placeholder="Client Description"
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Designation"
          onChange={(e) => setDesignation(e.target.value)}
          required
        />

        <button type="submit">Add Client</button>
      </form>
    </div>
  );
};

export default AdminClients;
