// TeamCard component -- displays info for a single basketball team
// Props: school (string), name (mascot string), city (string), state (string)

function TeamCard({ school, name, city, state }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      margin: "8px",
      width: "220px",
      backgroundColor: "#f9f9f9",
      boxShadow: "2px 2px 6px rgba(0,0,0,0.1)"
    }}>
      {/* School name */}
      <h3 style={{ margin: "0 0 6px 0", color: "#1a3a6e" }}>{school}</h3>

      {/* Mascot */}
      <p style={{ margin: "4px 0", color: "#213547" }}>
        <strong>Mascot:</strong> {name}
      </p>

      {/* Location */}
      <p style={{ margin: "4px 0", color: "#213547" }}>
        <strong>Location:</strong> {city}, {state}
      </p>
    </div>
  );
}

export default TeamCard;
