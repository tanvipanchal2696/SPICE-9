
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  searchRecipes,
  getRandomRecipe
} from "../services/recipeApi";

import { useApp } from "../context/AppContext";

import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";

function Home() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { favourites, toggleFavourite } = useApp();
  const navigate = useNavigate();

  const restaurantCategories = [
    {
      name: "Paneer Special",
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=687"
    },
    {
      name: "Chinese Food",
      image:
        "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600"
    },
    {
      name: "Biryani & Rice",
      image:
        "https://images.unsplash.com/photo-1788620867015-3ad1c776b8c3?q=80&w=1167"
    },
    {
      name: "Beverages",
      image:
        "https://images.unsplash.com/photo-1630409346699-79481a79db52?w=600"
    }
  ];

  useEffect(() => {
    searchRecipes("")
      .then((data) => {
        setRecipes((data.meals || []).slice(0, 4));
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSearch = () => {
    if (search.trim()) {
      navigate(
        `/explore?search=${encodeURIComponent(search)}`
      );
    } else {
      navigate("/explore");
    }
  };

  const surpriseMe = async () => {
    try {
      const data = await getRandomRecipe();

      if (data.meals?.length > 0) {
        navigate(`/recipe/${data.meals[0].idMeal}`);
      }
    } catch {
      setError("Unable to load a food item. Please try again.");
    }
  };

  return (
    <>
      {/* Restaurant Hero Section */}

      <section className="hero">
        <div className="container hero-content">

          <div className="hero-copy">

            <span className="eyebrow">
              WELCOME TO SPICE 9
            </span>

            <h1>
              Delicious Food,
              <br />
              <span>Beautiful Moments.</span>
            </h1>

            <p>
              Enjoy delicious Indian and Chinese dishes,
              refreshing drinks and special meals at
              Spice 9.
            </p>

            <SearchBar
              search={search}
              setSearch={setSearch}
              onSearch={handleSearch}
            />

            <div className="hero-buttons">

              <Link
                to="/explore"
                className="button button-primary"
              >
                Explore Our Menu
              </Link>

              <button
                type="button"
                className="button button-outline hero-surprise"
                onClick={surpriseMe}
              >
                ✨ Surprise Me
              </button>

            </div>

          </div>

          <div className="hero-art">
            <img
              src="https://images.unsplash.com/photo-1589778655375-3e622a9fc91c?q=80"
              alt="Delicious restaurant food"
            />
          </div>

        </div>
      </section>

      {/* Restaurant Information */}

      <section className="container section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              A GREAT PLACE TO EAT
            </span>

            <h2>Welcome to Recipe</h2>
          </div>
        </div>

        <p className="page-intro">
          Explore our wide variety of vegetarian dishes,
          Chinese food, Indian specialties, snacks,
          beverages and desserts.
        </p>
      </section>

      {/* Food Categories */}

      <section className="section container">

        <div className="section-heading">
          <div>
            <span className="eyebrow">
              EXPLORE OUR MENU
            </span>

            <h2>Our Food Categories</h2>
          </div>

          <Link to="/explore" className="text-link">
            View Full Menu →
          </Link>
        </div>

        <div className="recipe-grid">

          {restaurantCategories.map((item) => (
            <Link
              to={`/explore?search=${encodeURIComponent(
                item.name === "Paneer Special"
                  ? "Paneer"
                  : item.name === "Chinese Food"
                  ? "Chinese"
                  : item.name === "Biryani & Rice"
                  ? "Biryani"
                  : "Tikka"
              )}`}
              className="recipe-card"
              key={item.name}
            >

              <img
                src={item.image}
                alt={item.name}
                className="recipe-image"
              />

              <div className="recipe-card-content">
                <h3>{item.name}</h3>
                <p>Explore delicious food options</p>
              </div>

            </Link>
          ))}

        </div>

      </section>

      {/* Popular Food Items */}

      <section className="section container">

        <div className="section-heading">
          <div>
            <span className="eyebrow">
              CUSTOMER FAVOURITES
            </span>

            <h2>Popular Food Items</h2>
          </div>

          <Link to="/explore" className="text-link">
            Explore All →
          </Link>
        </div>

        {loading && <Loader />}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {!loading && !error && (
          <div className="recipe-grid">

            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                isFavourite={favourites.some(
                  (item) => item.idMeal === recipe.idMeal
                )}
                onToggleFavourite={toggleFavourite}
              />
            ))}

          </div>
        )}

      </section>

      {/* Restaurant Special Banner */}

      <section className="tip-banner container">

        <div>
          <span className="eyebrow">
            SPECIAL FOOD EXPERIENCE
          </span>

          <h2>Good Food, Great Memories!</h2>

          <p>
            Discover your favourite dishes from
            the Recipe Finder menu.
          </p>
        </div>

        <Link
          to="/explore"
          className="button button-primary"
        >
          View Our Menu
        </Link>

      </section>

    </>
  );
}

export default Home;
