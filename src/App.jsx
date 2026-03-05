// App.jsx -- root component that uses Header, TeamList, and TeamCard directly
// Importing the JSON file is how we pull data from a file instead of hardcoding a const

import teamsData from "./CollegeBasketballTeams.json";
import Header from "./Header";
import TeamList from "./TeamList";
import TeamCard from "./TeamCard";

function App() {
  // teamsData.teams is the array of team objects from the JSON file
  const teams = teamsData.teams;

  return (
    <div>
      {/* Component #1: site heading */}
      <Header />

      {/* Component #2 (TeamList) wraps all Component #3 (TeamCard) instances */}
      <TeamList>
        {/* Map over every team and render a TeamCard -- tid is a unique ID from the JSON */}
        {teams.map((team) => (
          <TeamCard
            key={team.tid}
            school={team.school}
            name={team.name}
            city={team.city}
            state={team.state}
          />
        ))}
      </TeamList>
    </div>
  );
}

export default App;
