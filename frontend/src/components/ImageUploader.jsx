import { useDropzone } from "react-dropzone";

function ImageUploader({ setImages }) {
  const onDrop = (acceptedFiles) => {
    const urls = acceptedFiles.map((file) =>
      URL.createObjectURL(file)
    );

    setImages((prev) => [...prev, ...urls]);
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  return (
    <div {...getRootProps()} style={{ border: "2px dashed gray", padding: 20 }}>
      <input {...getInputProps()} />
      <p>Drag & drop images here</p>
    </div>
  );
}

export default ImageUploader;