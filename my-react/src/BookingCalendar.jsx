import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./booking-calendar.css";

const PRICE_PER_NIGHT = 120;
const MAX_GUESTS = 8;

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookingCalendar({
  property = null,
  onBookingSubmit,
  submitting = false,
}) {
  const navigate = useNavigate();
  const today = getLocalDateString();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const isEmbedded = Boolean(property);
  const isMonthly = property?.duration === "longterm";
  const rate = property ? Number(property.price ?? 0) : PRICE_PER_NIGHT;
  const rateUnit = isMonthly ? "month" : "night";
  const guestLimit = property
    ? Math.max(1, Number(property.max_guests) || 1)
    : MAX_GUESTS;

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const billingPeriods = Math.ceil(nights / 30);
  const total =
    nights > 0
      ? isMonthly
        ? billingPeriods * rate
        : nights * rate
      : 0;

  function handleCheckInChange(value) {
    setCheckIn(value);
    setMessage("");

    if (checkOut && value >= checkOut) {
      setCheckOut("");
    }
  }

  async function handleBooking(event) {
    event.preventDefault();
    setMessage("");

    if (!checkIn || !checkOut) {
      setMessage("Please select both check-in and check-out dates.");
      return;
    }
    if (nights <= 0) {
      setMessage("Check-out must be after check-in.");
      return;
    }

    const bookingDetails = {
      checkIn,
      checkOut,
      guests: Number(guests),
      nights,
      rate,
      rateUnit,
      estimatedTotal: total,
      currency: "USD",
    };

    if (onBookingSubmit) {
      try {
        await onBookingSubmit(bookingDetails);
      } catch (error) {
        setMessage(
          error instanceof Error
            ? error.message
            : "Could not send your booking request.",
        );
      }
      return;
    }

    sessionStorage.setItem(
      "stayNestBookingDraft",
      JSON.stringify(bookingDetails),
    );
    navigate("/booking/confirm", { state: bookingDetails });
  }

  const bookingForm = (
    <form className="booking-card" onSubmit={handleBooking}>
      <div className="booking-card-heading">
        <div>
          <span className="booking-muted">YOUR RESERVATION</span>
          <h2 id={isEmbedded ? "booking-calendar-title" : undefined}>
            {property?.title || "Book your stay"}
          </h2>
          {property && (
            <p className="booking-property-location">
              {property.city}
              {property.state ? `, ${property.state}` : ""}
            </p>
          )}
        </div>
        <div className="booking-price">
          <strong>${rate.toLocaleString("en-US")}</strong>
          <span>/ {rateUnit}</span>
        </div>
      </div>

      <div className="booking-fields">
        <div className="booking-field">
          <label htmlFor="check-in">Check-in</label>
          <input
            id="check-in"
            type="date"
            min={today}
            value={checkIn}
            required
            onChange={(event) => handleCheckInChange(event.target.value)}
          />
        </div>
        <div className="booking-field">
          <label htmlFor="check-out">Check-out</label>
          <input
            id="check-out"
            type="date"
            min={checkIn || today}
            value={checkOut}
            required
            onChange={(event) => {
              setCheckOut(event.target.value);
              setMessage("");
            }}
          />
        </div>
      </div>

      <div className="booking-field guest-field">
        <label htmlFor="guests">Number of guests</label>
        <select
          id="guests"
          value={guests}
          onChange={(event) => setGuests(event.target.value)}
        >
          {Array.from({ length: guestLimit }, (_, index) => index + 1).map(
            (number) => (
              <option key={number} value={number}>
                {number} {number === 1 ? "guest" : "guests"}
              </option>
            ),
          )}
        </select>
      </div>

      {message && (
        <p className="booking-error" role="alert">
          {message}
        </p>
      )}

      <div className="booking-summary">
        <h3>Price summary</h3>
        <div className="booking-summary-row">
          <span>{isMonthly ? "Monthly rate" : "Nightly rate"}</span>
          <span>${rate.toLocaleString("en-US")}</span>
        </div>
        <div className="booking-summary-row">
          <span>Length of stay</span>
          <span>
            {nights > 0
              ? `${nights} ${nights === 1 ? "night" : "nights"}${isMonthly ? ` (${billingPeriods} ${billingPeriods === 1 ? "month" : "months"} estimated)` : ""}`
              : "Select your dates"}
          </span>
        </div>
        <div className="booking-summary-row">
          <span>Guests</span>
          <span>
            {guests} {Number(guests) === 1 ? "guest" : "guests"}
          </span>
        </div>
        <div className="booking-summary-row booking-total">
          <strong>Estimated total</strong>
          <strong>${total.toLocaleString("en-US")}</strong>
        </div>
        <p className="booking-disclaimer">
          {property
            ? "This is an estimate based on the listed rate. The property owner will confirm your booking."
            : "Sample pricing for demonstration. Actual property rates, availability, taxes, and fees are not connected yet."}
        </p>
      </div>

      <button
        className="booking-submit"
        type="submit"
        disabled={submitting}
      >
        {submitting
          ? "Sending request..."
          : onBookingSubmit
            ? "Send booking request"
            : "Continue to booking"}
        <span aria-hidden="true">→</span>
      </button>
      <p className="booking-secure-note">
        {property
          ? "Your request is pending until the property owner responds."
          : "Your reservation is not confirmed at this stage."}
      </p>
    </form>
  );

  if (isEmbedded) {
    return <div className="booking-calendar-embedded">{bookingForm}</div>;
  }

  return (
    <main className="booking-page">
      <section className="booking-intro">
        <span className="booking-eyebrow">STAYNEST RESERVATIONS</span>
        <h1>Plan your perfect stay.</h1>
        <p>
          Choose your dates, select your guests, and see your estimated
          accommodation cost before continuing.
        </p>
      </section>

      <section className="booking-layout">
        <div className="booking-info">
          <div className="booking-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              width="32"
              height="32"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
          </div>
          <h2>Your stay, your schedule.</h2>
          <p>
            Choose a check-in date and a check-out date to calculate the length
            and estimated cost of your stay.
          </p>
          <div className="booking-benefit">
            <span>01</span>
            <div>
              <strong>Choose your dates</strong>
              <p>Set the start and end of your stay.</p>
            </div>
          </div>
          <div className="booking-benefit">
            <span>02</span>
            <div>
              <strong>Select your guests</strong>
              <p>Tell us how many people are travelling.</p>
            </div>
          </div>
          <div className="booking-benefit">
            <span>03</span>
            <div>
              <strong>Review your estimate</strong>
              <p>See the nightly rate and estimated total.</p>
            </div>
          </div>
        </div>
        {bookingForm}
      </section>
    </main>
  );
}
