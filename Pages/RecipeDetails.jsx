
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getRecipeDetails } from "../services/recipeApi";
import { useApp } from "../context/AppContext";

import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

function RecipeDetails() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { favourites, toggleFavourite } = useApp();

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");

    getRecipeDetails(id)
      .then((data) => {
        if (active) {
          setRecipe(data.meals?.[0] || null);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container section">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container section">
        <p className="error-message">{error}</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container section">
        <EmptyState message="This menu item could not be found." />
      </div>
    );
  }

  const isFavourite = favourites.some(
    (item) => item.idMeal === recipe.idMeal
  );

  return (
    <section className="container section detail-page">

      <Link to="/explore" className="back-link">
        ← Back to Menu
      </Link>

      <div className="detail-layout">

        <div className="detail-image">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
          />
        </div>

        <div className="detail-info">

          <span className="eyebrow">
            SPICE 9
          </span>

          <h1>{recipe.strMeal}</h1>

          <p className="detail-category">
            🍽️ {recipe.strCategory}
          </p>

          <p>
            Enjoy {recipe.strMeal} at Spice 9.
            Explore our restaurant menu and discover
            more delicious food options.
          </p>

          <div className="detail-price">
            <span>Menu Price</span>
            <h2>₹{recipe.strPrice}</h2>
          </div>

          <button
            type="button"
            className="button button-primary"
            onClick={() => toggleFavourite(recipe)}
          >
            {isFavourite
              ? "❤️ Saved to Favourites"
              : "🤍 Add to Favourites"}
          </button>

          <div className="detail-meta">
            <span>🍴 Spice 9</span>
          </div>

        </div>
      </div>

      <div className="ingredients-instructions">

        <section className="ingredients-panel">
          <h2>About This Food</h2>

          <p>
            {recipe.description ||
              `${recipe.strMeal} is available in the Spice 9 menu.`}
          </p>

          <p>
            <strong>Category:</strong>{" "}
            {recipe.strCategory}
          </p>

          <p>
            <strong>Price:</strong>{" "}
            ₹{recipe.strPrice}
          </p>
        </section>

        <section className="instructions-panel">
          <h2>Explore More Food</h2>

          <p>
            Discover more delicious dishes from
            our restaurant menu.
          </p>

          <Link
            to="/explore"
            className="button button-outline"
          >
            Explore Full Menu →
          </Link>
        </section>

      </div>

    </section>
  );
}

export default RecipeDetails;
