import { useState } from "react";
import "./SearchBar.css";

export default function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("");

  const handleSubmit = () => {
    if (username.trim()) onSearch(username.trim());
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleSubmit}>Search</button>
    </div>
  );
}
