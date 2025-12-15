import React from "react";
import "./TopBar.css";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <span>Your first 5 minutes instant call is free.</span>
        <button className="topbar-cta">Try Instant Free Call Now</button>
      </div>
    </div>
  );
}
