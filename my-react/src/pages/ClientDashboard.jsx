import { useEffect, useState } from "react";
import InteractiveStays from "../InteractiveStays";
import DashboardLayout from "../components/DashboardLayout";
import useDashboardAccount from "../lib/useDashboardAccount";
import { supabase } from "../lib/supabaseClient";
function ClientDashboard() {
  const {
    user,
    loading: checkingAccount,
    error: accountError,
  } = useDashboardAccount("client");
  const [bookings, setBookings] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!user) return undefined;
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError("");
      try {
        const [bookingResult, propertyResult] = await Promise.all([
          supabaseBookings(user.id),
          supabaseProperties(),
        ]);

        if (!active) return;
        if (bookingResult.error || propertyResult.error) {
          setError(
            bookingResult.error?.message ||
              propertyResult.error?.message ||
              "Could not load dashboard data.",
          );
        } else {
          setBookings(bookingResult.data || []);
          setProperties(propertyResult.data || []);
        }
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load dashboard data.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      active = false;
    };
  }, [user]);

  async function requestBooking(event) {
    event.preventDefault();
    if (!selectedProperty || !startDate || !endDate || endDate <= startDate) {
      setNotice("Choose valid check-in and check-out dates.");
      return;
    }

    setSubmitting(true);
    setNotice("");
    try {
      const { data, error: bookingError } = await supabase
        .from("bookings")
        .insert({
          client_id: user.id,
          property_id: selectedProperty.id,
          start_date: startDate,
          end_date: endDate,
          status: "pending",
        })
        .select("id, property_id, start_date, end_date, status, created_at")
        .single();

      if (bookingError) {
        setNotice(bookingError.message);
      } else {
        setBookings((current) => [data, ...current]);
        setSelectedProperty(null);
        setStartDate("");
        setEndDate("");
        setNotice("Booking request sent to the property owner.");
      }
    } catch (bookingError) {
      setNotice(
        bookingError instanceof Error
          ? bookingError.message
          : "Could not send booking request.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (checkingAccount) {
    return <p className="dashboard-state">Checking your account…</p>;
  }
  if (accountError) {
    return <p className="dashboard-state dashboard-error">{accountError}</p>;
  }
  if (!user) return null;

  const propertyById = new Map(
    properties.map((property) => [property.id, property]),
  );
  const pendingCount = bookings.filter(
    (booking) => booking.status === "pending",
  ).length;

  return (
    <DashboardLayout accountType="client" user={user}>
      <section className="dashboard-welcome">
        <div>
          <p className="dashboard-eyebrow">CLIENT DASHBOARD</p>
          <h1>Welcome, {user.fullName}</h1>
          <p>Track your stays and find your next place to call home.</p>
        </div>
        <a className="dashboard-primary-link" href="#available-stays">
          Find a stay
        </a>
      </section>

      <section className="dashboard-stats" aria-label="Booking summary">
        <article className="dashboard-stat">
          <span>All booking requests</span>
          <strong>{bookings.length}</strong>
        </article>
        <article className="dashboard-stat">
          <span>Waiting for a response</span>
          <strong>{pendingCount}</strong>
        </article>
      </section>

      {error && (
        <p className="dashboard-message dashboard-error" role="alert">
          Could not load dashboard data: {error}
        </p>
      )}
      {notice && (
        <p className="dashboard-message" role="status">
          {notice}
        </p>
      )}

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">YOUR TRIPS</p>
            <h2>Booking requests</h2>
          </div>
        </div>
        {loading ? (
          <p className="dashboard-empty">Loading your booking requests…</p>
        ) : bookings.length === 0 ? (
          <p className="dashboard-empty">
            You have no bookings yet. Browse available stays below to send your
            first request.
          </p>
        ) : (
          <div className="dashboard-list">
            {bookings.map((booking) => {
              const property = propertyById.get(booking.property_id);
              return (
                <article className="dashboard-list-card" key={booking.id}>
                  <div>
                    <h3>{property?.title || "Stay request"}</h3>
                    <p>
                      {property
                        ? `${property.city || ""}${property.state ? `, ${property.state}` : ""}`
                        : "Property details are unavailable"}
                    </p>
                    <p>
                      {booking.start_date} – {booking.end_date}
                    </p>
                  </div>
                  <span className={`dashboard-status status-${booking.status}`}>
                    {booking.status}
                  </span>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="dashboard-section" id="available-stays">
        {loading ? (
          <p className="dashboard-empty">Loading available stays…</p>
        ) : properties.length === 0 ? (
          <p className="dashboard-empty">
            There are no active properties to show right now.
          </p>
        ) : (
          <InteractiveStays
            properties={properties}
            onRequestBooking={(property) => {
              setSelectedProperty(property);
              setNotice("");
            }}
          />
        )}
      </section>

      {selectedProperty && (
        <div className="dashboard-dialog-backdrop">
          <form
            className="dashboard-dialog"
            onSubmit={requestBooking}
            aria-labelledby="booking-dialog-title"
          >
            <button
              className="dashboard-dialog-close"
              type="button"
              aria-label="Close booking form"
              onClick={() => setSelectedProperty(null)}
            >
              ×
            </button>
            <p className="dashboard-eyebrow">BOOK A STAY</p>
            <h2 id="booking-dialog-title">{selectedProperty.title}</h2>
            <label>
              Check-in
              <input
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                required
              />
            </label>
            <label>
              Check-out
              <input
                type="date"
                min={startDate || new Date().toISOString().slice(0, 10)}
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
                required
              />
            </label>
            {notice && (
              <p className="dashboard-error" role="alert">
                {notice}
              </p>
            )}
            <button
              className="dashboard-primary-link"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Sending request…" : "Send booking request"}
            </button>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
}

function supabaseBookings(clientId) {
  return supabase
    .from("bookings")
    .select("id, property_id, start_date, end_date, status, created_at")
    .eq("client_id", clientId)
    .order("created_at", { ascending: false });
}

function supabaseProperties() {
  return supabase
    .from("properties")
    .select("id, title, city, state, image_url, price, duration")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(6);
}

export default ClientDashboard;
