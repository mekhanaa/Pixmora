import { useEffect, useRef, useState } from "react";
import { Canvas, FabricImage, Rect, filters } from "fabric";
import Toolbar from "./toolbar";

export default function CanvasEditor() {
  const canvasRef = useRef(null);
  const fabricRef = useRef(null);
  const [showCropMenu, setShowCropMenu] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  useEffect(() => {
    const canvas = new Canvas(canvasRef.current, {
      width: 800,
      height: 500,
      backgroundColor: "#ffffff",
    });
    fabricRef.current = canvas;
    return () => canvas.dispose();
  }, []);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    files.forEach((file, i) => {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const img = await FabricImage.fromURL(event.target.result);
        img.set({ left: 100 + i * 30, top: 100 + i * 30, scaleX: 0.25, scaleY: 0.25 });
        fabricRef.current.add(img);
        fabricRef.current.renderAll();
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const deleteSelected = () => {
    const canvas = fabricRef.current;
    const obj = canvas.getActiveObject();
    if (obj) { canvas.remove(obj); canvas.renderAll(); }
  };

  const rotateSelected = () => {
    const canvas = fabricRef.current;
    const obj = canvas.getActiveObject();
    if (obj) { obj.rotate((obj.angle || 0) + 15); canvas.renderAll(); }
  };

const cropBoxRef = useRef(null);
const originalImageRef = useRef(null);

const startCrop = (ratio = null) => {
  const canvas = fabricRef.current;
  const obj = canvas.getActiveObject();

  if (!obj || obj.type !== "image") return;

  originalImageRef.current = obj;

  // remove old crop box
  if (cropBoxRef.current) {
    canvas.remove(cropBoxRef.current);
  }

  const imgWidth = obj.getScaledWidth();
  const imgHeight = obj.getScaledHeight();

  let cropWidth = imgWidth * 0.7;
  let cropHeight = imgHeight * 0.7;

  // ratios
  if (ratio === "1:1") {
    cropHeight = cropWidth;
  }

  if (ratio === "16:9") {
    cropHeight = cropWidth * (9 / 16);
  }

  if (ratio === "4:5") {
    cropHeight = cropWidth * (5 / 4);
  }

  if (ratio === "3:4") {
    cropHeight = cropWidth * (4 / 3);
  }

  const cropRect = new Rect({
    left: obj.left + 30,
    top: obj.top + 30,

    width: cropWidth,
    height: cropHeight,

    fill: "rgba(0,0,0,0.2)",
    stroke: "#38bdf8",
    strokeWidth: 2,

    cornerColor: "#38bdf8",
    cornerSize: 12,
    transparentCorners: false,

    hasRotatingPoint: false,
    lockRotation: true,
  });

  cropBoxRef.current = cropRect;

  canvas.add(cropRect);
  canvas.setActiveObject(cropRect);

  canvas.renderAll();
};

const applyCrop = () => {
  const canvas = fabricRef.current;

  const image = originalImageRef.current;
  const cropBox = cropBoxRef.current;

  if (!image || !cropBox) return;

  const scaleX = image.scaleX;
  const scaleY = image.scaleY;

  image.set({
    cropX: (cropBox.left - image.left) / scaleX,
    cropY: (cropBox.top - image.top) / scaleY,

    width: cropBox.width * cropBox.scaleX / scaleX,
    height: cropBox.height * cropBox.scaleY / scaleY,
  });

  canvas.remove(cropBox);

  cropBoxRef.current = null;

  canvas.renderAll();
};

const startFreeCrop = () => {
  startCrop("free");
};

const cropImage = (ratio) => {
  startCrop(ratio);
};

const resetCrop = () => {
  const canvas = fabricRef.current;

  const image = originalImageRef.current;

  if (!image) return;

  image.set({
    cropX: 0,
    cropY: 0,
    width: image._element.naturalWidth,
    height: image._element.naturalHeight,
  });

 canvas.discardActiveObject();

if (cropBoxRef.current) {
  canvas.remove(cropBoxRef.current);
  cropBoxRef.current = null;
}

  canvas.renderAll();
};

const applyFilter = async (type) => {
  const canvas = fabricRef.current;

  const obj = canvas.getActiveObject();

  if (!obj || obj.type !== "image") return;

  obj.filters = [];

  switch (type) {

    case "normal":
      obj.filters = [];
      break;

    case "bw":
      obj.filters.push(
        new filters.Grayscale()
      );
      break;

    case "vintage":
      obj.filters.push(
        new filters.Sepia()
      );
      break;

    case "warm":
      obj.filters.push(
        new filters.Brightness({
          brightness: 0.08
        })
      );
      break;

    case "cool":
      obj.filters.push(
        new filters.Contrast({
          contrast: 0.12
        })
      );
      break;
    default:
      break;
  }

  obj.applyFilters();

  canvas.renderAll();
};

  // Fabric v6 correct way to resize
  const setCanvasSize = (width, height) => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.setDimensions({ width, height });
    canvas.renderAll();
  };

  const setBlankCanvas = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.getObjects().slice().forEach((obj) => canvas.remove(obj));
    canvas.setDimensions({ width: 800, height: 500 });
    canvas.setBackgroundColor("#ffffff", canvas.renderAll.bind(canvas));
  };

  return (
    <div className="canvas-section">
      <div className="editor-top">
        <h1>Create Your Collage</h1>
        <p>Upload images and create beautiful collages freely.</p>
      </div>
      <Toolbar
        handleImageUpload={handleImageUpload}
        deleteSelected={deleteSelected}
        setCanvasSize={setCanvasSize}
        setBlankCanvas={setBlankCanvas}
      />
      <div className="tools-bar">

  {/* CROP */}
  <div className="canvas-wrapper">
      <button onClick={() => setShowCropMenu((prev) => !prev)}>
      Crop
    </button>
    {showCropMenu && (
      <div className="canvas-menu">
        <button onClick={() => cropImage("1:1")}>
          1:1
        </button>
        <button onClick={() => cropImage("16:9")}>
          16:9
        </button>
        <button onClick={() => cropImage("4:5")}>
          4:5
        </button>
        <button onClick={() => cropImage("3:4")}>
          3:4
        </button>
        <button onClick={startFreeCrop}>
          Free
        </button>
        <button onClick={resetCrop}>
          Normal
        </button>
        <button onClick={applyCrop}>
  Apply
</button>
      </div>
    )}
  </div>
  {/* ROTATE */}
  <button onClick={rotateSelected}>
    Rotate
  </button>
  <div className="canvas-wrapper">

  <button
    onClick={() =>
      setShowFilterMenu((prev) => !prev)
    }
  >
    Filters
  </button>

  {showFilterMenu && (
    <div className="canvas-menu">

      <button
        onClick={() => applyFilter("normal")}
      >
        Normal
      </button>

      <button
        onClick={() => applyFilter("bw")}
      >
        B&W
      </button>

      <button
        onClick={() => applyFilter("vintage")}
      >
        Vintage
      </button>

      <button
        onClick={() => applyFilter("warm")}
      >
        Warm
      </button>

      <button
        onClick={() => applyFilter("cool")}
      >
        Cool
      </button>
    </div>
  )}

</div>
  <button>
    Templates
  </button>
</div>
      <div className="canvas-container">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}