
function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange
}) {
  return (
    <div className="category-filter">

      <button
        type="button"
        className={selectedCategory === "" ? "active" : ""}
        onClick={() => onCategoryChange("")}
        aria-pressed={selectedCategory === ""}
      >
        All Menu
      </button>

      {categories.map((category) => (
        <button
          type="button"
          key={category.strCategory}
          className={
            selectedCategory === category.strCategory
              ? "active"
              : ""
          }
          onClick={() =>
            onCategoryChange(category.strCategory)
          }
          aria-pressed={
            selectedCategory === category.strCategory
          }
        >
          {category.strCategory}
        </button>
      ))}

    </div>
  );
}

export default CategoryFilter;
