


import React, { useEffect } from "react";
import ProductSection from "../components/ProductSection";
import AppBanner from "../components/AppBanner";
import products from "../data/products";

export default function Shop() {
  useEffect(() => {
    document.title = "Shop — Amrutam";
  }, []);

  return (
    <div className="page-container">

      <ProductSection title="Summer Collection" products={products} />
      <ProductSection title="Summer Collection" products={products} />
      <AppBanner />
    </div>
  );
}
