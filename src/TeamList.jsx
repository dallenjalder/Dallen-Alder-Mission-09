// TeamList component -- renders a TeamCard for every team in the data
// Props: teams (array of team objects from the JSON file)

import TeamCard from "./TeamCard";

function TeamList({ teams }) {
  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",        // cards wrap to next row when the row is full
      justifyContent: "center",
      padding: "16px"
    }}>
      {/* Loop over every team and render a TeamCard -- tid is a unique ID from the JSON */}
      {teams.map((team) => (
        <TeamCard
          key={team.tid}
          school={team.school}
          name={team.name}
          city={team.city}
          state={team.state}
        />
      ))}
    </div>
  );
}

export default TeamList;
