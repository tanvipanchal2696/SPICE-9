import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container section empty-state">

      <div className="empty-icon">🔎</div>

      <h1>404 - Page Not Found</h1>

      <p>
        Sorry! The page you are looking for does not exist.
      </p>

      <Link to="/" className="button button-primary">
        Go to Home
      </Link>

    </section>
  );
}

export default NotFound;