import { useState } from "react";
import { ProductList } from "./ProductList";
import { ProductFilters } from "./ProductFilters";

export const Shop = function () {
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <>
      <ProductFilters
        setSelectedCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
      />
      <ProductList selectedCategory={selectedCategory} />
    </>
  );
};
