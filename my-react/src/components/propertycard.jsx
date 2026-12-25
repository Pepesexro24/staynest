import { Link } from "react-router-dom";

export default function PropertyCard({ property }) {
  return (
    <article className="property-card">
      <Link
        to={`/property/${property.id}`}
        className="property-image-link"
        aria-label={`View ${property.title}`}
      >
        <img
          className="property-image"
          src={property.image}
          alt={property.title}
          loading="lazy"
        />
      </Link>

      <div className="property-card-content">
        <p className="property-location">
          {property.city}, {property.state}
        </p>

        <h4>
          <Link to={`/property/${property.id}`}>{property.title}</Link>
        </h4>

        <p className="property-description">{property.description}</p>

        <div className="property-features">
          <span>{property.bedrooms} bed</span>
          <span>{property.bathrooms} bath</span>
          <span>{property.guests} guests</span>
        </div>

        <div className="property-card-bottom">
          <p className="property-price">
            ${property.price.toLocaleString("en-US")}
            <span>
              /{property.rentalType === "shortlet" ? "night" : "month"}
            </span>
          </p>

          <Link to={`/property/${property.id}`} className="property-view-btn">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
