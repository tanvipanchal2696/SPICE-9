function EmptyState({ message }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">🍽️</div>

      <h2>No Recipes Found</h2>

      <p>
        {message || "Try searching for another recipe."}
      </p>
    </div>
  );
}

export default EmptyState;