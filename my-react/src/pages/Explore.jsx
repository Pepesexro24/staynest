import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import PropertyCard from "../components/propertycard";
import "../globa.css";

const states = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

const slides = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2000",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=2000",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=2000",
];

// Temporary sample listings.
// Replace these with real Supabase property records when connected.
const demoProperties = [
  {
    id: "demo-1",
    title: "Modern Family Home",
    city: "Miami",
    state: "Florida",
    price: 250,
    rentalType: "shortlet",
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    type: "House",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900",
    description: "A welcoming modern home with spacious living areas.",
  },
  {
    id: "demo-2",
    title: "Downtown Luxury Apartment",
    city: "New York",
    state: "New York",
    price: 3200,
    rentalType: "longterm",
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    type: "Apartment",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    description: "A bright apartment in a convenient city location.",
  },
  {
    id: "demo-3",
    title: "Coastal Holiday Villa",
    city: "Los Angeles",
    state: "California",
    price: 450,
    rentalType: "shortlet",
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    type: "Villa",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    description: "A relaxing villa for your next getaway.",
  },
  {
    id: "demo-4",
    title: "Comfortable Studio",
    city: "Austin",
    state: "Texas",
    price: 1100,
    rentalType: "longterm",
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    type: "Studio",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
    description: "A practical studio designed for comfortable living.",
  },
];

