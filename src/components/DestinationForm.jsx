import { useState } from "react";

function DestinationForm({ addDestination }) {
  const [destination, setDestination] = useState("");
  const [country, setCountry] = useState("");
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addDestination({
      id: Date.now(),
      destination,
      country,
      budget,
      date,
    });

    setDestination("");
    setCountry("");
    setBudget("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <input
        type="text"
        placeholder="Country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />

      <input
        type="number"
        placeholder="Budget"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button type="submit">
        Add Destination
      </button>
    </form>
  );
}

export default DestinationForm;