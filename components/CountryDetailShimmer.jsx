import React from "react";
import "./CountryDetailShimmer.css"

export default function CountryDetailShimmer() {
  return (
    <div className="country-details-shimmer country-details">
      <div className="country-shimmer-img"></div>
      <div className="details-text-shimmer details-text-container">
        <div className="details-heading-shimmer"></div>
        <div className="details-para">
          <div className="details-para-shimmer"></div>
          <div className="details-para-shimmer"></div>
          <div className="details-para-shimmer"></div>
          <div className="details-para-shimmer"></div>
        </div>
      </div>
    </div>
  );
}
