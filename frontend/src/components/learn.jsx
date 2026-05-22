export default function Learn({ setSection }) {
  return (
    <div className="page">

      <div className="page-top">
        <button onClick={() => setSection("hero")}>
          Home
        </button>
      </div>

      <div className="learn-section">
        <h1>Learn Pixmora</h1>
        <p>Learn how to use all features here.</p>
      </div>

    </div>
  );
}