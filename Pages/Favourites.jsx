
import { Link } from "react-router-dom";

import { useApp } from "../context/AppContext";

import RecipeCard from "../components/RecipeCard";
import EmptyState from "../components/EmptyState";

function Favourites() {
  const { favourites, toggleFavourite } = useApp();

  return (
    <section className="section container page-section">

      <span className="eyebrow">
        SPICE 9
      </span>

      <h1 className="page-title">
        My Favourite Food ❤️
      </h1>

      <p className="page-intro">
        Your favourite Spice 9 dishes,
        saved together in one place.
      </p>

      {favourites.length > 0 ? (
        <>
          <p className="results-count">
            {favourites.length} favourite food item(s)
          </p>

          <div className="recipe-grid">

            {favourites.map((recipe) => (
              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                isFavourite={true}
                onToggleFavourite={toggleFavourite}
              />
            ))}

          </div>
        </>
      ) : (
        <>
          <EmptyState
            message="You haven't saved any favourite food items yet. Explore our menu and save the dishes you love!"
          />

          <div className="center-action">
            <Link
              to="/explore"
              className="button button-primary"
            >
              Explore Our Menu
            </Link>
          </div>
        </>
      )}

    </section>
  );
}

export default Favourites;
