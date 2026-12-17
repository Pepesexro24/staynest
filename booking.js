const bookingForm = document.getElementById("stayBookingForm");

const bookingType = document.getElementById("bookingType");
const shortletFields = document.getElementById("shortletFields");
const longtermFields = document.getElementById("longtermFields");

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const movein = document.getElementById("movein");

const checkinTime = document.getElementById("checkinTime");
const duration = document.getElementById("duration");

const guests = document.getElementById("guests");
const bookingPrice = document.getElementById("bookingPrice");
const bookingMessage = document.getElementById("bookingMessage");

const apartment = document.querySelector(".staynest-booking");

const nightlyRate = Number(apartment.dataset.nightlyRate);
const monthlyRent = Number(apartment.dataset.monthlyRent);

// Set today's date as the earliest booking date
const today = new Date();
const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

checkin.min = todayString;
movein.min = todayString;

checkout.min = todayString;

// Switch between booking types
bookingType.addEventListener("change", function () {
  const isShortlet = bookingType.value === "shortlet";

  shortletFields.hidden = !isShortlet;
  longtermFields.hidden = isShortlet;

  checkin.required = isShortlet;
  checkout.required = isShortlet;
  checkinTime.required = isShortlet;

  movein.required = !isShortlet;

  bookingMessage.textContent = "";
  calculatePrice();
});

// Prevent checkout before check-in
checkin.addEventListener("change", function () {
  checkout.min = checkin.value || todayString;

  if (checkout.value && checkout.value <= checkin.value) {
    checkout.value = "";
  }

  calculatePrice();
});

checkout.addEventListener("change", calculatePrice);
duration.addEventListener("change", calculatePrice);
movein.addEventListener("change", calculatePrice);

// Calculate estimated booking cost
function calculatePrice() {
  let total = 0;

  if (bookingType.value === "shortlet") {
    if (checkin.value && checkout.value && checkout.value > checkin.value) {
      const start = new Date(checkin.value + "T00:00:00");
      const end = new Date(checkout.value + "T00:00:00");

      const nights = Math.round((end - start) / (1000 * 60 * 60 * 24));

      total = nights * nightlyRate;
    }
  } else {
    total = Number(duration.value) * monthlyRent;
  }

  bookingPrice.textContent =
    "Estimated total: $" + total.toLocaleString("en-US");
}

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const isShortlet = bookingType.value === "shortlet";

  if (isShortlet) {
    if (!checkin.value || !checkout.value || !checkinTime.value) {
      bookingMessage.textContent = "Please complete your booking details.";
      return;
    }

    if (checkout.value <= checkin.value) {
      bookingMessage.textContent = "Check-out must be after check-in.";
      return;
    }
  } else {
    if (!movein.value || movein.value < todayString) {
      bookingMessage.textContent = "Please select a valid move-in date.";
      return;
    }
  }

  if (!bookingForm.reportValidity()) return;

  calculatePrice();

  bookingMessage.textContent =
    "Your booking request is ready. Availability must be confirmed before payment.";
});
