import { useEffect } from "react";
import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "./ProductCard";

export const ProductList = function ({
  selectedCategory,
  page,
  setTotal,
  setLimit,
  limit,
}) {
  const { data, isLoading, isError, error, isFetching } = useProducts(
    selectedCategory,
    page,
    limit,
  );

  useEffect(() => {
    if (data) {
      setTotal(data.total);
    }
  }, [data]);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <>
      <h1>Product List</h1>
      <ul>
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </>
  );
};
