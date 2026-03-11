import { useLocation, useNavigate } from "react-router-dom";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { tripPlan, destination, interests, budget } = location.state || {};

  if (!tripPlan) {
    return (
      <div className="page">
        <div className="card">
          <p>Ingen reiseplan funnet. Gå tilbake og fyll inn skjemaet.</p>
          <br />
          <button className="btn btn-secondary" onClick={() => navigate("/")}>
            ← Tilbake
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <header>
        <h1>🗺️ Din reiseplan</h1>
        <p>Her er din personlige reiseplan laget av AI.</p>
      </header>

      <div className="card">
        <div className="result-meta">
          {destination && <span className="badge">📍 {destination}</span>}
          {budget && <span className="badge">💰 {budget}</span>}
          {interests && <span className="badge">🎯 {interests}</span>}
        </div>

        <hr className="divider" />

        <div className="result-content">{tripPlan}</div>

        <hr className="divider" />

        <button className="btn btn-secondary" onClick={() => navigate("/")}>
          ← Planlegg en ny reise
        </button>
      </div>
    </div>
  );
}

export default ResultPage;
