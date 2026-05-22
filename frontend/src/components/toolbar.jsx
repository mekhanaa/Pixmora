export default function Toolbar({
  handleImageUpload
}) {

  return (

    <div className="toolbar">

      {/* HIDDEN INPUT */}

      <input
        type="file"
        accept="image/*"
        id="imageUpload"
        onChange={handleImageUpload}
        hidden
      />

      {/* CUSTOM BUTTON */}

      <label
        htmlFor="imageUpload"
        className="custom-upload-btn"
      >
        Select Images
      </label>

      <button>Delete</button>

      <button>Download</button>

      <button>1 : 1</button>

      <button>16 : 9</button>

      <button>4 : 5</button>

      <button>Blank Canvas</button>

    </div>
  );
}