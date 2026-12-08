
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  searchRecipes,
  getCategories,
  filterByCategory
} from "../services/recipeApi";

import { useApp } from "../context/AppContext";

import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

function Explore() {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [recipes, setRecipes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { favourites, toggleFavourite } = useApp();

  // Load all restaurant categories
  useEffect(() => {
    getCategories()
      .then((data) => {
        setCategories(data.categories || []);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  // Load all menu items
  const loadAllRecipes = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await searchRecipes("");
      setRecipes(data.meals || []);
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Search restaurant food items
  const loadRecipes = async (searchValue) => {
    setLoading(true);
    setError("");

    try {
      const data = await searchRecipes(searchValue);
      setRecipes(data.meals || []);
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter by restaurant category
  const loadCategory = async (categoryValue) => {
    setLoading(true);
    setError("");

    try {
      const data = await filterByCategory(categoryValue);
      setRecipes(data.meals || []);
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial page loading
  useEffect(() => {
    const initialSearch = searchParams.get("search") || "";

    if (initialSearch) {
      loadRecipes(initialSearch);
    } else {
      loadAllRecipes();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Search button
  const handleSearch = () => {
    setCategory("");
    loadRecipes(search.trim());
  };

  // Category selection
  const handleCategoryChange = (value) => {
    setCategory(value);
    setSearch("");

    if (value) {
      loadCategory(value);
    } else {
      loadAllRecipes();
    }
  };

  return (
    <section className="section container page-section">

      <span className="eyebrow">
        SPICE 9
      </span>

      <h1 className="page-title">
        Our Food Menu
      </h1>

      <p className="page-intro">
        Explore delicious food from our restaurant.
        Choose your favourite dish and enjoy!
      </p>

      {/* Search and Category Filters */}

      <div className="explore-controls">

        <SearchBar
          search={search}
          setSearch={setSearch}
          onSearch={handleSearch}
        />

        <CategoryFilter
          categories={categories}
          selectedCategory={category}
          onCategoryChange={handleCategoryChange}
        />

      </div>

      {/* Loading */}

      {loading && <Loader />}

      {/* Error */}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {/* Food Items */}

      {!loading && !error && recipes.length > 0 && (
        <>
          <p className="results-count">
            {recipes.length} menu item(s) found
          </p>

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
        </>
      )}

      {/* No Food Found */}

      {!loading && !error && recipes.length === 0 && (
        <EmptyState
          message="No menu items found. Please try another food name or category."
        />
      )}

    </section>
  );
}

export default Explore;
