// TeamList component -- wraps all team cards in a flex layout container
// Accepts children so App can pass TeamCard components directly into it

function TeamList({ children }) {
  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",        // cards wrap to the next row when the row is full
      justifyContent: "center",
      padding: "16px"
    }}>
      {children}
    </div>
  );
}

export default TeamList;
