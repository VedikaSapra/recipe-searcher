import React, { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchRecipes = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    try {
      const API_KEY = process.env.REACT_APP_API_KEY;
      const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=12&addRecipeInformation=true&apiKey=${API_KEY}`
      );

      if (!response.ok) throw new Error("Failed to fetch recipes");

      const data = await response.json();

      if (data.results.length === 0) {
        setError("No recipes found. Try a different keyword!");
      }

      // Filter out recipes without a valid sourceUrl
      const filteredResults = data.results.filter(
        (recipe) => recipe.sourceUrl && recipe.sourceUrl.trim() !== ""
      );

      setRecipes(filteredResults);
    } catch (err) {
      setError("Error fetching recipes. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>🍽 Recipe Search App</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search for recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && searchRecipes()}
        />
        <button onClick={searchRecipes}>Search</button>
      </div>

      {loading && <p className="loading">Loading recipes...</p>}
      {error && <p className="error">{error}</p>}

      <div className="recipe-list">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <img
              src={recipe.image || "https://via.placeholder.com/300?text=No+Image"}
              alt={recipe.title}
            />
            <h3>{recipe.title}</h3>
            <p>⏱ {recipe.readyInMinutes} mins</p>
            <a
              href={recipe.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="view-btn"
            >
              View Recipe
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
