import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "./ProductCard";

export const ProductList = function ({ selectedCategory }) {
  console.log(selectedCategory);
  const { data, isLoading, isError, error, isFetching } =
    useProducts(selectedCategory);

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
