"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CompanySwitcher } from "../components/CompanySwitcher.jsx";
import { ProductCatalog } from "../components/ProductCatalog.jsx";
import { ProductModal } from "../components/ProductModal.jsx";

export function CompanyPage({ company, children }) {
  const [filter, setFilter] = useState(company.filters[0]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const openerRef = useRef(null);

  const openProduct = useCallback((product) => {
    openerRef.current = document.activeElement;
    setSelectedProduct(product);
  }, []);

  const closeProduct = useCallback(() => {
    setSelectedProduct(null);
    const opener = openerRef.current;
    openerRef.current = null;
    window.requestAnimationFrame(() => opener?.isConnected && opener.focus({ preventScroll: true }));
  }, []);

  const products = useMemo(
    () => filter.startsWith("All ") ? company.products : company.products.filter((product) => product.category === filter),
    [company.products, filter],
  );

  useEffect(() => {
    setFilter(company.filters[0]);
    setSelectedProduct(null);
  }, [company]);

  return (
    <main className={`company-page company-page--${company.theme} flow-root min-h-screen`}>
      <CompanySwitcher activePath={company.path} />
      <ProductCatalog company={company} filter={filter} products={products} onFilter={setFilter} onSelect={openProduct} />
      {children}

      {selectedProduct && <ProductModal product={selectedProduct} company={company} onClose={closeProduct} />}
    </main>
  );
}
