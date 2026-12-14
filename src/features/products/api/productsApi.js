export const getProducts = async function (category) {
  const url = category
    ? `https://dummyjson.com/products/category/${category}`
    : "https://dummyjson.com/products";

  const response = await fetch(url);

  if (!response.ok) throw new Error("Failed to fetch products");

  const data = await response.json();

  console.log(data);

  return data;
};
