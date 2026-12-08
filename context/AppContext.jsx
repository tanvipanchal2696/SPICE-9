import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recipeFavourites")) || [];
    } catch {
      return [];
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("recipeDarkMode") === "true";
  });

  useEffect(() => {
    localStorage.setItem(
      "recipeFavourites",
      JSON.stringify(favourites)
    );
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem("recipeDarkMode", darkMode);

    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleFavourite = (recipe) => {
    setFavourites((previous) => {
      const alreadySaved = previous.some(
        (item) => item.idMeal === recipe.idMeal
      );

      if (alreadySaved) {
        return previous.filter(
          (item) => item.idMeal !== recipe.idMeal
        );
      }

      return [...previous, recipe];
    });
  };

  const toggleDarkMode = () => {
    setDarkMode((previous) => !previous);
  };

  return (
    <AppContext.Provider
      value={{
        favourites,
        toggleFavourite,
        darkMode,
        toggleDarkMode
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}