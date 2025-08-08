import "./App.css";
import Card from "./components/Card";
import "tachyons";
import SearchBox from "./components/SearchBox";
import { robots } from "./components/robots";
import { useState } from "react";

function App() {
  const [searched, setSearched] = useState("");

  const handleChange = (e) => {
    setSearched(e.target.value);
  };

  const search = robots.filter((robot) => {
    return robot.name.toLowerCase().includes(searched.toLowerCase());
  });

  return (
    <div className="tc">
      <h1 className="f1">RoboFriends</h1>
      <SearchBox values={searched} changed={handleChange} />
      <Card robots={search} />
    </div>
  );
}

export default App;
