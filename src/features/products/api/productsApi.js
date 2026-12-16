export const getProducts = async function (category, page, limit) {
  const skip = (page - 1) * limit;

  const url = category
    ? `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`
    : `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

  const response = await fetch(url);

  if (!response.ok) throw new Error("Failed to fetch products");

  const data = await response.json();

  console.log(data);

  return data;
};
