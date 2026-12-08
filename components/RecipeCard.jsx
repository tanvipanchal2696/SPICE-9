
import { Link } from "react-router-dom";

function RecipeCard({
  recipe,
  isFavourite,
  onToggleFavourite
}) {
  return (
    <div className="recipe-card">

      <div className="recipe-image-wrapper">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="recipe-image"
          loading="lazy"
        />

        <span className="recipe-category">
          {recipe.strCategory}
        </span>
      </div>

      <div className="recipe-card-content">

        <h3>{recipe.strMeal}</h3>

        <p className="recipe-description">
          {recipe.description || "Fresh and delicious food from Recipe Finder."}
        </p>

        <div className="recipe-price">
          ₹{recipe.strPrice}
        </div>

        <div className="recipe-card-actions">

          <Link
            to={`/recipe/${recipe.idMeal}`}
            className="view-btn"
          >
            View Details
          </Link>

          <button
            type="button"
            className="favourite-btn"
            onClick={() => onToggleFavourite(recipe)}
            aria-label={
              isFavourite
                ? "Remove from favourites"
                : "Add to favourites"
            }
          >
            {isFavourite ? "❤️" : "🤍"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default RecipeCard;
