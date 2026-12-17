/* =========================================
   STAYNEST — EXPLORE USA
   Search, filters, property cards and states
========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);

  const elements = {
    searchForm: $("#propertySearchForm"),
    searchBtn: $("#searchBtn"),
    searchStatus: $("#searchStatus"),

    rentalType: $("#rentalType"),
    stateFilter: $("#stateFilter"),
    cityFilter: $("#cityFilter"),
    guests: $("#guests"),

    minPrice: $("#min-price"),
    maxPrice: $("#max-price"),
    bedrooms: $("#bedrooms"),
    bathrooms: $("#bathrooms"),
    propertyType: $("#property-type"),

    applyFilters: $("#applyFilters"),
    clearFilters: $("#clearFilters"),
    allStatesButton: $("#allStatesButton"),

    map: $("#usaMap"),
    selectedState: $("#selectedState"),
    propertyListings: $("#propertyListings"),
    listingCount: $("#listingCount"),
    propertyCount: $("#propertyCount"),
  };

  /*
   * DEMONSTRATION DATA
   * Replace these examples with verified listings from
   * your database or property-management backend.
   *
   * Prices and availability below are illustrative only.
   */

  const properties = [
    {
      id: "SN001",
      title: "Modern Downtown Apartment",
      city: "New York",
      state: "new-york",
      stateName: "New York",
      type: "Apartment",
      rentalType: "shortlet",
      price: 185,
      priceUnit: "night",
      bedrooms: 2,
      bathrooms: 2,
      guests: 4,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
      description: "Contemporary apartment in the city.",
    },
    {
      id: "SN002",
      title: "Coastal Miami Getaway",
      city: "Miami",
      state: "florida",
      stateName: "Florida",
      type: "Condo",
      rentalType: "shortlet",
      price: 220,
      priceUnit: "night",
      bedrooms: 2,
      bathrooms: 2,
      guests: 5,
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
      description: "Stylish coastal-inspired accommodation.",
    },
    {
      id: "SN003",
      title: "California Hillside House",
      city: "Los Angeles",
      state: "california",
      stateName: "California",
      type: "House",
      rentalType: "longterm",
      price: 3200,
      priceUnit: "month",
      bedrooms: 3,
      bathrooms: 2,
      guests: 5,
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
      description: "Spacious home with a modern interior.",
    },
    {
      id: "SN004",
      title: "Austin Urban Studio",
      city: "Austin",
      state: "texas",
      stateName: "Texas",
      type: "Studio",
      rentalType: "longterm",
      price: 1250,
      priceUnit: "month",
      bedrooms: 1,
      bathrooms: 1,
      guests: 2,
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      description: "A compact studio for comfortable city living.",
    },
    {
      id: "SN005",
      title: "Seattle Garden Townhouse",
      city: "Seattle",
      state: "washington",
      stateName: "Washington",
      type: "Townhouse",
      rentalType: "longterm",
      price: 2450,
      priceUnit: "month",
      bedrooms: 3,
      bathrooms: 2,
      guests: 5,
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80",
      description: "A welcoming townhouse with generous space.",
    },
    {
      id: "SN006",
      title: "Colorado Mountain Retreat",
      city: "Denver",
      state: "colorado",
      stateName: "Colorado",
      type: "House",
      rentalType: "shortlet",
      price: 195,
      priceUnit: "night",
      bedrooms: 3,
      bathrooms: 2,
      guests: 5,
      image:
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=80",
      description: "A comfortable home for a mountain getaway.",
    },
    {
      id: "SN007",
      title: "Chicago City Apartment",
      city: "Chicago",
      state: "illinois",
      stateName: "Illinois",
      type: "Apartment",
      rentalType: "longterm",
      price: 1850,
      priceUnit: "month",
      bedrooms: 2,
      bathrooms: 1,
      guests: 4,
      image:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
      description: "An inviting apartment with contemporary finishes.",
    },
    {
      id: "SN008",
      title: "Georgia Family Villa",
      city: "Atlanta",
      state: "georgia",
      stateName: "Georgia",
      type: "Villa",
      rentalType: "longterm",
      price: 2900,
      priceUnit: "month",
      bedrooms: 4,
      bathrooms: 3,
      guests: 5,
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
      description: "A spacious property for family living.",
    },
  ];

  // Only states with demonstration properties are enabled.
  const stateNames = [
    ["california", "California"],
    ["colorado", "Colorado"],
    ["florida", "Florida"],
    ["georgia", "Georgia"],
    ["illinois", "Illinois"],
    ["new-york", "New York"],
    ["texas", "Texas"],
    ["washington", "Washington"],
  ];

  // Current search results and active state.
  let filteredProperties = [...properties];

  /*
   * Helpers
   */

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const replacements = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };

      return replacements[character];
    });
  }

  function money(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  }

  function rentalLabel(type) {
    return type === "shortlet" ? "Shortlet" : "Long-term";
  }

  function plural(value, singular) {
    return `${value} ${singular}${value === 1 ? "" : "s"}`;
  }

  function getNumber(input) {
    if (!input || input.value.trim() === "") {
      return null;
    }

    const value = Number(input.value);

    return Number.isFinite(value) && value >= 0 ? value : null;
  }

  function getFilters() {
    return {
      rentalType: elements.rentalType?.value || "all",
      state: elements.stateFilter?.value || "all",
      city: elements.cityFilter?.value.trim().toLowerCase() || "",
      guests: Number(elements.guests?.value || 1),

      minPrice: getNumber(elements.minPrice),
      maxPrice: getNumber(elements.maxPrice),
      bedrooms: elements.bedrooms?.value || "",
      bathrooms: elements.bathrooms?.value || "",
      propertyType: elements.propertyType?.value || "",
    };
  }

  /*
   * Property filtering
   */

  function filterProperties() {
    const filters = getFilters();

    if (
      filters.minPrice !== null &&
      filters.maxPrice !== null &&
      filters.minPrice > filters.maxPrice
    ) {
      if (elements.searchStatus) {
        elements.searchStatus.textContent =
          "Minimum price cannot exceed maximum price.";
      }

      return false;
    }

    filteredProperties = properties.filter((property) => {
      // Rental duration
      if (
        filters.rentalType !== "all" &&
        property.rentalType !== filters.rentalType
      ) {
        return false;
      }

      // State
      if (filters.state !== "all" && property.state !== filters.state) {
        return false;
      }

      // City: partial matches are allowed.
      if (filters.city && !property.city.toLowerCase().includes(filters.city)) {
        return false;
      }

      // Guest capacity
      if (property.guests < filters.guests) {
        return false;
      }

      // Prices are compared in the property's displayed unit.
      if (filters.minPrice !== null && property.price < filters.minPrice) {
        return false;
      }

      if (filters.maxPrice !== null && property.price > filters.maxPrice) {
        return false;
      }

      // Bedrooms and bathrooms use the 5+ / 4+ options.
      if (filters.bedrooms && property.bedrooms < Number(filters.bedrooms)) {
        return false;
      }

      if (filters.bathrooms && property.bathrooms < Number(filters.bathrooms)) {
        return false;
      }

      // Property type
      if (filters.propertyType && property.type !== filters.propertyType) {
        return false;
      }

      return true;
    });

    renderProperties();
    renderStateExplorer();
    updateStatus();

    return true;
  }

  /*
   * Property cards
   */

  function renderProperties() {
    if (!elements.propertyListings) {
      return;
    }

    if (filteredProperties.length === 0) {
      elements.propertyListings.innerHTML = `
        <div class="empty-message">
          <h3>No matching properties found</h3>
          <p>
            Try another city, state, price range or property type.
          </p>
        </div>
      `;
    } else {
      elements.propertyListings.innerHTML = filteredProperties
        .map((property) => {
          const title = escapeHTML(property.title);
          const city = escapeHTML(property.city);
          const stateName = escapeHTML(property.stateName);
          const type = escapeHTML(property.type);
          const duration = escapeHTML(rentalLabel(property.rentalType));

          const price = money(property.price);
          const priceUnit = escapeHTML(property.priceUnit);
          const image = escapeHTML(property.image);

          const bookingURL = `booking.html?property=${encodeURIComponent(property.id)}`;

          return `
            <article class="property-card">
              <div class="property-image-wrap">
                <img
                  class="property-image"
                  src="${image}"
                  alt="${title}"
                  loading="lazy"
                  onerror="this.style.display='none'"
                >

                <span class="property-badge">${duration}</span>
              </div>

              <div class="property-details">
                <span class="property-type">${type}</span>

                <h4>${title}</h4>

                <p class="property-location">
                  ${city}, ${stateName}
                </p>

                <div class="property-meta">
                  <span>${property.bedrooms} bed</span>
                  <span>${property.bathrooms} bath</span>
                  <span>Up to ${property.guests} guests</span>
                </div>

                <p class="property-price">
                  ${price}
                  <small>/ ${priceUnit}</small>
                </p>

                <a
                  class="property-card-link"
                  href="${bookingURL}"
                  aria-label="View booking options for ${title}"
                >
                  View Property &rarr;
                </a>
              </div>
            </article>
          `;
        })
        .join("");
    }

    const count = filteredProperties.length;

    if (elements.listingCount) {
      elements.listingCount.textContent = `${count} ${count === 1 ? "property" : "properties"}`;
    }

    if (elements.propertyCount) {
      elements.propertyCount.textContent = `${count} ${count === 1 ? "property" : "properties"} found`;
    }
  }

  /*
   * Interactive state explorer
   *
   * This is a clickable state selector, not a geographic map.
   * A real USA outline map requires map geometry or a map library.
   */

  function renderStateExplorer() {
    if (!elements.map) {
      return;
    }

    const selectedState = elements.stateFilter?.value || "all";

    elements.map.innerHTML = `
      <div class="state-grid" aria-label="Choose a state">
        ${stateNames
          .map(([value, label]) => {
            const active = selectedState === value;
            const hasResults = filteredProperties.some(
              (property) => property.state === value,
            );

            return `
            <button
              type="button"
              class="state-button ${active ? "is-selected" : ""}"
              data-state="${value}"
              aria-pressed="${active}"
              ${hasResults ? "" : "disabled"}
            >
              ${label}
            </button>
          `;
          })
          .join("")}
      </div>
    `;

    if (elements.selectedState) {
      if (selectedState === "all") {
        elements.selectedState.textContent = `Showing ${filteredProperties.length} matching properties nationwide`;
      } else {
        const selectedLabel =
          stateNames.find(([value]) => value === selectedState)?.[1] ||
          selectedState;

        elements.selectedState.textContent = `Selected state: ${selectedLabel}`;
      }
    }
  }

  /*
   * Search status
   */

  function updateStatus() {
    if (!elements.searchStatus) {
      return;
    }

    const count = filteredProperties.length;

    elements.searchStatus.textContent = count
      ? `Found ${count} matching ${count === 1 ? "property" : "properties"}.`
      : "No matching properties. Try adjusting your filters.";
  }

  /*
   * Reset all search and advanced filters
   */

  function clearAllFilters() {
    if (elements.searchForm) {
      elements.searchForm.reset();
    }

    if (elements.rentalType) {
      elements.rentalType.value = "all";
    }

    if (elements.stateFilter) {
      elements.stateFilter.value = "all";
    }

    if (elements.cityFilter) {
      elements.cityFilter.value = "";
    }

    if (elements.guests) {
      elements.guests.value = "2";
    }

    if (elements.minPrice) {
      elements.minPrice.value = "";
    }

    if (elements.maxPrice) {
      elements.maxPrice.value = "";
    }

    if (elements.bedrooms) {
      elements.bedrooms.value = "";
    }

    if (elements.bathrooms) {
      elements.bathrooms.value = "";
    }

    if (elements.propertyType) {
      elements.propertyType.value = "";
    }

    if (elements.searchStatus) {
      elements.searchStatus.textContent = "";
    }

    filteredProperties = [...properties];
    renderProperties();
    renderStateExplorer();
    updateStatus();
  }

  /*
   * Event listeners
   */

  // Main search
  if (elements.searchForm) {
    elements.searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (filterProperties()) {
        $("#explorer")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }

  // Advanced filters
  if (elements.applyFilters) {
    elements.applyFilters.addEventListener("click", () => {
      if (filterProperties()) {
        $("#listings")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  }

  // Clear all filters
  if (elements.clearFilters) {
    elements.clearFilters.addEventListener("click", clearAllFilters);
  }

  // Return to all states
  if (elements.allStatesButton) {
    elements.allStatesButton.addEventListener("click", () => {
      if (elements.stateFilter) {
        elements.stateFilter.value = "all";
      }

      filterProperties();
    });
  }

  // Click a state in the state explorer.
  if (elements.map) {
    elements.map.addEventListener("click", (event) => {
      const button = event.target.closest("[data-state]");

      if (!button || button.disabled) {
        return;
      }

      if (elements.stateFilter) {
        elements.stateFilter.value = button.dataset.state;
      }

      filterProperties();

      $("#listings")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  // Initialize page
  filterProperties();
});
