import TripForm from "../components/TripForm.jsx";

function HomePage() {
  return (
    <div className="page">
      <header>
        <h1>✈️ Reiseplanlegger</h1>
        <p>Få en personlig reiseplan laget av AI – tilpasset dine interesser og budsjett.</p>
      </header>

      <div className="card">
        <TripForm />
      </div>
    </div>
  );
}

export default HomePage;
