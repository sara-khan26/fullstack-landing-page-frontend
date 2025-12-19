import Cropper from "react-easy-crop";
import { useState, useCallback } from "react";

const ImageCropper = ({ image, setCroppedImage }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const createImage = (url) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.src = url;
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = (error) => reject(error);
    });

  const cropImage = async () => {
    if (!croppedAreaPixels) return;

    const imageElement = await createImage(image);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = 300;
    canvas.height = 200;

    ctx.drawImage(
      imageElement,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      300,
      200
    );

    canvas.toBlob((blob) => {
      if (!blob) return;

      const file = new File([blob], "project.jpg", {
        type: "image/jpeg",
      });

      setCroppedImage(file);
      alert("Image cropped successfully");
    }, "image/jpeg");
  };

  return (
    <div>
      <div style={{ position: "relative", width: 300, height: 200 }}>
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={3 / 2}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
        />
      </div>

      <button
        type="button"
        onClick={cropImage}
        className="mt-3 px-5 py-2 rounded-md bg-gray-600 text-white font-medium 
             hover:bg-gray-700 transition duration-200"
      >
        click to Crop Image
      </button>
    </div>
  );
};

export default ImageCropper;
