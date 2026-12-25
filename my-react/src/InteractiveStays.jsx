import "./interactive-stays.css";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function InteractiveStays({
  properties = [],
  onRequestBooking,
}) {
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("All states");
  const [maxPrice, setMaxPrice] = useState(null);
  const highestPrice = Math.max(
    1000,
    ...properties.map((property) => Number(property.price) || 0),
  );
  const [favorites, setFavorites] = useState([]);

  const states = [
    ...new Set(properties.map((property) => property.state).filter(Boolean)),
  ];

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch = [property.title, property.city, property.state]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesState =
        stateFilter === "All states" || property.state === stateFilter;

      const matchesPrice =
        maxPrice === null || Number(property.price ?? 0) <= maxPrice;

      return matchesSearch && matchesState && matchesPrice;
    });
  }, [properties, search, stateFilter, maxPrice]);

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  return (
    <section className="interactive-stays">
      <div className="stays-heading">
        <div>
          <span className="eyebrow">DISCOVER YOUR NEXT STAY</span>
          <h2>Find your perfect home</h2>
          <p>Search available properties across the USA.</p>
        </div>

        <div className="favorite-count">♥ {favorites.length} saved</div>
      </div>

      <div className="stay-filters">
        <input
          type="search"
          placeholder="Search by property or city..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search properties"
        />

        <select
          value={stateFilter}
          onChange={(event) => setStateFilter(event.target.value)}
          aria-label="Filter by state"
        >
          <option>All states</option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        <label className="price-filter">
          Maximum price:{" "}
          {maxPrice === null ? "Any" : `$${maxPrice.toLocaleString()}`}
          <input
            type="range"
            min="0"
            max={highestPrice}
            step="50"
            value={maxPrice ?? highestPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
          />
        </label>
      </div>

      <p className="results-count">
        {filteredProperties.length} properties found
      </p>

      {filteredProperties.length === 0 ? (
        <div className="empty-results">
          <h3>No matching properties</h3>
          <p>Try changing your search or filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setStateFilter("All states");
              setMaxPrice(null);
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="stay-grid">
          {filteredProperties.map((property) => {
            const isFavorite = favorites.includes(property.id);

            return (
              <article className="stay-card" key={property.id}>
                <div className="stay-image">
                  <img
                    src={
                      property.image_url ||
                      property.image ||
                      "https://placehold.co/600x400?text=StayNest"
                    }
                    alt={property.title || "Rental property"}
                  />

                  <button
                    type="button"
                    className={`favorite-button ${
                      isFavorite ? "is-favorite" : ""
                    }`}
                    onClick={() => toggleFavorite(property.id)}
                    aria-label={
                      isFavorite ? "Remove from favorites" : "Save to favorites"
                    }
                  >
                    {isFavorite ? "♥" : "♡"}
                  </button>
                </div>

                <div className="stay-card-content">
                  <h3>{property.title || "Untitled property"}</h3>
                  <p>
                    {property.city || "Location unavailable"}
                    {property.state ? `, ${property.state}` : ""}
                  </p>

                  <strong>
                    ${Number(property.price ?? 0).toLocaleString()}
                    <span>
                      {" "}
                      / {property.duration === "longterm" ? "month" : "night"}
                    </span>
                  </strong>

                  {onRequestBooking ? (
                    <button
                      type="button"
                      className="view-stay-button"
                      onClick={() => onRequestBooking(property)}
                    >
                      Request booking
                    </button>
                  ) : (
                    <Link
                      to={`/property/${property.id}`}
                      className="view-stay-button"
                    >
                      View property
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
