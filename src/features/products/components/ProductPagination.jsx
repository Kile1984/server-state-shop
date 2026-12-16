export const ProductPagination = function ({ page, setPage, total, limit }) {
  const buttons = Array.from(
    { length: Math.ceil(total / limit) },
    (_, index) => index + 1,
  );

  const handleClick = function (i) {
    setPage(i);
  };

  console.log({ total, limit, pages: Math.ceil(total / limit) });

  return buttons.map((btn) => (
    <button key={btn} onClick={() => handleClick(btn)}>
      {btn}
    </button>
  ));
};
