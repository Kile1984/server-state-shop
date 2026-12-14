export const ProductCard = function ({ product }) {
  const { id, title, price } = product;
  return (
    <li>
      {id}-{title}-{price}
    </li>
  );
};
