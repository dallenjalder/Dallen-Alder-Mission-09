// App.jsx -- root component that ties together Header, TeamList, and the JSON data
// The JSON import below is how we pull data from a file instead of hardcoding a const

import teamsData from "./CollegeBasketballTeams.json";
import Header from "./Header";
import TeamList from "./TeamList";

function App() {
  // teamsData.teams is the array of team objects from the JSON file
  const teams = teamsData.teams;

  return (
    <div>
      {/* Component #1: site heading */}
      <Header />

      {/* Component #3: list of team cards (which renders Component #2 inside it) */}
      <TeamList teams={teams} />
    </div>
  );
}

export default App;
