// Header component -- displays the site title and description at the top of the page

function Header() {
  return (
    <header style={{
      backgroundColor: "#1a3a6e",
      color: "white",
      padding: "24px",
      textAlign: "center"
    }}>
      <h1>NCAA College Basketball Teams</h1>
      <p>Browse every college basketball program -- school name, mascot, and location.</p>
    </header>
  );
}

export default Header;
