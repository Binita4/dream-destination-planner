import { useState, useEffect } from "react";
import DestinationForm from "./components/DestinationForm";
import DestinationCard from "./components/DestinationCard";
import "./App.css";

function App() {
  const [destinations, setDestinations] = useState(() => {
    const savedData = localStorage.getItem("destinations");
    return savedData ? JSON.parse(savedData) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Save to Local Storage
  useEffect(() => {
    localStorage.setItem(
      "destinations",
      JSON.stringify(destinations)
    );
  }, [destinations]);

  // Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // Add Destination
  const addDestination = (newDestination) => {
    setDestinations([...destinations, newDestination]);
  };

  // Delete Destination
  const deleteDestination = (id) => {
    setDestinations(
      destinations.filter(
        (place) => place.id !== id
      )
    );
  };

  // Edit Destination
  const editDestination = (updatedPlace) => {
    setDestinations(
      destinations.map((place) =>
        place.id === updatedPlace.id
          ? updatedPlace
          : place
      )
    );
  };

  // Search Filter
  const filteredDestinations =
    destinations.filter((place) =>
      place.destination
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );

  // Total Budget
  const totalBudget = destinations.reduce(
    (total, place) =>
      total + Number(place.budget),
    0
  );

  return (
    <div className="container">

      {/* Hero Section */}
      <div className="hero">
        <h1>🌍Explore your Dream Destinations</h1>

        <p>
          Plan, organize and track your future
          adventures around the world.
        </p>
      </div>

      {/* Dark Mode Button */}
      <button
        className="dark-mode-btn"
        onClick={() =>
          setDarkMode(!darkMode)
        }
      >
        {darkMode
          ? "☀️ Light Mode"
          : "🌙 Dark Mode"}
      </button>

      <h2>
        Total Planned Budget: ₹
        {totalBudget}
      </h2>

      <h3>
        Total Destinations:
        {" "}
        {destinations.length}
      </h3>

      {/* Search */}
      <input
        className="search-box"
        type="text"
        placeholder="Search destination..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
      />

      {/* Form */}
      <DestinationForm
        addDestination={addDestination}
      />

      {/* Cards */}
      <div className="card-container">
        {filteredDestinations.map((place) => (
          <DestinationCard
            key={place.id}
            place={place}
            deleteDestination={
              deleteDestination
            }
            editDestination={
              editDestination
            }
          />
        ))}
      </div>

      {/* Footer */}
      <footer>
        ✈️ Dream Destination Planner |
        Built with React
      </footer>
    </div>
  );
}

export default App;