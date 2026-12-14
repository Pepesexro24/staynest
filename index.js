const locations = [
  ["alabama", "Birmingham"],
  ["alaska", "Anchorage"],
  ["arizona", "Phoenix"],
  ["arkansas", "Little Rock"],
  ["california", "Los Angeles"],
  ["colorado", "Denver"],
  ["connecticut", "Hartford"],
  ["delaware", "Wilmington"],
  ["florida", "Miami"],
  ["georgia", "Atlanta"],
  ["hawaii", "Honolulu"],
  ["idaho", "Boise"],
  ["illinois", "Chicago"],
  ["indiana", "Indianapolis"],
  ["iowa", "Des Moines"],
  ["kansas", "Wichita"],
  ["kentucky", "Louisville"],
  ["louisiana", "New Orleans"],
  ["maine", "Portland"],
  ["maryland", "Baltimore"],
  ["massachusetts", "Boston"],
  ["michigan", "Detroit"],
  ["minnesota", "Minneapolis"],
  ["mississippi", "Jackson"],
  ["missouri", "Kansas City"],
  ["montana", "Billings"],
  ["nebraska", "Omaha"],
  ["nevada", "Las Vegas"],
  ["new-hampshire", "Manchester"],
  ["new-jersey", "Newark"],
  ["new-mexico", "Albuquerque"],
  ["new-york", "New York"],
  ["north-carolina", "Charlotte"],
  ["north-dakota", "Fargo"],
  ["ohio", "Columbus"],
  ["oklahoma", "Oklahoma City"],
  ["oregon", "Portland"],
  ["pennsylvania", "Philadelphia"],
  ["rhode-island", "Providence"],
  ["south-carolina", "Charleston"],
  ["south-dakota", "Sioux Falls"],
  ["tennessee", "Nashville"],
  ["texas", "Austin"],
  ["utah", "Salt Lake City"],
  ["vermont", "Burlington"],
  ["virginia", "Richmond"],
  ["washington", "Seattle"],
  ["west-virginia", "Charleston"],
  ["wisconsin", "Milwaukee"],
  ["wyoming", "Cheyenne"],
];

const houseImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
];

/* Creates two sample houses for every U.S. state: 100 listings total. */
const properties = locations.flatMap(([state, city], index) => [
  {
    id: index * 2 + 1,
    title: `Modern Family House in ${city}`,
    city: city,
    state: state,
    type: "House",
    duration: "longterm",
    price: 1200 + index * 55,
    bedrooms: 3,
    bathrooms: 2,
    guests: 5,
    image: houseImages[index % houseImages.length],
  },
  {
    id: index * 2 + 2,
    title: `Comfortable Home near Downtown ${city}`,
    city: city,
    state: state,
    type: "House",
    duration: index % 2 === 0 ? "shortlet" : "longterm",
    price: index % 2 === 0 ? 130 + index * 4 : 1600 + index * 60,
    bedrooms: 4,
    bathrooms: 3,
    guests: 5,
    image: houseImages[(index + 1) % houseImages.length],
  },
]);

const elements = {
  rentalType: document.querySelector("#rentalType"),
  state: document.querySelector("#stateFilter"),
  city: document.querySelector("#cityFilter"),
  guests: document.querySelector("#guests"),
  minPrice: document.querySelector("#min-price"),
  maxPrice: document.querySelector("#max-price"),
  bedrooms: document.querySelector("#bedrooms"),
  bathrooms: document.querySelector("#bathrooms"),
  propertyType: document.querySelector("#property-type"),
  listings: document.querySelector("#propertyListings"),
  listingCount: document.querySelector("#listingCount"),
  propertyCount: document.querySelector("#propertyCount"),
  selectedState: document.querySelector("#selectedState"),
  map: document.querySelector("#usaMap"),
  searchButton: document.querySelector("#searchBtn"),
  applyButton: document.querySelector("#applyFilters"),
  clearButton: document.querySelector("#clearFilters"),
  allStatesButton: document.querySelector("#allStatesButton"),
};

