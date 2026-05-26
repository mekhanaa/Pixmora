import { useState } from "react";
export default function Toolbar({
  handleImageUpload,
  deleteSelected,
  setCanvasSize,
  setBlankCanvas
}) {
  const [showCanvasMenu, setShowCanvasMenu] = useState(false);
  const [showCropMenu, setShowCropMenu] = useState(false);
  const handleRatio = (w, h) => {
    setCanvasSize(w, h);
    setShowCanvasMenu(false);
  };
  const handleCropRatio = (ratio) => {
    cropImage(ratio);
    setShowCropMenu(false);
  };
  return (
    <div className="toolbar">
      {/* SELECT IMAGES */}
      <input
        type="file"
        accept="image/*"
        id="imageUpload"
        multiple
        onChange={handleImageUpload}
        style={{ display: "none" }}
      />
      <label htmlFor="imageUpload">
        Select Images
      </label>
      {/* DELETE */}
      <button onClick={deleteSelected}>
        Delete
      </button>
      {/* CANVAS SIZE */}
      <div className="canvas-wrapper">
        <button onClick={() => setShowCanvasMenu((prev) => !prev)}>
          Canvas
        </button>
        {showCanvasMenu && (
          <div className="canvas-menu">
            <button onClick={() => handleRatio(500, 500)}>
              1:1
            </button>
            <button onClick={() => handleRatio(800, 450)}>
              16:9
            </button>
            <button onClick={() => handleRatio(500, 625)}>
              4:5
            </button>
            <button onClick={() => handleRatio(600, 800)}>
              3:4
            </button>
            <button
              onClick={() => {
                setBlankCanvas();
                setShowCanvasMenu(false);
              }}
            >
              Blank
            </button>
          </div>
        )}
      </div>
      {/* CROP MENU */}



    </div>

  );

}