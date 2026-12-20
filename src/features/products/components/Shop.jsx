import { useState } from "react";
import { ProductList } from "./ProductList";
import { ProductFilters } from "./ProductFilters";
import { ProductPagination } from "./ProductPagination";
import { ContactForm } from "./contactForm";
import { PhoneFields } from "./PhoneFields";

export const Shop = function () {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  return (
    <>
      <ProductFilters
        setSelectedCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
        setPage={setPage}
      />
      <ProductList
        selectedCategory={selectedCategory}
        page={page}
        setTotal={setTotal}
        limit={limit}
      />
      <ProductPagination
        page={page}
        setPage={setPage}
        total={total}
        limit={limit}
      />

      <ContactForm />

      <PhoneFields />
    </>
  );
};
