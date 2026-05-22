export default function About({ setSection }) {
  return (
    <div className="page">

      <div className="page-top">
        <button onClick={() => setSection("hero")}>
          Home
        </button>
      </div>

      <div className="about-section">
        <h1>About Pixmora</h1>
        <p>
          Pixmora is a creative collage and editing platform.
        </p>
      </div>

    </div>
  );
}