export default function Explore() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [rentalType, setRentalType] = useState("all");
  const [stateFilter, setStateFilter] = useState("all");
  const [city, setCity] = useState("");
  const [guests, setGuests] = useState("2");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [propertyType, setPropertyType] = useState("");

  const [appliedFilters, setAppliedFilters] = useState({});
  const [searchStatus, setSearchStatus] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const filteredProperties = useMemo(() => {
    return demoProperties.filter((property) => {
      const filters = appliedFilters;

      const matchesRental =
        !filters.rentalType ||
        filters.rentalType === "all" ||
        property.rentalType === filters.rentalType;

      const matchesState =
        !filters.state ||
        filters.state === "all" ||
        property.state.toLowerCase() === filters.state.toLowerCase();

      const matchesCity =
        !filters.city ||
        property.city.toLowerCase().includes(filters.city.toLowerCase());

      const matchesGuests =
        !filters.guests || property.guests >= Number(filters.guests);

      const matchesMin =
        !filters.minPrice || property.price >= Number(filters.minPrice);

      const matchesMax =
        !filters.maxPrice || property.price <= Number(filters.maxPrice);

      const matchesBedrooms =
        !filters.bedrooms || property.bedrooms >= Number(filters.bedrooms);

      const matchesBathrooms =
        !filters.bathrooms || property.bathrooms >= Number(filters.bathrooms);

      const matchesType =
        !filters.propertyType || property.type === filters.propertyType;

      return (
        matchesRental &&
        matchesState &&
        matchesCity &&
        matchesGuests &&
        matchesMin &&
        matchesMax &&
        matchesBedrooms &&
        matchesBathrooms &&
        matchesType
      );
    });
  }, [appliedFilters]);

  function handleSearch(event) {
    event.preventDefault();

    setAppliedFilters({
      rentalType,
      state: stateFilter,
      city: city.trim(),
      guests,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      propertyType,
    });

    setSearchStatus("Your property search has been updated.");

    window.setTimeout(() => {
      document.getElementById("listings")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  }

  function applyAdvancedFilters() {
    setAppliedFilters({
      rentalType,
      state: stateFilter,
      city: city.trim(),
      guests,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      propertyType,
    });

    setSearchStatus("Your filters have been applied.");
  }

  function clearFilters() {
    setRentalType("all");
    setStateFilter("all");
    setCity("");
    setGuests("2");
    setMinPrice("");
    setMaxPrice("");
    setBedrooms("");
    setBathrooms("");
    setPropertyType("");
    setAppliedFilters({});
    setSearchStatus("Filters cleared.");
  }

  return (
    <>
      <Navbar />

      <main>
        {/* HERO AND AUTOMATIC BACKGROUND SLIDESHOW */}
        <section className="hero" id="hero">
          <div className="hero-slideshow">
            {slides.map((image, index) => (
              <div
                key={image}
                className={`hero-bg ${
                  currentSlide === index ? "is-active" : ""
                }`}
                style={{ backgroundImage: `url("${image}")` }}
                aria-hidden="true"
              />
            ))}
          </div>

          <div className="hero-overlay" />

          <div className="hero-content">
            <p className="eyebrow">DISCOVER YOUR NEXT DESTINATION</p>

            <Link to="/popular-locations" className="popular-btn">
              Popular Locations
            </Link>

            <h1>
              Find a place
              <br />
              that feels like <span>home.</span>
            </h1>

            <p className="hero-text">
              Discover exceptional apartments and homes for short stays and
              long-term living across the United States.
            </p>

            <form className="search-box" onSubmit={handleSearch}>
              <div className="search-fields">
                <div className="field">
                  <label htmlFor="rentalType">Rental Duration</label>
                  <select
                    id="rentalType"
                    value={rentalType}
                    onChange={(event) => setRentalType(event.target.value)}
                  >
                    <option value="all">All Rentals</option>
                    <option value="shortlet">Shortlet</option>
                    <option value="longterm">Long-term</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="stateFilter">Select State</label>
                  <select
                    id="stateFilter"
                    value={stateFilter}
                    onChange={(event) => setStateFilter(event.target.value)}
                  >
                    <option value="all">All States</option>
                    {states.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="cityFilter">City</label>
                  <input
                    id="cityFilter"
                    type="text"
                    placeholder="e.g. New York, Miami"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="guests">Guests</label>
                  <select
                    id="guests"
                    value={guests}
                    onChange={(event) => setGuests(event.target.value)}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5+ Guests</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="search-btn">
                Search Properties
              </button>

              <p className="search-status" role="status" aria-live="polite">
                {searchStatus}
              </p>
            </form>
          </div>
        </section>

        {/* ADVANCED FILTERS */}
        <section className="advanced-filters" id="advanced-filters">
          <div className="filter-heading">
            <span className="filter-tag">PERSONALIZE YOUR SEARCH</span>
            <h2>Advanced Property Filters</h2>
            <p>
              Refine your search to find a property that matches your lifestyle,
              preferences and budget.
            </p>
          </div>

          <div className="filter-grid">
            <div className="filter-group">
              <label htmlFor="min-price">Minimum Price ($)</label>
              <input
                id="min-price"
                type="number"
                min="0"
                step="1"
                placeholder="e.g. 500"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="max-price">Maximum Price ($)</label>
              <input
                id="max-price"
                type="number"
                min="0"
                step="1"
                placeholder="e.g. 5000"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="bedrooms">Bedrooms</label>
              <select
                id="bedrooms"
                value={bedrooms}
                onChange={(event) => setBedrooms(event.target.value)}
              >
                <option value="">Any Bedrooms</option>
                <option value="1">1 Bedroom</option>
                <option value="2">2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
                <option value="4">4 Bedrooms</option>
                <option value="5">5+ Bedrooms</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="bathrooms">Bathrooms</label>
              <select
                id="bathrooms"
                value={bathrooms}
                onChange={(event) => setBathrooms(event.target.value)}
              >
                <option value="">Any Bathrooms</option>
                <option value="1">1 Bathroom</option>
                <option value="2">2 Bathrooms</option>
                <option value="3">3 Bathrooms</option>
                <option value="4">4+ Bathrooms</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="property-type">Property Type</label>
              <select
                id="property-type"
                value={propertyType}
                onChange={(event) => setPropertyType(event.target.value)}
              >
                <option value="">All Property Types</option>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Condo">Condo</option>
                <option value="Villa">Villa</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Studio">Studio</option>
                <option value="Penthouse">Penthouse</option>
              </select>
            </div>
          </div>

          <div className="filter-actions">
            <button
              type="button"
              className="clear-filter"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
            <button
              type="button"
              className="apply-filter"
              onClick={applyAdvancedFilters}
            >
              Apply Filters
            </button>
          </div>
        </section>

        {/* USA PROPERTY EXPLORER */}
        <section className="explorer" id="explorer">
          <div className="explorer-heading">
            <div>
              <p className="eyebrow">DISCOVER THE UNITED STATES</p>
              <h2>Find Your Place in America</h2>
              <p>Explore apartments and homes across all 50 states.</p>
            </div>

            <div className="property-count" aria-live="polite">
              {filteredProperties.length} matching demo properties
            </div>
          </div>

          <div className="explorer-layout">
            {/* STATE EXPLORER */}
            <section className="map-panel" aria-labelledby="mapTitle">
              <div className="map-heading">
                <div>
                  <h3 id="mapTitle">Explore the USA</h3>
                  <p>Select a state to discover available properties.</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setStateFilter("all");
                    setAppliedFilters((previous) => ({
                      ...previous,
                      state: "all",
                    }));
                  }}
                >
                  All States
                </button>
              </div>

              <div className="state-grid">
                {states.map((state) => (
                  <button
                    key={state}
                    type="button"
                    className={
                      stateFilter.toLowerCase() === state.toLowerCase()
                        ? "state-button selected"
                        : "state-button"
                    }
                    onClick={() => {
                      setStateFilter(state);
                      setAppliedFilters((previous) => ({
                        ...previous,
                        state,
                        rentalType,
                        city: city.trim(),
                        guests,
                        minPrice,
                        maxPrice,
                        bedrooms,
                        bathrooms,
                        propertyType,
                      }));
                    }}
                  >
                    {state}
                  </button>
                ))}
              </div>

              <div className="map-legend">
                <span className="legend-dot" aria-hidden="true" />
                Select a state to filter listings
              </div>

              <p aria-live="polite">
                {stateFilter === "all"
                  ? "Showing properties across the USA"
                  : `Selected state: ${
                      states.find(
                        (item) =>
                          item.toLowerCase() === stateFilter.toLowerCase(),
                      ) || stateFilter
                    }`}
              </p>

              <p className="map-note">
                This version uses a clickable state list rather than a
                geographic map. A real interactive map can be added later.
              </p>
            </section>

            {/* PROPERTY LISTINGS */}
            <section
              className="listings-panel"
              id="listings"
              aria-labelledby="listingTitle"
            >
              <div className="listing-heading">
                <div>
                  <h3 id="listingTitle">Available Properties</h3>
                  <p>Find a place that feels like home.</p>
                </div>

                <span aria-live="polite">
                  {filteredProperties.length} properties
                </span>
              </div>

              <div className="property-list">
                {filteredProperties.length > 0 ? (
                  filteredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))
                ) : (
                  <p className="empty-message">
                    No demo properties match those filters. Try another state,
                    city or price range. Real listings will appear here when
                    Supabase is connected.
                  </p>
                )}
              </div>
            </section>
          </div>
        </section>

        {/* PROPERTY HOSTS */}
        <section className="host-section" id="host">
          <div>
            <p className="eyebrow">PARTNER WITH STAYNEST</p>
            <h2>
              Your Property Deserves
              <br />
              the Right Audience.
            </h2>
            <p>
              Connect with prospective guests and tenants. List your property on
              StayNest and help people discover their next home.
            </p>
            <Link to="/list-property" className="host-btn">
              Become a Property Partner
            </Link>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="testimonials" id="testimonials">
          <div className="testimonial-heading">
            <p className="eyebrow">OUR COMMUNITY</p>
            <h2>Guest Experiences</h2>
            <p>Discover what makes finding a place feel easier.</p>
          </div>

          <div className="testimonial-grid">
            <article className="testimonial-card">
              <div className="stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className="review">
                "The apartment was beautiful, clean and exactly as described.
                The entire booking experience was smooth."
              </p>
              <div className="client">
                <img
                  src="https://i.pravatar.cc/100?img=47"
                  alt=""
                  width="48"
                  height="48"
                  loading="lazy"
                />
                <div>
                  <h4>Sarah James</h4>
                  <span>Los Angeles, USA</span>
                  <small>Shortlet Guest</small>
                </div>
              </div>
            </article>

            <article className="testimonial-card">
              <div className="stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className="review">
                "I found my apartment through StayNest. The process was
                straightforward and communication was excellent."
              </p>
              <div className="client">
                <img
                  src="https://i.pravatar.cc/100?img=12"
                  alt=""
                  width="48"
                  height="48"
                  loading="lazy"
                />
                <div>
                  <h4>Michael Johnson</h4>
                  <span>New York, USA</span>
                  <small>Long-term Tenant</small>
                </div>
              </div>
            </article>

            <article className="testimonial-card">
              <div className="stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className="review">
                "A fantastic experience from searching to booking. I would
                definitely consider using StayNest again."
              </p>
              <div className="client">
                <img
                  src="https://i.pravatar.cc/100?img=44"
                  alt=""
                  width="48"
                  height="48"
                  loading="lazy"
                />
                <div>
                  <h4>Olivia Anderson</h4>
                  <span>Miami, USA</span>
                  <small>Shortlet Guest</small>
                </div>
              </div>
            </article>
          </div>

          <p className="testimonial-disclaimer">
            Only publish testimonials that reflect genuine customer experiences
            and are used with appropriate permission.
          </p>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <p className="eyebrow">WE ARE HERE TO HELP</p>
          <h2>Get in Touch With StayNest</h2>
          <p>
            Have questions about a property, booking or listing? Our team is
            ready to assist you.
          </p>

          <div className="contact-buttons">
            <a href="tel:+12762613501" className="contact-btn phone-btn">
              📞 Call Us
            </a>

            <a
              href="https://wa.me/message/OGJ5BEJ7BCJNK1"
              className="contact-btn whatsapp-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 Chat on WhatsApp
            </a>

            <a
              href="https://t.me/MichealRobert033"
              className="contact-btn telegram-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              ✈️ Message on Telegram
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
