export default function Navbar({ setSection }) {
  return (
    <div className="navbar">

      <div
        className="logo"
        onClick={() => setSection("hero")}
      >
        Pixmora
      </div>

      <div className="nav-links">
        
        <button onClick={() => setSection("about")}>
          About Us
        </button>

        <button onClick={() => setSection("learn")}>
          Learn
        </button>

        <button onClick={() => setSection("help")}>
          Help Center
        </button>

      </div>

    </div>
  );
}