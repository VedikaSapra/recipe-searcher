import React from "react";

function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.title} />
      <h3>{recipe.title}</h3>
      <p dangerouslySetInnerHTML={{ __html: recipe.summary.slice(0, 120) + "..." }} />
      <a href={recipe.sourceUrl} target="_blank" rel="noopener noreferrer">
        View Recipe
      </a>
    </div>
  );
}

export default RecipeCard;
