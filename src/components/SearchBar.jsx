// import React from "react";
// import "./SearchBar.css";

// export default function SearchBar() {
//   return (
//     <div className="searchbar">
//       <input className="search-input" placeholder="Search for Kuntal Care" />
//       <button className="search-btn" aria-label="search">🔍</button>
//     </div>
//   );
// }

import "./SearchBar.css";
export default function SearchBar() {
  return (
    <div className="store-search">
      <div className="search-wrap">
        <img src="/images/search-icon.png" className="search-ic" alt="" />

        <input
          type="text"
          placeholder="Search for Kuntal Care"
          className="search-input"
        />

        <button className="filter-btn">
          <img src="/image/filter.png" alt="" />
        </button>
      </div>
    </div>
  );
}
