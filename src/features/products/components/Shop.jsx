import { useState } from "react";
import { ProductList } from "./ProductList";
import { ProductFilters } from "./ProductFilters";
import { ProductPagination } from "./ProductPagination";

export const Shop = function () {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  return (
    <>
      <ProductFilters
        setSelectedCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
        setPage={setPage}
      />
      <ProductList
        selectedCategory={selectedCategory}
        page={page}
        setTotal={setTotal}
      />
      <ProductPagination page={page} total={total} />
    </>
  );
};
