import { NavLink } from "react-router-dom";

function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        🍽️ SPICE 9
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/explore">Explore</NavLink>
        <NavLink to="/favourites">Favourites</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>

      <button className="theme-btn" onClick={toggleDarkMode}>
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}

export default Navbar;