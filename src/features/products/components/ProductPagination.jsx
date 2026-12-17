export const ProductPagination = function ({ page, setPage, total, limit }) {
  const buttons = Array.from(
    { length: Math.ceil(total / limit) },
    (_, index) => index + 1,
  );

  const handleClick = function (i) {
    setPage(i);
  };

  return buttons.map((btn) => (
    <button
      key={btn}
      onClick={() => handleClick(btn)}
      className={page === btn ? "active" : ""}
    >
      {btn}
    </button>
  ));
};
