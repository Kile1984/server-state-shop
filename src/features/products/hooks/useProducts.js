import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productsApi";

export const useProducts = function (selectedCategory, page, limit) {
  console.log(selectedCategory, page, limit);
  const productsQuery = useQuery({
    queryKey: ["products", selectedCategory, page, limit],
    queryFn: () => getProducts(selectedCategory, page, limit),
    staleTime: 60_000,
  });

  return productsQuery;
};
