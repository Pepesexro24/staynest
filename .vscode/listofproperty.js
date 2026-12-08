document.addEventListener("DOMContentLoaded", () => {
  // Create the property details popup.
  const modal = document.createElement("div");

  modal.innerHTML = `
    <div id="propertyModal" style="
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9999;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(0, 0, 0, 0.65);
    ">
      <div style="
        position: relative;
        width: min(100%, 560px);
        max-height: 90vh;
        overflow-y: auto;
        border-radius: 16px;
        background: white;
        padding: 26px;
      ">
        <button id="closePropertyModal" style="
          position: absolute;
          top: 12px;
          right: 16px;
          border: 0;
          background: transparent;
          color: #1d5d4f;
          cursor: pointer;
          font-size: 34px;
        ">&times;</button>

        <div id="propertyModalContent"></div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const propertyModal = document.getElementById("propertyModal");
  const modalContent = document.getElementById("propertyModalContent");
  const closeButton = document.getElementById("closePropertyModal");

  function openProperty(card) {
    const image = card.querySelector("img");
    const location = card.querySelector(".location");
    const title = card.querySelector("h3");
    const details = card.querySelector(".details");
    const price = card.querySelector(".price");
    const tag = card.querySelector(".property-tag");

    modalContent.innerHTML = `
      <img
        src="${image.src}"
        alt="${image.alt}"
        style="
          width: 100%;
          height: 260px;
          object-fit: cover;
          border-radius: 10px;
          margin-bottom: 20px;
        "
      >

      <span style="
        display: inline-block;
        padding: 6px 10px;
        border-radius: 999px;
        color: #1d5d4f;
        background: #e2f1eb;
        font-size: 12px;
        font-weight: 700;
      ">${tag.textContent}</span>

      <p style="margin: 16px 0 7px; color: #1d5d4f; font-weight: 700;">
        ${location.textContent}
      </p>

      <h2 style="margin: 0 0 12px; color: #202520;">
        ${title.textContent}
      </h2>

      <p style="color: #687168;">
        ${details.textContent}
      </p>

      <h3 style="color: #202520;">
        ${price.textContent}
      </h3>

      <p style="line-height: 1.6; color: #687168;">
        Enjoy a comfortable StayNest home in a great location.
        Contact the host to check availability and make a booking.
      </p>

      <button id="bookPropertyButton" style="
        width: 100%;
        margin-top: 12px;
        padding: 14px;
        border: 0;
        border-radius: 7px;
        background: #1d5d4f;
        color: white;
        cursor: pointer;
        font-size: 16px;
        font-weight: 700;
      ">
        Request booking
      </button>
    `;

    propertyModal.style.display = "flex";
    document.body.style.overflow = "hidden";

    document
      .getElementById("bookPropertyButton")
      .addEventListener("click", () => {
        alert(`Booking request sent for: ${title.textContent}`);
      });
  }

  function closeProperty() {
    propertyModal.style.display = "none";
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".usa-property-card").forEach((card) => {
    card.addEventListener("click", () => openProperty(card));

    card
      .querySelector(".view-property-btn")
      .addEventListener("click", (event) => {
        event.stopPropagation();
        openProperty(card);
      });
  });

  closeButton.addEventListener("click", closeProperty);

  propertyModal.addEventListener("click", (event) => {
    if (event.target === propertyModal) {
      closeProperty();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProperty();
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.createElement("div");

  modal.innerHTML = `
    <div id="bookingModal" class="booking-modal">
      <div class="booking-box">
        <button id="closeBookingModal" class="close-modal">&times;</button>
        <div id="bookingContent"></div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const bookingModal = document.getElementById("bookingModal");
  const bookingContent = document.getElementById("bookingContent");
  const closeModalButton = document.getElementById("closeBookingModal");

  // Popup styling added by JavaScript.
  const styles = document.createElement("style");
  styles.textContent = `
    .booking-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9999;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(0, 0, 0, 0.68);
    }

    .booking-modal.show {
      display: flex;
    }

    .booking-box {
      position: relative;
      width: min(100%, 600px);
      max-height: 90vh;
      overflow-y: auto;
      border-radius: 16px;
      background: #fff;
      padding: 28px;
    }

    .close-modal {
      position: absolute;
      top: 10px;
      right: 16px;
      border: 0;
      background: transparent;
      color: #1d5d4f;
      cursor: pointer;
      font-size: 34px;
    }

    .booking-image {
      width: 100%;
      height: 250px;
      border-radius: 10px;
      object-fit: cover;
    }

    .booking-form {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-top: 20px;
    }

    .booking-form label {
      display: grid;
      gap: 7px;
      color: #17221d;
      font-size: 14px;
      font-weight: 700;
    }

    .booking-form input,
    .booking-form select {
      padding: 12px;
      border: 1px solid #d8ded9;
      border-radius: 7px;
      font: inherit;
    }

    .booking-form button {
      grid-column: 1 / -1;
      padding: 14px;
      border: 0;
      border-radius: 8px;
      background: #1d5d4f;
      color: #fff;
      cursor: pointer;
      font-size: 16px;
      font-weight: 700;
    }

    .booking-form button:hover {
      background: #123f32;
    }

    @media (max-width: 520px) {
      .booking-form {
        grid-template-columns: 1fr;
      }
    }
  `;
  document.head.appendChild(styles);

  function openBookingModal(property) {
    bookingContent.innerHTML = `
      <img class="booking-image" src="${property.image}" alt="${property.title}">

      <p class="location">${property.location}</p>
      <h2>${property.title}</h2>
      <p class="details">${property.details}</p>
      <h3 class="price">${property.price}</h3>

      <form class="booking-form" id="bookingForm">
        <label>
          Check-in
          <input type="date" id="checkIn" required>
        </label>

        <label>
          Check-out
          <input type="date" id="checkOut" required>
        </label>

        <label>
          Guests
          <select id="bookingGuests">
            <option value="1">1 Guest</option>
            <option value="2" selected>2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5">5+ Guests</option>
          </select>
        </label>

        <button type="submit">Request booking</button>
      </form>
    `;

    bookingModal.classList.add("show");
    document.body.style.overflow = "hidden";

    const today = new Date().toISOString().split("T")[0];
    document.getElementById("checkIn").min = today;
    document.getElementById("checkOut").min = today;

    document
      .getElementById("bookingForm")
      .addEventListener("submit", (event) => {
        event.preventDefault();

        const loggedInUser = JSON.parse(
          localStorage.getItem("staynestLoggedInUser"),
        );

        if (!loggedInUser) {
          alert("Please log in before making a booking request.");
          window.location.href = "login.html";
          return;
        }

        const booking = {
          property: property.title,
          location: property.location,
          price: property.price,
          checkIn: document.getElementById("checkIn").value,
          checkOut: document.getElementById("checkOut").value,
          guests: document.getElementById("bookingGuests").value,
          guestName: loggedInUser.name,
          guestEmail: loggedInUser.email,
        };

        const bookings =
          JSON.parse(localStorage.getItem("staynestBookings")) || [];
        bookings.push(booking);

        localStorage.setItem("staynestBookings", JSON.stringify(bookings));

        alert(
          `Booking request sent!\n\n` +
            `Property: ${booking.property}\n` +
            `Check-in: ${booking.checkIn}\n` +
            `Check-out: ${booking.checkOut}`,
        );

        closeBookingModal();
      });
  }

  function closeBookingModal() {
    bookingModal.classList.remove("show");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".usa-property-card").forEach((card) => {
    const property = {
      image: card.querySelector("img").src,
      title: card.querySelector("h3").textContent,
      location: card.querySelector(".location").textContent,
      details: card.querySelector(".details").textContent,
      price: card.querySelector(".price").textContent,
    };

    card.addEventListener("click", () => openBookingModal(property));

    const button = card.querySelector(".view-property-btn");

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      openBookingModal(property);
    });
  });

  closeModalButton.addEventListener("click", closeBookingModal);

  bookingModal.addEventListener("click", (event) => {
    if (event.target === bookingModal) {
      closeBookingModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeBookingModal();
    }
  });
});