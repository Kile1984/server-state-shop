export const ProductFilters = function ({
  selectedCategory,
  setSelectedCategory,
}) {
  const handleChange = function (e) {
    setSelectedCategory(e.target.value);
  };
  return (
    <select onChange={handleChange} value={selectedCategory}>
      <option value="">All categories</option>
      <option value="beauty">Beauty</option>
      <option value="furniture">Furniture</option>
      <option value="smartphones">Smartphones</option>
    </select>
  );
};
