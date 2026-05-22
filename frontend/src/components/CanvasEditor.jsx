// components/CanvasEditor.jsx

import { useEffect, useRef } from "react";

import { Canvas, FabricImage } from "fabric";

import Toolbar from "./Toolbar";
import Sidebar from "./Sidebar";

export default function CanvasEditor() {

  const canvasRef = useRef(null);

  const fabricRef = useRef(null);

  useEffect(() => {

    const canvas = new Canvas(canvasRef.current, {
      width: 1000,
      height: 550,
      backgroundColor: "#ffffff",
    });

    fabricRef.current = canvas;

    return () => {
      canvas.dispose();
    };

  }, []);

  const handleImageUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = async (event) => {

      const img = await FabricImage.fromURL(
        event.target.result
      );

      img.set({
        left: 100,
        top: 100,
        scaleX: 0.3,
        scaleY: 0.3,
      });

      fabricRef.current.add(img);

      fabricRef.current.renderAll();
    };

    reader.readAsDataURL(file);
  };

  return (

    <div className="canvas-section">

      <div className="editor-top">

        <h1>Create Your Collage</h1>

        <p>
          Upload images and create
          beautiful collages freely.
        </p>

      </div>

      <Toolbar
        handleImageUpload={handleImageUpload}
      />

      <div className="editor-workspace">

        <Sidebar />

        <div className="canvas-container">

          <canvas ref={canvasRef}></canvas>

        </div>

      </div>

    </div>
  );
}