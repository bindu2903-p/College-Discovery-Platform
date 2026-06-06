import "./App.css";
import React, { useState } from "react";
import colleges from "./colleges.json";

function App() {
  const [rank, setRank] = useState("");
  const [results, setResults] = useState([]);
  const [compareList, setCompareList] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  const predictColleges = () => {
    const rankValue = parseInt(rank);

    if (!rankValue) {
      alert("Please enter a valid rank");
      return;
    }

    const filtered = colleges
      .filter(
        (college) =>
          college.closingRank >= rankValue - 10000 &&
          college.closingRank <= rankValue + 10000
      )
      .sort((a, b) => a.closingRank - b.closingRank)
      .slice(0, 20);

    setResults(filtered);
  };

  const addToCompare = (college) => {
    const exists = compareList.find((c) => c.id === college.id);

    if (exists) {
      alert("College already added!");
      return;
    }

    if (compareList.length < 3) {
      setCompareList([...compareList, college]);
    } else {
      alert("You can compare only 3 colleges.");
    }
  };

  return (
    <div className="container">
      <h1 className="title">🎓 College Discovery Platform</h1>

      <div className="search-box">
        <input
          type="number"
          placeholder="Enter Your Rank"
          value={rank}
          onChange={(e) => setRank(e.target.value)}
        />

        <button onClick={predictColleges}>
          Predict Colleges
        </button>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search College"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <input
          type="text"
          placeholder="Filter by Location"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        />

        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
        >
          <option value="">All Ratings</option>
          <option value="4">4+ Stars</option>
          <option value="4.5">4.5+ Stars</option>
        </select>
      </div>

      {results.length === 0 ? (
        <p className="message">
          Enter your rank and click Predict Colleges.
        </p>
      ) : (
        results
          .filter((college) =>
            college.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .filter((college) =>
            locationFilter === ""
              ? true
              : college.location
                  .toLowerCase()
                  .includes(locationFilter.toLowerCase())
          )
          .filter((college) =>
            ratingFilter === ""
              ? true
              : college.rating >= parseFloat(ratingFilter)
          )
          .map((college) => (
            <div className="card" key={college.id}>
              <h2>{college.name}</h2>

              <div className="info">
                <p>
                  <strong> Branch:</strong> {college.branch}
                </p>

                <p>
                  <strong> Location:</strong> {college.location}
                </p>

                <p>
                  <strong> Rating:</strong> {college.rating}/5
                </p>

                <p>
                  <strong> Fee:</strong> ₹{college.fee}
                </p>

                <p>
                  <strong> Closing Rank:</strong> {college.closingRank}
                </p>
              </div>

              <button
                onClick={() => addToCompare(college)}
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  backgroundColor: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Compare
              </button>

              <br />
              <br />

              <span className="badge">Eligible College</span>
            </div>
          ))
      )}

      {compareList.length > 0 && (
        <div style={{ marginTop: "40px" }}>
          <h2>🏆 College Comparison</h2>

          <table
            border="1"
            cellPadding="10"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "center",
              backgroundColor: "white",
            }}
          >
            <thead>
              <tr>
                <th>Feature</th>
                {compareList.map((college) => (
                  <th key={college.id}>{college.name}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Location</td>
                {compareList.map((college) => (
                  <td key={college.id}>{college.location}</td>
                ))}
              </tr>

              <tr>
                <td>Rating</td>
                {compareList.map((college) => (
                  <td key={college.id}> {college.rating}</td>
                ))}
              </tr>

              <tr>
                <td>Fee</td>
                {compareList.map((college) => (
                  <td key={college.id}>₹{college.fee}</td>
                ))}
              </tr>

              <tr>
                <td>Closing Rank</td>
                {compareList.map((college) => (
                  <td key={college.id}>{college.closingRank}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;