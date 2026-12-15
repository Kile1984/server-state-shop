export const ProductPagination = function ({ page, total }) {
  const buttons = Array.from(
    { length: Math.ceil(total / 30) },
    (_, index) => index + 1,
  );
  console.log(buttons);
  return <button>{page}</button>;
};
