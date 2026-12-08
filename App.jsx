import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import Explore from "./Pages/Explore";
import RecipeDetails from "./Pages/RecipeDetails";
import Favourites from "./Pages/Favourites";
import About from "./Pages/About";
import NotFound from "./Pages/NotFound";

import { useApp } from "./context/AppContext";

import "./App.css";

function App() {
  const { darkMode, toggleDarkMode } = useApp();

  return (
    <div className="app">

      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/explore" element={<Explore />} />

          <Route
            path="/recipe/:id"
            element={<RecipeDetails />}
          />

          <Route
            path="/favourites"
            element={<Favourites />}
          />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

    </div>
  );
}

export default App;