function titleCase(value) {
  return value
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getFilteredProperties() {
  const rentalType = elements.rentalType.value;
  const state = elements.state.value;
  const city = elements.city.value.trim().toLowerCase();
  const guests = Number(elements.guests.value);
  const minPrice = Number(elements.minPrice.value) || 0;
  const maxPrice = Number(elements.maxPrice.value) || Infinity;
  const bedrooms = Number(elements.bedrooms.value) || 0;
  const bathrooms = Number(elements.bathrooms.value) || 0;
  const propertyType = elements.propertyType.value;

  return properties.filter((property) => {
    const rentalMatches =
      rentalType === "all" || property.duration === rentalType;

    const stateMatches = state === "all" || property.state === state;

    const cityMatches = !city || property.city.toLowerCase().includes(city);

    const guestsMatch = property.guests >= guests;
    const priceMatches =
      property.price >= minPrice && property.price <= maxPrice;

    const bedroomsMatch = property.bedrooms >= bedrooms;
    const bathroomsMatch = property.bathrooms >= bathrooms;

    const typeMatches = !propertyType || property.type === propertyType;

    return (
      rentalMatches &&
      stateMatches &&
      cityMatches &&
      guestsMatch &&
      priceMatches &&
      bedroomsMatch &&
      bathroomsMatch &&
      typeMatches
    );
  });
}

function getPriceLabel(property) {
  if (property.duration === "longterm") {
    return `$${property.price.toLocaleString()} / month`;
  }

  return `$${property.price} / night`;
}

function renderListings(propertyList) {
  if (propertyList.length === 0) {
    elements.listings.innerHTML = `
      <p class="empty-message">
        No houses match your filters. Try changing your search.
      </p>
    `;
  } else {
    elements.listings.innerHTML = propertyList
      .map((property) => {
        return `
          <article class="property-card">
            <img
              src="${property.image}"
              alt="${property.title}"
            >

            <div class="property-card-content">
              <p class="property-location">
                ${property.city}, ${titleCase(property.state)}
              </p>

              <h4>${property.title}</h4>

              <p>
                ${property.bedrooms} bedrooms ·
                ${property.bathrooms} bathrooms ·
                Up to ${property.guests} guests
              </p>

              <strong>${getPriceLabel(property)}</strong>
            </div>
          </article>
        `;
      })
      .join("");
  }

  const countText = `${propertyList.length} ${
    propertyList.length === 1 ? "property" : "properties"
  }`;

  elements.listingCount.textContent = countText;
  elements.propertyCount.textContent = `${countText} available`;
}

function renderStateButtons() {
  elements.map.innerHTML = locations
    .map(([state]) => {
      return `
        <button
          type="button"
          class="map-state"
          data-state="${state}"
        >
          ${titleCase(state)}
        </button>
      `;
    })
    .join("");

  elements.map.addEventListener("click", (event) => {
    const stateButton = event.target.closest("[data-state]");

    if (!stateButton) return;

    elements.state.value = stateButton.dataset.state;
    applyFilters();

    document.querySelector("#listings").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
}

function updateSelectedStateText() {
  const selectedState = elements.state.value;

  if (selectedState === "all") {
    elements.selectedState.textContent = "Showing properties across the USA";
  } else {
    elements.selectedState.textContent = `Showing properties in ${titleCase(selectedState)}`;
  }
}

function applyFilters() {
  updateSelectedStateText();

  const filteredProperties = getFilteredProperties();

  renderListings(filteredProperties);
}

function clearFilters() {
  elements.rentalType.value = "all";
  elements.state.value = "all";
  elements.city.value = "";
  elements.guests.value = "2";
  elements.minPrice.value = "";
  elements.maxPrice.value = "";
  elements.bedrooms.value = "";
  elements.bathrooms.value = "";
  elements.propertyType.value = "";

  applyFilters();
}

elements.searchButton.addEventListener("click", () => {
  applyFilters();

  document.querySelector("#listings").scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});

elements.applyButton.addEventListener("click", applyFilters);

elements.clearButton.addEventListener("click", clearFilters);

elements.allStatesButton.addEventListener("click", () => {
  elements.state.value = "all";
  applyFilters();
});

elements.city.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    applyFilters();
  }
});

renderStateButtons();
applyFilters();
