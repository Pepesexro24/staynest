(() => {
  "use strict";

  const STATES = [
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

  const SAMPLE_PROPERTIES = [
    {
      id: "SN001",
      name: "Sunlit Downtown Loft",
      city: "Austin",
      state: "Texas",
      price: 145,
      guests: 4,
      bedrooms: 2,
      bathrooms: 2,
      type: "Apartment",
      duration: "short",
      lat: 30.2672,
      lng: -97.7431,
      symbol: "⌂",
    },
    {
      id: "SN002",
      name: "Coastal Calm Beach House",
      city: "Miami",
      state: "Florida",
      price: 230,
      guests: 6,
      bedrooms: 3,
      bathrooms: 2,
      type: "House",
      duration: "short",
      lat: 25.7617,
      lng: -80.1918,
      symbol: "⌂",
    },
    {
      id: "SN003",
      name: "Brooklyn Brownstone Stay",
      city: "New York",
      state: "New York",
      price: 195,
      guests: 3,
      bedrooms: 2,
      bathrooms: 1,
      type: "Townhouse",
      duration: "monthly",
      lat: 40.6782,
      lng: -73.9442,
      symbol: "⌂",
    },
    {
      id: "SN004",
      name: "Mountain View Cabin",
      city: "Denver",
      state: "Colorado",
      price: 175,
      guests: 5,
      bedrooms: 3,
      bathrooms: 2,
      type: "Cabin",
      duration: "short",
      lat: 39.7392,
      lng: -104.9903,
      symbol: "⌂",
    },
    {
      id: "SN005",
      name: "Golden Gate City Condo",
      city: "San Francisco",
      state: "California",
      price: 210,
      guests: 4,
      bedrooms: 2,
      bathrooms: 2,
      type: "Condo",
      duration: "monthly",
      lat: 37.7749,
      lng: -122.4194,
      symbol: "⌂",
    },
    {
      id: "SN006",
      name: "Desert Bloom Retreat",
      city: "Phoenix",
      state: "Arizona",
      price: 160,
      guests: 6,
      bedrooms: 3,
      bathrooms: 2,
      type: "House",
      duration: "short",
      lat: 33.4484,
      lng: -112.074,
      symbol: "⌂",
    },
    {
      id: "SN007",
      name: "Lakefront Weekend Cottage",
      city: "Chicago",
      state: "Illinois",
      price: 135,
      guests: 4,
      bedrooms: 2,
      bathrooms: 1,
      type: "Condo",
      duration: "short",
      lat: 41.8781,
      lng: -87.6298,
      symbol: "⌂",
    },
    {
      id: "SN008",
      name: "Nashville Music Row Home",
      city: "Nashville",
      state: "Tennessee",
      price: 185,
      guests: 8,
      bedrooms: 4,
      bathrooms: 3,
      type: "House",
      duration: "long",
      lat: 36.1627,
      lng: -86.7816,
      symbol: "⌂",
    },
    {
      id: "SN009",
      name: "Emerald City Modern Suite",
      city: "Seattle",
      state: "Washington",
      price: 170,
      guests: 2,
      bedrooms: 1,
      bathrooms: 1,
      type: "Apartment",
      duration: "monthly",
      lat: 47.6062,
      lng: -122.3321,
      symbol: "⌂",
    },
    {
      id: "SN010",
      name: "Savannah Garden Villa",
      city: "Savannah",
      state: "Georgia",
      price: 205,
      guests: 6,
      bedrooms: 3,
      bathrooms: 3,
      type: "Villa",
      duration: "short",
      lat: 32.0809,
      lng: -81.0912,
      symbol: "⌂",
    },
    {
      id: "SN011",
      name: "Portland Pine Hideaway",
      city: "Portland",
      state: "Oregon",
      price: 125,
      guests: 3,
      bedrooms: 1,
      bathrooms: 1,
      type: "Cabin",
      duration: "long",
      lat: 45.5152,
      lng: -122.6784,
      symbol: "⌂",
    },
    {
      id: "SN012",
      name: "Historic Philly Townhome",
      city: "Philadelphia",
      state: "Pennsylvania",
      price: 155,
      guests: 5,
      bedrooms: 3,
      bathrooms: 2,
      type: "Townhouse",
      duration: "monthly",
      lat: 39.9526,
      lng: -75.1652,
      symbol: "⌂",
    },
    {
      id: "SN013",
      name: "New Orleans Courtyard Home",
      city: "New Orleans",
      state: "Louisiana",
      price: 150,
      guests: 4,
      bedrooms: 2,
      bathrooms: 2,
      type: "House",
      duration: "short",
      lat: 29.9511,
      lng: -90.0715,
      symbol: "⌂",
    },
    {
      id: "SN014",
      name: "Boston Brick Apartment",
      city: "Boston",
      state: "Massachusetts",
      price: 220,
      guests: 2,
      bedrooms: 1,
      bathrooms: 1,
      type: "Apartment",
      duration: "monthly",
      lat: 42.3601,
      lng: -71.0589,
      symbol: "⌂",
    },
    {
      id: "SN015",
      name: "Salt Lake City Basecamp",
      city: "Salt Lake City",
      state: "Utah",
      price: 140,
      guests: 4,
      bedrooms: 2,
      bathrooms: 1,
      type: "Condo",
      duration: "long",
      lat: 40.7608,
      lng: -111.891,
      symbol: "⌂",
    },
    {
      id: "SN016",
      name: "Honolulu Palm Villa",
      city: "Honolulu",
      state: "Hawaii",
      price: 285,
      guests: 6,
      bedrooms: 3,
      bathrooms: 2,
      type: "Villa",
      duration: "short",
      lat: 21.3069,
      lng: -157.8583,
      symbol: "⌂",
    },
    {
      id: "SN017",
      name: "Boise River House",
      city: "Boise",
      state: "Idaho",
      price: 130,
      guests: 4,
      bedrooms: 2,
      bathrooms: 2,
      type: "House",
      duration: "long",
      lat: 43.615,
      lng: -116.2023,
      symbol: "⌂",
    },
    {
      id: "SN018",
      name: "Charlotte City Nest",
      city: "Charlotte",
      state: "North Carolina",
      price: 165,
      guests: 4,
      bedrooms: 2,
      bathrooms: 2,
      type: "Apartment",
      duration: "monthly",
      lat: 35.2271,
      lng: -80.8431,
      symbol: "⌂",
    },
  ];

  const STORAGE_KEY = "staynest-demo-properties-v1";
  const $ = (id) => document.getElementById(id);

  let properties = [...SAMPLE_PROPERTIES, ...loadSavedProperties()];
  let map = null;
  let stateLayer = null;
  let markerLayer = null;
  let mapReady = false;

  function loadSavedProperties() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveProperties() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(properties.filter((p) => p.demoAdded)),
      );

      return true;
    } catch (_) {
      return false;
    }
  }

  function populateStateSelects() {
    ["stateFilter", "hostState"].forEach((id) => {
      const select = $(id);
      if (!select) return;

      STATES.forEach((state) => {
        const option = document.createElement("option");
        option.value = state;
        option.textContent = state;
        select.appendChild(option);
      });
    });
  }

  function currentFilters() {
    return {
      duration: $("rentalDuration").value,
      state: $("stateFilter").value,
      city: $("cityFilter").value.trim().toLowerCase(),
      guests: Number($("guestFilter").value || 1),

      minPrice: $("minPrice").value === "" ? 0 : Number($("minPrice").value),

      maxPrice:
        $("maxPrice").value === "" ? Infinity : Number($("maxPrice").value),

      bedrooms: Number($("bedroomFilter").value || 0),
      bathrooms: Number($("bathroomFilter").value || 0),
      type: $("propertyTypeFilter").value,
    };
  }

  function filteredProperties() {
    const f = currentFilters();

    return properties.filter(
      (p) =>
        (f.duration === "any" || p.duration === f.duration) &&
        (f.state === "all" || p.state === f.state) &&
        (!f.city || p.city.toLowerCase().includes(f.city)) &&
        p.guests >= f.guests &&
        p.price >= f.minPrice &&
        p.price <= f.maxPrice &&
        p.bedrooms >= f.bedrooms &&
        p.bathrooms >= f.bathrooms &&
        (f.type === "all" || p.type === f.type),
    );
  }

  function escapeHTML(value) {
    return String(value).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }

  function renderCards(list) {
    const target = $("propertyListings");
    target.innerHTML = "";

    $("resultCount").textContent =
      `${list.length} ${list.length === 1 ? "stay" : "stays"}`;

    $("emptyState").hidden = list.length !== 0;

    list.forEach((p, index) => {
      const card = document.createElement("article");
      card.className = "property-card";

      card.innerHTML = `
        <div class="property-visual tone-${(index % 4) + 1}">
          <span class="visual-label">${escapeHTML(p.state)}</span>
          <span class="visual-symbol" aria-hidden="true">
            ${escapeHTML(p.symbol || "⌂")}
          </span>
        </div>

        <div class="property-body">
          <p class="property-location">
            ${escapeHTML(p.city)}, ${escapeHTML(p.state)}
          </p>

          <h3 class="property-title">${escapeHTML(p.name)}</h3>

          <div class="property-meta">
            <span>♙ ${p.guests} guests</span>
            <span>▱ ${p.bedrooms} bed</span>
            <span>◫ ${p.bathrooms} bath</span>
          </div>

          <div class="property-price-row">
            <span class="property-price">
              $${Number(p.price).toLocaleString()}
              <small>/ night</small>
            </span>

            <span class="property-type">${escapeHTML(p.type)}</span>
          </div>
        </div>
      `;

      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Show ${p.name} on the map`);

      const focusProperty = () => {
        if (
          mapReady &&
          Number.isFinite(Number(p.lat)) &&
          Number.isFinite(Number(p.lng))
        ) {
          map.setView([Number(p.lat), Number(p.lng)], 7, { animate: true });

          const marker =
            markerLayer &&
            markerLayer.getLayers().find((m) => m.options.propertyId === p.id);

          if (marker) marker.openPopup();
        }
      };

      card.addEventListener("click", focusProperty);

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          focusProperty();
        }
      });

      target.appendChild(card);
    });

    $("searchStatus").textContent = list.length
      ? `Showing ${list.length} matching ${
          list.length === 1 ? "property" : "properties"
        }. Sample listings are for demonstration.`
      : "No properties match the current filters.";
  }

  function priceIcon(price) {
    return L.divIcon({
      className: "staynest-price-marker",
      html: `<span>$${Math.round(Number(price))}</span>`,
      iconSize: [70, 30],
      iconAnchor: [35, 30],
      popupAnchor: [0, -29],
    });
  }

  function markerPopup(p) {
    return `
      <div class="map-popup">
        <strong>${escapeHTML(p.name)}</strong>
        <span>${escapeHTML(p.city)}, ${escapeHTML(p.state)}</span>
        <b>$${Number(p.price).toLocaleString()} / night</b>
      </div>
    `;
  }

  function updateMarkers(list) {
    if (!mapReady || !markerLayer) return;

    markerLayer.clearLayers();

    list.forEach((p) => {
      if (!Number.isFinite(Number(p.lat)) || !Number.isFinite(Number(p.lng))) {
        return;
      }

      const marker = L.marker([Number(p.lat), Number(p.lng)], {
        icon: priceIcon(p.price),
        propertyId: p.id,
        keyboard: true,
        title: `${p.name} — $${p.price}/night`,
      });

      marker.bindPopup(markerPopup(p));
      marker.addTo(markerLayer);
    });
  }

  function styleState(feature) {
    const name =
      feature.properties &&
      (feature.properties.name || feature.properties.NAME);

    const selected = $("stateFilter").value === name;

    const hasMatches = properties.some((p) => p.state === name);

    return {
      color: selected ? "#b68128" : "#92a4ac",
      weight: selected ? 2.5 : 1,
      opacity: 1,
      fillColor: selected ? "#e6c987" : hasMatches ? "#d8e8e5" : "#e8edef",
      fillOpacity: selected ? 0.9 : 0.75,
    };
  }

  function onStateFeature(feature, layer) {
    const stateName =
      feature.properties &&
      (feature.properties.name || feature.properties.NAME);

    if (!stateName) return;

    layer.bindTooltip(stateName, {
      sticky: true,
      direction: "auto",
    });

    layer.on({
      mouseover: (e) => {
        const l = e.target;

        l.setStyle({
          weight: 2,
          color: "#b68128",
          fillOpacity: 0.95,
        });

        if (typeof l.bringToFront === "function") {
          l.bringToFront();
        }
      },

      mouseout: () => {
        if (stateLayer) stateLayer.resetStyle(layer);
      },

      click: () => {
        $("stateFilter").value = stateName;
        refreshResults();
      },
    });
  }

  async function initializeMap() {
    const mapElement = $("usaMap");

    if (!window.L) {
      mapElement.innerHTML = `
        <div class="map-fallback">
          The interactive map library could not load.
          Check your internet connection and reload this page.
        </div>
      `;
      return;
    }

    map = L.map("usaMap", {
      scrollWheelZoom: false,
      minZoom: 3,
      maxZoom: 9,
    }).setView([39.2, -96.5], 4);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    markerLayer = L.layerGroup().addTo(map);

    try {
      const response = await fetch(
        "https://raw.githubusercontent.com/PublicaMundi/MappingAPI/master/data/geojson/us-states.json",
      );

      if (!response.ok) {
        throw new Error("State boundary data request failed");
      }

      const geojson = await response.json();

      stateLayer = L.geoJSON(geojson, {
        style: styleState,
        onEachFeature: onStateFeature,
      }).addTo(map);

      map.fitBounds(stateLayer.getBounds(), {
        padding: [8, 8],
      });

      mapReady = true;
      refreshResults();
    } catch (error) {
      mapElement.insertAdjacentHTML(
        "beforeend",
        `<div class="map-fallback map-error">
          State outlines could not load. Check your internet connection,
          then reload.
        </div>`,
      );

      mapReady = false;
      updateMarkers(filteredProperties());
    }

    setTimeout(() => {
      if (map) map.invalidateSize();
    }, 100);
  }

  function refreshResults() {
    const list = filteredProperties();

    renderCards(list);
    updateMarkers(list);

    if (stateLayer) {
      stateLayer.setStyle(styleState);
    }
  }

  function clearFilters() {
    $("rentalDuration").value = "any";
    $("stateFilter").value = "all";
    $("cityFilter").value = "";
    $("guestFilter").value = "1";
    $("minPrice").value = "";
    $("maxPrice").value = "";
    $("bedroomFilter").value = "0";
    $("bathroomFilter").value = "0";
    $("propertyTypeFilter").value = "all";

    refreshResults();

    if (mapReady && stateLayer) {
      map.fitBounds(stateLayer.getBounds(), {
        padding: [8, 8],
      });
    }
  }

  function addLandlordProperty(event) {
    event.preventDefault();

    const p = {
      id: `HOST-${Date.now()}`,
      name: $("hostName").value.trim(),
      type: $("hostType").value,
      state: $("hostState").value,
      city: $("hostCity").value.trim(),
      price: Number($("hostPrice").value),
      guests: Number($("hostGuests").value),
      bedrooms: Number($("hostBedrooms").value),
      bathrooms: Number($("hostBathrooms").value),
      lat: Number($("hostLat").value),
      lng: Number($("hostLng").value),
      duration: "short",
      symbol: "⌂",
      demoAdded: true,
    };

    if (
      !STATES.includes(p.state) ||
      !p.name ||
      !p.city ||
      !Number.isFinite(p.lat) ||
      !Number.isFinite(p.lng)
    ) {
      $("hostStatus").textContent =
        "Please complete all fields and provide valid map coordinates.";
      return;
    }

    if (p.lat < 18 || p.lat > 72 || p.lng < -180 || p.lng > -60) {
      $("hostStatus").textContent =
        "These coordinates appear outside the expected United States area. Please check them.";
      return;
    }

    properties.push(p);

    const saved = saveProperties();

    $("hostStatus").textContent = saved
      ? "Demo listing added and saved in this browser. It is now available in Explore."
      : "Listing added for this page session, but browser storage was unavailable.";

    $("landlordForm").reset();

    $("hostGuests").value = "4";
    $("hostBedrooms").value = "2";
    $("hostBathrooms").value = "1";

    refreshResults();

    if (mapReady) {
      map.setView([p.lat, p.lng], 7, {
        animate: true,
      });
    }
  }

  function init() {
    populateStateSelects();

    $("year").textContent = new Date().getFullYear();

    const filterIds = [
      "rentalDuration",
      "stateFilter",
      "cityFilter",
      "guestFilter",
      "minPrice",
      "maxPrice",
      "bedroomFilter",
      "bathroomFilter",
      "propertyTypeFilter",
    ];

    filterIds.forEach((id) => {
      const eventName =
        id === "cityFilter" || id === "minPrice" || id === "maxPrice"
          ? "input"
          : "change";

      $(id).addEventListener(eventName, refreshResults);
    });

    $("searchBtn").addEventListener("click", refreshResults);
    $("clearFilters").addEventListener("click", clearFilters);
    $("emptyClear").addEventListener("click", clearFilters);

    $("landlordForm").addEventListener("submit", addLandlordProperty);

    refreshResults();
    initializeMap();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
