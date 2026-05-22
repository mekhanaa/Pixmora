export default function Help({ setSection }) {
  return (
    <div className="page">

      <div className="page-top">
        <button onClick={() => setSection("hero")}>
          Home
        </button>
      </div>

      <div className="help-section">
        <h1>Help Center</h1>
        <p>Report issues and get support.</p>
      </div>

    </div>
  );
}