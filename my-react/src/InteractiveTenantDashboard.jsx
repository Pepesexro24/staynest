import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BookingCalendar from "./BookingCalendar";
import InteractiveStays from "./InteractiveStays";
import DashboardLayout from "./components/DashboardLayout";
import useDashboardAccount from "./lib/useDashboardAccount";
import { supabase } from "./lib/supabaseClient";
import "./tenant-dashboard.css";

function dashboardQueryError(label, error) {
  const detail = error.message || "Unknown database error.";
  if (/schema cache|could not find the table|does not exist/i.test(detail)) {
    return `${label} could not be loaded. Apply the dashboard database migration to this Supabase project. ${detail}`;
  }
  return `${label}: ${detail}`;
}

export default function InteractiveTenantDashboard() {
  const {
    user,
    loading: checkingAccount,
    error: accountError,
  } = useDashboardAccount("client");
  const [bookings, setBookings] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingsError, setBookingsError] = useState("");
  const [propertiesError, setPropertiesError] = useState("");
  const [message, setMessage] = useState("");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (!user || !supabase) return undefined;
    let active = true;

    async function loadDashboard() {
      try {
        const [bookingResult, propertyResult] = await Promise.all([
          supabase
            .from("bookings")
            .select(
              "id, property_id, start_date, end_date, guest_count, status, created_at",
            )
            .eq("client_id", user.id)
            .order("created_at", { ascending: false }),
          supabase
            .from("properties")
            .select(
              "id, title, city, state, image_url, price, duration, bedrooms, bathrooms, max_guests, description, created_at",
            )
            .eq("is_active", true)
            .order("created_at", { ascending: false })
            .limit(50),
        ]);

        if (!active) return;

        if (bookingResult.error) {
          setBookingsError(
            dashboardQueryError("Your booking requests", bookingResult.error),
          );
        } else {
          setBookings(bookingResult.data || []);
          setBookingsError("");
        }

        if (propertyResult.error) {
          setPropertiesError(
            dashboardQueryError("Available stays", propertyResult.error),
          );
        } else {
          setProperties(propertyResult.data || []);
          setPropertiesError("");
        }
      } catch (error) {
        if (active) {
          setMessage(
            error instanceof Error
              ? error.message
              : "Could not load tenant dashboard data.",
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

  async function requestBooking({ checkIn, checkOut, guests }) {
    if (!selectedProperty || !user || !supabase) {
      throw new Error(
        "Booking requests are unavailable. Sign in and check your Supabase configuration.",
      );
    }
    setSubmitting(true);
    try {
      const { data, error } = await supabase
        .from("bookings")
        .insert({
          client_id: user.id,
          property_id: selectedProperty.id,
          start_date: checkIn,
          end_date: checkOut,
          guest_count: guests,
          status: "pending",
        })
        .select(
          "id, property_id, start_date, end_date, guest_count, status, created_at",
        )
        .single();

      if (error) {
        throw new Error(dashboardQueryError("Booking request", error));
      }

      setBookings((current) => [data, ...current]);
      setSelectedProperty(null);
      setNotice({
        type: "success",
        message: "Your booking request was sent to the property owner.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  function chooseBookingProperty(property) {
    setSelectedProperty(property);
    setNotice(null);
    document.getElementById("booking-calendar")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const propertyById = useMemo(
    () => new Map(properties.map((property) => [property.id, property])),
    [properties],
  );
  const pendingCount = bookings.filter(
    (booking) => booking.status === "pending",
  ).length;
  const confirmedCount = bookings.filter(
    (booking) => booking.status === "confirmed",
  ).length;
  const completedCount = bookings.filter(
    (booking) => booking.status === "completed",
  ).length;

  if (checkingAccount) {
    return (
      <main className="tenant-loading">
        <div className="loading-spinner" />
        <p>Preparing your StayNest dashboard...</p>
      </main>
    );
  }

  if (accountError) {
    return (
      <main className="tenant-loading">
        <p className="dashboard-error" role="alert">
          {accountError}
        </p>
      </main>
    );
  }

  if (!user) return null;

  const email = user.email || "StayNest tenant";
  const displayName = user.fullName || email.split("@")[0];
  const initials = displayName
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
  const joinedDate = user.created_at
    ? new Date(user.created_at).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "Not available";

  const stats = [
    {
      label: "Total requests",
      value: bookingsError ? "—" : loading ? "…" : bookings.length,
      icon: "📋",
      description: "All your booking requests",
    },
    {
      label: "Pending requests",
      value: bookingsError ? "—" : loading ? "…" : pendingCount,
      icon: "⏳",
      description: "Awaiting an owner response",
    },
    {
      label: "Confirmed stays",
      value: bookingsError ? "—" : loading ? "…" : confirmedCount,
      icon: "🏡",
      description: "Ready for your stay",
    },
    {
      label: "Completed stays",
      value: bookingsError ? "—" : loading ? "…" : completedCount,
      icon: "✓",
      description: "Past completed bookings",
    },
  ];

  return (
    <DashboardLayout accountType="client" user={user}>
      <div className="tenant-dashboard">
        <section className="tenant-welcome">
          <div className="welcome-copy">
            <span className="tenant-eyebrow">YOUR STAYNEST SPACE</span>
            <h1>Welcome home, {displayName}!</h1>
            <p>
              Manage your travel plans, keep track of your requests, and find
              your next place to call home.
            </p>
            <div className="welcome-actions">
              <Link to="/explore" className="tenant-button tenant-button-primary">
                Explore stays <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#booking-requests"
                className="tenant-button tenant-button-light"
              >
                View my bookings
              </a>
            </div>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <span className="art-sun" />
            <span className="art-house">⌂</span>
            <span className="art-caption">Your next chapter starts here.</span>
          </div>
        </section>

        {(message || bookingsError || propertiesError) && (
          <div className="tenant-alert" role="alert">
            <span>
              {[message, bookingsError, propertiesError]
                .filter(Boolean)
                .join(" ")}
            </span>
          </div>
        )}
        {notice && (
          <div
            className={`tenant-alert ${notice.type === "success" ? "tenant-notice-success" : ""}`}
            role={notice.type === "error" ? "alert" : "status"}
          >
            <span>{notice.message}</span>
            <button type="button" onClick={() => setNotice(null)}>
              Dismiss
            </button>
          </div>
        )}

        <section className="tenant-section" aria-labelledby="stats-heading">
          <div className="tenant-section-heading">
            <div>
              <span className="tenant-eyebrow">AT A GLANCE</span>
              <h2 id="stats-heading">Your booking overview</h2>
            </div>
            <span className="demo-label">
              {loading ? "Loading" : "Live booking data"}
            </span>
          </div>
          <div className="tenant-stats-grid">
            {stats.map((stat) => (
              <article className="tenant-stat-card" key={stat.label}>
                <div className="stat-card-top">
                  <span className="stat-icon" aria-hidden="true">
                    {stat.icon}
                  </span>
                  <span className="stat-neutral">●</span>
                </div>
                <p>{stat.label}</p>
                <strong>{stat.value}</strong>
                <span className="stat-description">{stat.description}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="tenant-main-grid">
          <div
            className="tenant-panel tenant-activity-panel"
            id="booking-requests"
          >
            <div className="tenant-section-heading">
              <div>
                <span className="tenant-eyebrow">STAY UPDATED</span>
                <h2>Your booking activity</h2>
              </div>
              <span className="activity-count">
                {bookingsError ? "Unavailable" : `${bookings.length} requests`}
              </span>
            </div>
            {loading ? (
              <p>Loading your booking requests...</p>
            ) : bookingsError ? (
              <p className="dashboard-error">
                Your booking activity could not be loaded.
              </p>
            ) : bookings.length === 0 ? (
              <p>You have no booking requests yet. Find a stay to get started.</p>
            ) : (
              <div className="tenant-activity-list">
                {bookings.slice(0, 6).map((booking) => {
                  const property = propertyById.get(booking.property_id);
                  return (
                    <article className="tenant-activity-item" key={booking.id}>
                      <div className="activity-icon" aria-hidden="true">
                        {booking.status === "confirmed" ? "🏡" : "📅"}
                      </div>
                      <div className="activity-content">
                        <div className="activity-title-row">
                          <h3>{property?.title || "Stay booking request"}</h3>
                          <span
                            className={`dashboard-status status-${booking.status}`}
                          >
                            {booking.status}
                          </span>
                        </div>
                        <p>
                          {property
                            ? `${property.city || ""}${property.state ? `, ${property.state}` : ""}`
                            : "Property details unavailable"}
                        </p>
                        <span className="activity-time">
                          {booking.start_date} – {booking.end_date}
                          {booking.guest_count
                            ? ` · ${booking.guest_count} ${booking.guest_count === 1 ? "guest" : "guests"}`
                            : ""}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
            <Link to="/explore" className="tenant-text-link">
              Find your next stay <span aria-hidden="true">→</span>
            </Link>
          </div>

          <aside className="tenant-panel tenant-profile-panel" id="profile">
            <div className="tenant-section-heading">
              <div>
                <span className="tenant-eyebrow">YOUR ACCOUNT</span>
                <h2>My profile</h2>
              </div>
              <span className="profile-status">Signed in</span>
            </div>
            <div className="profile-summary">
              <div className="profile-avatar">{initials || "S"}</div>
              <div className="profile-name">
                <h3>{displayName}</h3>
                <p>StayNest tenant</p>
              </div>
            </div>
            <div className="profile-detail">
              <span>Email address</span>
              <strong>{email}</strong>
            </div>
            <div className="profile-detail">
              <span>Member since</span>
              <strong>{joinedDate}</strong>
            </div>
            <div className="profile-detail">
              <span>Account status</span>
              <strong className="verified-status">● Authenticated</strong>
            </div>
          </aside>
        </section>

        <section className="tenant-section" id="available-stays">
          {loading ? (
            <p className="dashboard-empty">Loading available stays...</p>
          ) : propertiesError ? (
            <p className="dashboard-empty dashboard-error" role="alert">
              Available stays could not be loaded. Check the Supabase database
              migration and permissions.
            </p>
          ) : properties.length === 0 ? (
            <p className="dashboard-empty">
              There are no active properties to show right now.
            </p>
          ) : (
            <InteractiveStays
              properties={properties}
              onRequestBooking={chooseBookingProperty}
            />
          )}
        </section>

        <section className="tenant-section" id="booking-calendar">
          <div className="tenant-section-heading">
            <div>
              <span className="tenant-eyebrow">PLAN YOUR STAY</span>
              <h2>Booking calendar</h2>
              <p>Choose a property, dates, and guest count to request a stay.</p>
            </div>
          </div>
          {loading ? (
            <p className="dashboard-empty">Loading bookable stays...</p>
          ) : propertiesError ? (
            <p className="dashboard-empty dashboard-error" role="alert">
              The booking calendar needs available properties. Check the
              Supabase migration and permissions.
            </p>
          ) : properties.length === 0 ? (
            <p className="dashboard-empty">
              There are no active properties to book yet.
            </p>
          ) : (
            <>
              <label className="tenant-booking-property" htmlFor="booking-property">
                Select a property
                <select
                  id="booking-property"
                  value={selectedProperty?.id || ""}
                  onChange={(event) => {
                    const property = properties.find(
                      (item) => item.id === event.target.value,
                    );
                    setSelectedProperty(property || null);
                    setNotice(null);
                  }}
                >
                  <option value="">Choose an available stay</option>
                  {properties.map((property) => (
                    <option key={property.id} value={property.id}>
                      {property.title} — {property.city}
                      {property.state ? `, ${property.state}` : ""}
                    </option>
                  ))}
                </select>
              </label>
              {selectedProperty ? (
                <BookingCalendar
                  key={selectedProperty.id}
                  property={selectedProperty}
                  onBookingSubmit={requestBooking}
                  submitting={submitting}
                />
              ) : (
                <p className="dashboard-empty">
                  Select a property above or choose “Request booking” on a
                  listing to open its calendar.
                </p>
              )}
            </>
          )}
        </section>

        <section className="tenant-section tenant-quick-actions">
          <div className="tenant-section-heading">
            <div>
              <span className="tenant-eyebrow">MAKE YOURSELF AT HOME</span>
              <h2>Quick actions</h2>
              <p>Everything you need, just a click away.</p>
            </div>
          </div>
          <div className="quick-action-grid">
            <Link to="/explore" className="quick-action-card">
              <span className="quick-action-icon">⌕</span>
              <span>
                <strong>Browse stays</strong>
                <small>Discover your next destination</small>
              </span>
              <span className="quick-arrow">→</span>
            </Link>
            <a href="#booking-requests" className="quick-action-card">
              <span className="quick-action-icon">▤</span>
              <span>
                <strong>My bookings</strong>
                <small>Review your booking activity</small>
              </span>
              <span className="quick-arrow">→</span>
            </a>
            <a href="#profile" className="quick-action-card">
              <span className="quick-action-icon">♙</span>
              <span>
                <strong>Account details</strong>
                <small>View your account information</small>
              </span>
              <span className="quick-arrow">→</span>
            </a>
            <a href="mailto:support@staynest.com" className="quick-action-card">
              <span className="quick-action-icon">?</span>
              <span>
                <strong>Get help</strong>
                <small>Contact the StayNest team</small>
              </span>
              <span className="quick-arrow">→</span>
            </a>
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
}
