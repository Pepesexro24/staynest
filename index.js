/* =========================================
   STAYNEST - COMPLETE EXPLORE PAGE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* =====================================
       1. AUTOMATIC COPYRIGHT YEAR
    ===================================== */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* =====================================
       2. MOBILE NAVIGATION MENU
    ===================================== */

  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.textContent = isOpen ? "Close Menu" : "Menu";
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        primaryNav.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "Menu";
      });
    });
  }

  /* =====================================
       3. FOUR-IMAGE BACKGROUND SLIDESHOW
       CHANGES EVERY 5 SECONDS
    ===================================== */

  const heroSlides = document.querySelectorAll(".hero-bg");

  let currentSlide = 0;

  if (heroSlides.length > 0) {
    heroSlides.forEach(function (slide) {
      const imageURL = slide.style.backgroundImage
        .replace(/^url\(["']?/, "")
        .replace(/["']?\)$/, "");

      const image = new Image();

      image.src = imageURL;

      image.onerror = function () {
        console.error("Could not load hero image:", imageURL);
      };
    });

    if (heroSlides.length > 1) {
      setInterval(function () {
        heroSlides[currentSlide].classList.remove("is-active");

        currentSlide = (currentSlide + 1) % heroSlides.length;

        heroSlides[currentSlide].classList.add("is-active");
      }, 5000);
    }
  }

  /* =====================================
       4. PROPERTY DATA
       DEMONSTRATION LISTINGS
    ===================================== */

  const properties = [
    {
      id: 1,
      name: "Luxury Modern Villa",
      city: "Miami",
      state: "florida",
      type: "Villa",
      rentalType: "shortlet",
      price: 350,
      period: "night",
      bedrooms: 4,
      bathrooms: 3,
      guests: 8,
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900",
      description: "Beautiful luxury villa with a swimming pool.",
    },

    {
      id: 2,
      name: "Premium City Apartment",
      city: "New York",
      state: "new-york",
      type: "Apartment",
      rentalType: "longterm",
      price: 2800,
      period: "month",
      bedrooms: 2,
      bathrooms: 2,
      guests: 4,
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      description: "Modern apartment with elegant interiors.",
    },

    {
      id: 3,
      name: "Contemporary Family Home",
      city: "Los Angeles",
      state: "california",
      type: "House",
      rentalType: "longterm",
      price: 4200,
      period: "month",
      bedrooms: 4,
      bathrooms: 3,
      guests: 7,
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
      description: "Spacious home in a beautiful neighborhood.",
    },

    {
      id: 4,
      name: "Beachfront Luxury Condo",
      city: "Miami",
      state: "florida",
      type: "Condo",
      rentalType: "shortlet",
      price: 250,
      period: "night",
      bedrooms: 2,
      bathrooms: 2,
      guests: 4,
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
      description: "Enjoy beautiful coastal surroundings.",
    },

    {
      id: 5,
      name: "Elegant Downtown Studio",
      city: "Chicago",
      state: "illinois",
      type: "Studio",
      rentalType: "longterm",
      price: 1500,
      period: "month",
      bedrooms: 1,
      bathrooms: 1,
      guests: 2,
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      description: "Stylish studio in a convenient location.",
    },

    {
      id: 6,
      name: "Luxury Austin Townhouse",
      city: "Austin",
      state: "texas",
      type: "Townhouse",
      rentalType: "longterm",
      price: 2400,
      period: "month",
      bedrooms: 3,
      bathrooms: 2,
      guests: 6,
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
      description: "Beautiful townhouse with modern features.",
    },

    {
      id: 7,
      name: "Modern Seattle Apartment",
      city: "Seattle",
      state: "washington",
      type: "Apartment",
      rentalType: "shortlet",
      price: 180,
      period: "night",
      bedrooms: 2,
      bathrooms: 1,
      guests: 4,
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
      description: "Comfortable apartment with modern design.",
    },

    {
      id: 8,
      name: "Premium Las Vegas Penthouse",
      city: "Las Vegas",
      state: "nevada",
      type: "Penthouse",
      rentalType: "shortlet",
      price: 450,
      period: "night",
      bedrooms: 3,
      bathrooms: 3,
      guests: 6,
      image:
        "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900",
      description: "Sophisticated penthouse with premium interiors.",
    },
  ];

  /* =====================================
       5. GET HTML ELEMENTS
    ===================================== */

  const propertySearchForm = document.getElementById("propertySearchForm");

  const rentalType = document.getElementById("rentalType");

  const stateFilter = document.getElementById("stateFilter");

  const cityFilter = document.getElementById("cityFilter");

  const guestsFilter = document.getElementById("guests");

  const minPrice = document.getElementById("min-price");

  const maxPrice = document.getElementById("max-price");

  const bedrooms = document.getElementById("bedrooms");

  const bathrooms = document.getElementById("bathrooms");

  const propertyType = document.getElementById("property-type");

  const propertyListings = document.getElementById("propertyListings");

  const propertyCount = document.getElementById("propertyCount");

  const listingCount = document.getElementById("listingCount");

  const searchStatus = document.getElementById("searchStatus");

  const selectedState = document.getElementById("selectedState");

  const clearFilters = document.getElementById("clearFilters");

  const applyFilters = document.getElementById("applyFilters");

  const allStatesButton = document.getElementById("allStatesButton");

  /* =====================================
       6. FORMAT PROPERTY PRICES
    ===================================== */

  function formatPrice(price) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  }

  /* =====================================
       7. DISPLAY PROPERTY LISTINGS
    ===================================== */

  function displayProperties(propertyArray) {
    if (!propertyListings) return;

    propertyListings.innerHTML = "";

    if (propertyArray.length === 0) {
      propertyListings.innerHTML = `
                <div class="empty-message">
                    <h3>No properties found</h3>
                    <p>
                        Try changing your search or adjusting your filters.
                    </p>
                </div>
            `;
    } else {
      propertyArray.forEach(function (property) {
        const card = document.createElement("article");

        card.className = "property-card";

        card.innerHTML = `

                    <img
                        src="${property.image}"
                        alt="${property.name}"
                        class="property-image"
                        loading="lazy"
                    >

                    <div class="property-details">

                        <span class="property-type">
                            ${property.type}
                        </span>

                        <h3>${property.name}</h3>

                        <p class="property-location">
                            ${property.city}, USA
                        </p>

                        <p class="property-description">
                            ${property.description}
                        </p>

                        <div class="property-features">

                            <span>
                                ${property.bedrooms} Bedrooms
                            </span>

                            <span>
                                ${property.bathrooms} Bathrooms
                            </span>

                            <span>
                                ${property.guests} Guests
                            </span>

                        </div>

                        <div class="property-bottom">

                            <p class="property-price">
                                <strong>
                                    ${formatPrice(property.price)}
                                </strong>
                                / ${property.period}
                            </p>

                            <a
                                href="booking.html?property=${property.id}"
                                class="view-property-btn">
                                View Property
                            </a>

                        </div>

                    </div>

                `;

        propertyListings.appendChild(card);
      });
    }

    if (propertyCount) {
      propertyCount.textContent =
        propertyArray.length + " Properties Available";
    }

    if (listingCount) {
      listingCount.textContent = propertyArray.length + " properties";
    }
  }

  /* =====================================
       8. FILTER PROPERTIES
    ===================================== */

  function filterProperties() {
    let filteredProperties = [...properties];

    // Rental duration
    if (rentalType && rentalType.value !== "all") {
      filteredProperties = filteredProperties.filter(function (property) {
        return property.rentalType === rentalType.value;
      });
    }

    // State
    if (stateFilter && stateFilter.value !== "all") {
      filteredProperties = filteredProperties.filter(function (property) {
        return property.state === stateFilter.value;
      });
    }

    // City
    if (cityFilter && cityFilter.value.trim() !== "") {
      const city = cityFilter.value.trim().toLowerCase();

      filteredProperties = filteredProperties.filter(function (property) {
        return property.city.toLowerCase().includes(city);
      });
    }

    // Number of guests
    if (guestsFilter && guestsFilter.value !== "") {
      const guestNumber = Number(guestsFilter.value);

      filteredProperties = filteredProperties.filter(function (property) {
        return property.guests >= guestNumber;
      });
    }

    // Minimum price
    if (minPrice && minPrice.value !== "") {
      const minimum = Number(minPrice.value);

      filteredProperties = filteredProperties.filter(function (property) {
        return property.price >= minimum;
      });
    }

    // Maximum price
    if (maxPrice && maxPrice.value !== "") {
      const maximum = Number(maxPrice.value);

      filteredProperties = filteredProperties.filter(function (property) {
        return property.price <= maximum;
      });
    }

    // Bedrooms
    if (bedrooms && bedrooms.value !== "") {
      const bedroomNumber = Number(bedrooms.value);

      filteredProperties = filteredProperties.filter(function (property) {
        if (bedroomNumber === 5) {
          return property.bedrooms >= 5;
        }

        return property.bedrooms === bedroomNumber;
      });
    }

    // Bathrooms
    if (bathrooms && bathrooms.value !== "") {
      const bathroomNumber = Number(bathrooms.value);

      filteredProperties = filteredProperties.filter(function (property) {
        if (bathroomNumber === 4) {
          return property.bathrooms >= 4;
        }

        return property.bathrooms === bathroomNumber;
      });
    }

    // Property type
    if (propertyType && propertyType.value !== "") {
      filteredProperties = filteredProperties.filter(function (property) {
        return property.type === propertyType.value;
      });
    }

    displayProperties(filteredProperties);

    // Update selected state information
    if (selectedState && stateFilter) {
      if (stateFilter.value === "all") {
        selectedState.textContent = "Showing properties across the USA";
      } else {
        const stateName = stateFilter.options[stateFilter.selectedIndex].text;

        selectedState.textContent = "Showing properties in " + stateName;
      }
    }

    return filteredProperties;
  }

  /* =====================================
       9. SEARCH PROPERTIES BUTTON
    ===================================== */

  if (propertySearchForm) {
    propertySearchForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const results = filterProperties();

      if (searchStatus) {
        searchStatus.textContent =
          results.length + " matching properties found.";
      }

      const explorer = document.getElementById("explorer");

      if (explorer) {
        explorer.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  }

  /* =====================================
       10. APPLY ADVANCED FILTERS
    ===================================== */

  if (applyFilters) {
    applyFilters.addEventListener("click", function () {
      const results = filterProperties();

      if (searchStatus) {
        searchStatus.textContent =
          results.length + " properties match your filters.";
      }

      const explorer = document.getElementById("explorer");

      if (explorer) {
        explorer.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  }

  /* =====================================
       11. CLEAR ALL FILTERS
    ===================================== */

  if (clearFilters) {
    clearFilters.addEventListener("click", function () {
      if (rentalType) rentalType.value = "all";

      if (stateFilter) stateFilter.value = "all";

      if (cityFilter) cityFilter.value = "";

      if (guestsFilter) guestsFilter.value = "2";

      if (minPrice) minPrice.value = "";

      if (maxPrice) maxPrice.value = "";

      if (bedrooms) bedrooms.value = "";

      if (bathrooms) bathrooms.value = "";

      if (propertyType) propertyType.value = "";

      if (searchStatus) searchStatus.textContent = "";

      filterProperties();
    });
  }

  /* =====================================
       12. SHOW ALL STATES
    ===================================== */

  if (allStatesButton) {
    allStatesButton.addEventListener("click", function () {
      if (stateFilter) {
        stateFilter.value = "all";
      }

      filterProperties();
    });
  }

  /* =====================================
       13. UPDATE RESULTS WHEN STATE CHANGES
    ===================================== */

  if (stateFilter) {
    stateFilter.addEventListener("change", function () {
      filterProperties();
    });
  }

  /* =====================================
       14. INITIAL PROPERTY DISPLAY
    ===================================== */

  displayProperties(properties);

  console.log("StayNest JavaScript loaded successfully.");
});
