document.addEventListener("DOMContentLoaded", () => {
  const properties = [
    {
      id: 1,
      title: "Modern Downtown Apartment",
      location: "New York, NY",
      state: "New York",
      type: "shortlet",
      price: "$180 / night",
      bedrooms: 2,
      bathrooms: 2,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900",
      coords: [40.7128, -74.006],
      description:
        "A stylish apartment close to restaurants, shopping, and New York attractions.",
    },
    {
      id: 2,
      title: "Sunny Beach Home",
      location: "Miami, FL",
      state: "Florida",
      type: "shortlet",
      price: "$220 / night",
      bedrooms: 3,
      bathrooms: 2,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
      coords: [25.7617, -80.1918],
      description:
        "A bright and relaxing home close to Miami Beach and city nightlife.",
    },
    {
      id: 3,
      title: "Elegant City Residence",
      location: "Los Angeles, CA",
      state: "California",
      type: "longterm",
      price: "$3,200 / month",
      bedrooms: 3,
      bathrooms: 3,
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
      coords: [34.0522, -118.2437],
      description:
        "A spacious long-term residence in the heart of Los Angeles.",
    },
    {
      id: 4,
      title: "Cozy Lakeside Apartment",
      location: "Chicago, IL",
      state: "Illinois",
      type: "longterm",
      price: "$2,100 / month",
      bedrooms: 2,
      bathrooms: 1,
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      coords: [41.8781, -87.6298],
      description:
        "A comfortable apartment with easy access to Chicago's best neighborhoods.",
    },
    {
      id: 5,
      title: "Modern Texas Retreat",
      location: "Austin, TX",
      state: "Texas",
      type: "shortlet",
      price: "$160 / night",
      bedrooms: 2,
      bathrooms: 2,
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
      coords: [30.2672, -97.7431],
      description:
        "A peaceful and modern retreat near Austin's music and food scene.",
    },
    {
      id: 6,
      title: "Seattle Skyline Studio",
      location: "Seattle, WA",
      state: "Washington",
      type: "longterm",
      price: "$2,400 / month",
      bedrooms: 1,
      bathrooms: 1,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
      coords: [47.6062, -122.3321],
      description: "A beautiful studio apartment with city and skyline views.",
    },
  ];

  const listings = document.getElementById("propertyListings");
  const propertyCount = document.getElementById("propertyCount");
  const listingCount = document.getElementById("listingCount");
  const searchInput = document.getElementById("locationSearch");
  const rentalType = document.getElementById("rentalType");
  const searchButton = document.getElementById("searchButton");
  const resetButton = document.getElementById("resetButton");
  const allStatesButton = document.getElementById("allStatesButton");
  const selectedState = document.getElementById("selectedState");
  const mapElement = document.getElementById("usaMap");

  let activeState = "All states";
  let map = null;
  let markers = [];

  // Creates the popup used when a user clicks a property card.
  const modal = document.createElement("div");
  modal.className = "property-modal";
  modal.innerHTML = `
    <div class="modal-backdrop"></div>
    <div class="modal-content" role="dialog" aria-modal="true">
      <button class="modal-close" aria-label="Close property details">&times;</button>
      <div id="modalPropertyContent"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const modalContent = document.getElementById("modalPropertyContent");
  const closeModalButton = modal.querySelector(".modal-close");
  const modalBackdrop = modal.querySelector(".modal-backdrop");

  function openModal(property) {
    modalContent.innerHTML = `
      <img class="modal-image" src="${property.image}" alt="${property.title}">
      <p class="location">${property.location}</p>
      <h2>${property.title}</h2>
      <p>${property.description}</p>
      <p><strong>${property.bedrooms}</strong> Bedrooms ·
         <strong>${property.bathrooms}</strong> Bathrooms</p>
      <p class="price">${property.price}</p>
      <button class="book-now-btn">Request booking</button>
    `;

    modal.classList.add("show");
    document.body.style.overflow = "hidden";

    modal.querySelector(".book-now-btn").addEventListener("click", () => {
      alert(`Your booking request for "${property.title}" has been started.`);
    });
  }

  function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
  }

  closeModalButton.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  function getFilteredProperties() {
    const searchTerm = searchInput
      ? searchInput.value.trim().toLowerCase()
      : "";
    const selectedType = rentalType ? rentalType.value : "all";

    return properties.filter((property) => {
      const matchesSearch =
        property.title.toLowerCase().includes(searchTerm) ||
        property.location.toLowerCase().includes(searchTerm) ||
        property.state.toLowerCase().includes(searchTerm);

      const matchesType =
        selectedType === "all" || property.type === selectedType;

      const matchesState =
        activeState === "All states" || property.state === activeState;

      return matchesSearch && matchesType && matchesState;
    });
  }

  function displayProperties(items) {
    if (!listings) return;

    listings.innerHTML = "";

    if (propertyCount) {
      propertyCount.textContent = `${items.length} properties found`;
    }

    if (listingCount) {
      listingCount.textContent = `${items.length} ${
        items.length === 1 ? "property" : "properties"
      }`;
    }

    if (items.length === 0) {
      listings.innerHTML = `
        <p class="no-results">
          No properties match your search. Try another location or rental type.
        </p>
      `;
      return;
    }

    items.forEach((property) => {
      const card = document.createElement("article");

      card.className = "property-card";
      card.tabIndex = 0;
      card.innerHTML = `
        <div class="property-image">
          <img src="${property.image}" alt="${property.title}">
          <span class="property-tag">${
            property.type === "shortlet" ? "Shortlet" : "Long-term"
          }</span>
        </div>
        <div class="property-info">
          <p class="location">${property.location}</p>
          <h3>${property.title}</h3>
          <p class="details">${property.bedrooms} Bedrooms · ${
            property.bathrooms
          } Bathrooms</p>
          <p class="price">${property.price}</p>
          <button class="view-property-btn" type="button">
            View property
          </button>
        </div>
      `;

      const openProperty = () => openModal(property);

      card.addEventListener("click", openProperty);

      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProperty();
        }
      });

      card
        .querySelector(".view-property-btn")
        .addEventListener("click", (event) => {
          event.stopPropagation();
          openProperty();
        });

      listings.appendChild(card);
    });
  }

  function clearMarkers() {
    markers.forEach((marker) => map.removeLayer(marker));
    markers = [];
  }

  function updateMarkers(items) {
    if (!map || typeof L === "undefined") return;

    clearMarkers();

    items.forEach((property) => {
      const marker = L.marker(property.coords).addTo(map).bindPopup(`
          <strong>${property.title}</strong><br>
          ${property.location}<br>
          ${property.price}<br>
          <button class="map-view-btn" data-id="${property.id}">
            View property
          </button>
        `);

      marker.on("popupopen", () => {
        const button = document.querySelector(
          `.map-view-btn[data-id="${property.id}"]`,
        );

        if (button) {
          button.addEventListener("click", () => openModal(property));
        }
      });

      marker.on("click", () => {
        activeState = property.state;

        if (selectedState) {
          selectedState.textContent = `Showing properties in ${property.state}`;
        }

        displayProperties(getFilteredProperties());
      });

      markers.push(marker);
    });
  }

  function applyFilters() {
    const filteredProperties = getFilteredProperties();
    displayProperties(filteredProperties);
    updateMarkers(filteredProperties);
  }

  function setupMap() {
    if (!mapElement || typeof L === "undefined") return;

    map = L.map("usaMap").setView([39.8283, -98.5795], 4);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    updateMarkers(properties);
  }

  if (searchButton) {
    searchButton.addEventListener("click", applyFilters);
  }

  if (searchInput) {
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") applyFilters();
    });
  }

  if (rentalType) {
    rentalType.addEventListener("change", applyFilters);
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (rentalType) rentalType.value = "all";

      activeState = "All states";

      if (selectedState) {
        selectedState.textContent = "Showing properties across the USA";
      }

      if (map) {
        map.setView([39.8283, -98.5795], 4);
      }

      applyFilters();
    });
  }

  if (allStatesButton) {
    allStatesButton.addEventListener("click", () => {
      activeState = "All states";

      if (selectedState) {
        selectedState.textContent = "Showing properties across the USA";
      }

      if (map) {
        map.setView([39.8283, -98.5795], 4);
      }

      applyFilters();
    });
  }

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((item) => {
        item.classList.remove("active");
      });

      tab.classList.add("active");

      if (rentalType) {
        rentalType.value = tab.dataset.type || "all";
      }

      applyFilters();
    });
  });

  setupMap();
  displayProperties(properties);
});
