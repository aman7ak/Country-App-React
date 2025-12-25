import React from "react";
import "./CountriesListShimmer.css";

export default function CountriesListShimmer() {
  const mapped = Array.from({ length: 30 }).map((elem, index) => {
    return (
      <div key={index} className="shimmer-card country-card">
        <div className="shimmer-img"></div>
        <div className="shimmer-content">
          <h2 className="shimmer-heading"></h2>
          <p className="shimmer-para"></p>
          <p className="shimmer-para"></p>
          <p className="shimmer-para"></p>
        </div>
      </div>
    );
  });
  return <div className="countries-container">{mapped}</div>;
}
