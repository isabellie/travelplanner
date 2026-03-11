import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateTripPlan } from "../api/tripApi.js";

const BUDGET_OPTIONS = [
  { value: "Lavbudsjett (under 5 000 kr)", label: "Lavbudsjett (under 5 000 kr)" },
  { value: "Middels budsjett (5 000–15 000 kr)", label: "Middels budsjett (5 000–15 000 kr)" },
  { value: "Høybudsjett (over 15 000 kr)", label: "Høybudsjett (over 15 000 kr)" },
];

function TripForm() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [interests, setInterests] = useState("");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1].value);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const data = await generateTripPlan({ destination, interests, budget });
      navigate("/result", {
        state: { tripPlan: data.tripPlan, destination, interests, budget },
      });
    } catch (err) {
      setError(err.message || "Noe gikk galt. Prøv igjen.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="destination">Reisemål</label>
        <input
          id="destination"
          type="text"
          placeholder="F.eks. Roma, Japan, Barcelona..."
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="interests">Interesser</label>
        <textarea
          id="interests"
          placeholder="F.eks. mat, kultur, friluftsliv, historiske steder, shopping..."
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
          required
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="budget">Budsjett</label>
        <select
          id="budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          disabled={loading}
        >
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="error-message">{error}</p>}

      <button type="submit" className="btn btn-primary" disabled={loading || !destination.trim() || !interests.trim()}>
        {loading ? (
          <>
            <span className="spinner" />
            Lager reiseplan…
          </>
        ) : (
          "Lag reiseplan"
        )}
      </button>
    </form>
  );
}

export default TripForm;
