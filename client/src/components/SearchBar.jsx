import React from "react";

function SearchBar({ city, setCity, onSearch }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={onSearch}>
        Search Weather
      </button>
    </div>
  );
}

export default SearchBar;
