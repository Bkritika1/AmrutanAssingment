

import { useLocation } from "react-router-dom";
import React, { useState } from "react";
import { Link,NavLink } from "react-router-dom";
import "./Header.css";
import SearchBar from "./SearchBar";
import CategoryScroller from "./CategoryScroller";

export default function Header() {
  const [walletAmount, setWalletAmount] = useState(2);
  const [cartCount, setCartCount] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
const location = useLocation();
const isForumPage = location.pathname === "/forum";
  return (
    <>
      <header className="site-header">

        <div className="top-div">
            <button className="hamburger" onClick={() => setMenuOpen(true)}>☰</button>
          <div className="topline">
            <span className="phone-icon"></span>
            <span className="phone-number">+91 9826352321</span>
          </div>

          <Link to="/" className="logo">AMRUTAM</Link>
        </div>

        <div className="header-inner">
         <nav className="nav">
  <NavLink to="/" end className={({ isActive }) => isActive ? "active-link" : ""}>
    Home
  </NavLink>

  <NavLink to="/find-doctors" className={({ isActive }) => isActive ? "active-link" : ""}>
    Find Doctors
  </NavLink>

  <NavLink to="/lab-tests" className={({ isActive }) => isActive ? "active-link" : ""}>
    Lab Tests
  </NavLink>

  <NavLink to="/shop" className={({ isActive }) => isActive ? "active-link" : ""}>
    Shop
  </NavLink>

  <NavLink to="/forum" className={({ isActive }) => isActive ? "active-link" : ""}>
    Forum
  </NavLink>

  <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>
    About Us
  </NavLink>
</nav>

          <div className="icons">

            <div className="icon-wrapper">
              <div className="icon-circle">
                <img src="/image/WalletIcon.png" alt="wallet" />
              </div>
              <span className="badge">₹{walletAmount}</span>
            </div>

            <div className="icon-wrapper">
              <div className="icon-circle">
                <img src="/image/cart.png" alt="cart" />
              </div>
              <span className="badge">{cartCount}</span>
            </div>
<button className="mobile-login-btn">Login</button>
            <div className="icon-wrapper">
              <div className="icon-circle">
                <img src="/image/bell.png" alt="bell" />
              </div>
            </div>

            <div className="icon-wrapper">
              <div className="icon-circle">
                <img src="/image/last.png" alt="user" />
              </div>
            </div>

            <img src="/image/down-arrow.png" alt="arrow" className="arrow-icon" />
          </div>
        </div>
      </header>

    <div
  className={`header-hero ${isForumPage ? "forum-hero-bg" : "store-hero-bg"}`}
>
  <h1 className="store-title">
    {isForumPage ? "Forum" : "Store"}
  </h1>

  {!isForumPage && <SearchBar />}
</div>
{menuOpen && (
  <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)}>
    <div
      className="mobile-popup"
      onClick={(e) => e.stopPropagation()}
    >
      <button className="close-btn" onClick={() => setMenuOpen(false)}>
        ✕
      </button>

      <nav className="mobile-nav">
        <Link to="/">Home</Link>
        <Link to="/find-doctors">Find Doctors</Link>
        <Link to="/lab-tests">Lab Tests</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/forum">Forum</Link>
        <Link to="/about">About Us</Link>
      </nav>
    </div>
  </div>
)}
      <CategoryScroller />
    </>
  );
}
