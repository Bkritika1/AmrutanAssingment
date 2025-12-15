import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Ingredient from "./pages/Ingredient";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ForumPage from "./pages/Forum";

export default function App() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/shop" replace />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/forum" element={<ForumPage />} />

          <Route path="/product/:id" element={<Product />} />
          <Route path="/ingredient/:slug" element={<Ingredient />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
