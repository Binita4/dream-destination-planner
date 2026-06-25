import { useState } from "react";
import destinationImages from "../destinationImages";

function DestinationCard({
  place,
  deleteDestination,
  editDestination,
}) {
  const [isEditing, setIsEditing] =
    useState(false);

  const [editedPlace, setEditedPlace] =
    useState(place);

  const image =
    destinationImages[
      place.destination.replace(/\s/g, "")
    ] ||
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";

  const handleSave = () => {
    editDestination(editedPlace);
    setIsEditing(false);
  };

  return (
    <div className="card">
      <img
        src={image}
        alt={place.destination}
        className="destination-image"
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={editedPlace.destination}
            onChange={(e) =>
              setEditedPlace({
                ...editedPlace,
                destination: e.target.value,
              })
            }
          />

          <input
            type="number"
            value={editedPlace.budget}
            onChange={(e) =>
              setEditedPlace({
                ...editedPlace,
                budget: e.target.value,
              })
            }
          />

          <select
            value={editedPlace.priority}
            onChange={(e) =>
              setEditedPlace({
                ...editedPlace,
                priority: e.target.value,
              })
            }
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button onClick={handleSave}>
            Save
          </button>
        </>
      ) : (
        <>
          <h3>📍 {place.destination}</h3>

          <p>🌍 Country: {place.country}</p>

          <p>💰 Budget: ₹{place.budget}</p>

          <p>📅 Date: {place.date}</p>


          <button
            onClick={() =>
              setIsEditing(true)
            }
          >
            ✏️ Edit
          </button>
        </>
      )}

      <button
        onClick={() =>
          deleteDestination(place.id)
        }
      >
        ❌ Delete
      </button>
    </div>
  );
}

export default DestinationCard;