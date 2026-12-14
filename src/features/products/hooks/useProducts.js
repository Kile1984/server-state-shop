import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productsApi";

export const useProducts = function (selectedCategory) {
  const productsQuery = useQuery({
    queryKey: ["products", selectedCategory],
    queryFn: () => getProducts(selectedCategory),
    staleTime: 60_000,
  });

  return productsQuery;
};
