import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import useDashboardAccount from "../lib/useDashboardAccount";
import { supabase } from "../lib/supabaseClient";

const initialListing = {
  title: "",
  city: "",
  state: "",
  property_type: "Apartment",
  duration: "shortlet",
  price: "",
  bedrooms: "1",
  bathrooms: "1",
  max_guests: "1",
  image_url: "",
  description: "",
};

async function loadLandlordProperties(ownerId) {
  const { data, error } = await supabase
    .from("properties")
    .select("id, title, city, state, price, duration, is_active, created_at")
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

function OwnerDashboard() {
  const { user, loading: checkingAccount, error: accountError } =
    useDashboardAccount("owner");
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [listing, setListing] = useState(initialListing);
  const [savingListing, setSavingListing] = useState(false);

  useEffect(() => {
    if (!user) return undefined;
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError("");
      try {
        const propertyData = await loadLandlordProperties(user.id);

        if (!active) return;

        const propertyIds = propertyData.map((property) => property.id);
        let bookingData = [];
        if (propertyIds.length > 0) {
          const { data, error: bookingError } = await supabase
            .from("bookings")
            .select(
              "id, property_id, client_id, start_date, end_date, guest_count, status, created_at",
            )
            .in("property_id", propertyIds)
            .order("created_at", { ascending: false });

          if (!active) return;
          if (bookingError) {
            setError(bookingError.message);
            return;
          }
          bookingData = data || [];
        }

        setProperties(propertyData || []);
        setBookings(bookingData);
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

  async function createListing(event) {
    event.preventDefault();
    setSavingListing(true);
    setError("");
    setNotice("");

    try {
      const {
        data: { user: activeUser },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw new Error(authError.message);
      if (!activeUser?.id || activeUser.id !== user.id) {
        setError("Please sign in as a landlord before publishing a listing.");
        return;
      }

      const { data, error: insertError } = await supabase
        .from("properties")
        .insert({
          title: listing.title,
          description: listing.description,
          city: listing.city,
          state: listing.state,
          property_type: listing.property_type,
          duration: listing.duration,
          price: Number(listing.price),
          bedrooms: Number(listing.bedrooms),
          bathrooms: Number(listing.bathrooms),
          max_guests: Number(listing.max_guests),
          image_url: listing.image_url || null,
          owner_id: activeUser.id,
          is_active: true,
        })
        .select(
          "id, title, city, state, price, duration, is_active, created_at",
        )
        .single();

      if (insertError) {
        setError(insertError.message);
      } else {
        setProperties((current) => [data, ...current]);
        setListing(initialListing);
        setNotice("Your property is now listed.");
      }
    } catch (insertError) {
      setError(
        insertError instanceof Error
          ? insertError.message
          : "Could not publish property.",
      );
    } finally {
      setSavingListing(false);
    }
  }

  async function updateBookingStatus(bookingId, status) {
    setError("");
    setNotice("");
    try {
      const { error: updateError } = await supabase
        .from("bookings")
        .update({ status })
        .eq("id", bookingId);

      if (updateError) {
        setError(updateError.message);
        return;
      }
      setBookings((current) =>
        current.map((booking) =>
          booking.id === bookingId ? { ...booking, status } : booking,
        ),
      );
      setNotice(`Booking request ${status}.`);
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Could not update booking request.",
      );
    }
  }

  async function toggleListing(property) {
    setError("");
    setNotice("");
    try {
      const { error: updateError } = await supabase
        .from("properties")
        .update({ is_active: !property.is_active })
        .eq("id", property.id);

      if (updateError) {
        setError(updateError.message);
        return;
      }
      setProperties((current) =>
        current.map((item) =>
          item.id === property.id
            ? { ...item, is_active: !item.is_active }
            : item,
        ),
      );
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Could not update property.",
      );
    }
  }

  if (checkingAccount) {
    return <p className="dashboard-state">Checking your account…</p>;
  }
  if (accountError) {
    return <p className="dashboard-state dashboard-error">{accountError}</p>;
  }
  if (!user) return null;

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "pending",
  );
  const activeProperties = properties.filter(
    (property) => property.is_active,
  ).length;

  return (
    <DashboardLayout accountType="owner" user={user}>
      <section className="dashboard-welcome">
        <div>
          <p className="dashboard-eyebrow">OWNER DASHBOARD</p>
          <h1>Welcome, {user.fullName}</h1>
          <p>Manage your properties and respond to booking requests.</p>
        </div>
        <a className="dashboard-primary-link" href="#add-property">
          Add a property
        </a>
      </section>

      <section className="dashboard-stats" aria-label="Property summary">
        <article className="dashboard-stat">
          <span>Total properties</span>
          <strong>{properties.length}</strong>
        </article>
        <article className="dashboard-stat">
          <span>Active listings</span>
          <strong>{activeProperties}</strong>
        </article>
        <article className="dashboard-stat">
          <span>Pending requests</span>
          <strong>{pendingBookings.length}</strong>
        </article>
      </section>

      {error && (
        <p className="dashboard-message dashboard-error" role="alert">
          {error}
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
            <p className="dashboard-eyebrow">YOUR PORTFOLIO</p>
            <h2>Your properties</h2>
          </div>
        </div>
        {loading ? (
          <p className="dashboard-empty">Loading your properties…</p>
        ) : properties.length === 0 ? (
          <p className="dashboard-empty">
            You have not listed a property yet. Use the form below to publish
            your first listing.
          </p>
        ) : (
          <div className="dashboard-list">
            {properties.map((property) => (
              <article className="dashboard-list-card" key={property.id}>
                <div>
                  <h3>{property.title}</h3>
                  <p>
                    {property.city}
                    {property.state ? `, ${property.state}` : ""}
                  </p>
                  <p className="dashboard-price">
                    ${Number(property.price).toLocaleString()} /{" "}
                    {property.duration === "shortlet" ? "night" : "month"}
                  </p>
                </div>
                <div className="dashboard-card-actions">
                  <span
                    className={`dashboard-status ${property.is_active ? "status-confirmed" : "status-cancelled"}`}
                  >
                    {property.is_active ? "Active" : "Paused"}
                  </span>
                  <button
                    className="dashboard-text-button"
                    type="button"
                    onClick={() => toggleListing(property)}
                  >
                    {property.is_active ? "Pause listing" : "Activate listing"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">GUESTS</p>
            <h2>Booking requests</h2>
          </div>
        </div>
        {loading ? (
          <p className="dashboard-empty">Loading booking requests…</p>
        ) : bookings.length === 0 ? (
          <p className="dashboard-empty">
            No booking requests yet. Requests for your properties will appear
            here.
          </p>
        ) : (
          <div className="dashboard-list">
            {bookings.map((booking) => (
              <article className="dashboard-list-card" key={booking.id}>
                <div>
                  <h3>
                    {properties.find(
                      (property) => property.id === booking.property_id,
                    )?.title || "Booking request"}
                  </h3>
                  <p>
                    {booking.start_date} – {booking.end_date}
                  </p>
                  <p>
                    Requested by a client
                    {booking.guest_count
                      ? ` for ${booking.guest_count} ${booking.guest_count === 1 ? "guest" : "guests"}`
                      : ""}
                    .
                  </p>
                </div>
                <div className="dashboard-card-actions">
                  <span
                    className={`dashboard-status status-${booking.status}`}
                  >
                    {booking.status}
                  </span>
                  {booking.status === "pending" && (
                    <>
                      <button
                        className="dashboard-text-button"
                        type="button"
                        onClick={() =>
                          updateBookingStatus(booking.id, "confirmed")
                        }
                      >
                        Accept
                      </button>
                      <button
                        className="dashboard-text-button dashboard-danger-button"
                        type="button"
                        onClick={() =>
                          updateBookingStatus(booking.id, "declined")
                        }
                      >
                        Decline
                      </button>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-section" id="add-property">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">GROW YOUR BUSINESS</p>
            <h2>Add a property</h2>
          </div>
        </div>
        <form className="dashboard-form" onSubmit={createListing}>
          <label>
            Property title
            <input
              value={listing.title}
              onChange={(event) =>
                setListing({ ...listing, title: event.target.value })
              }
              required
            />
          </label>
          <label>
            City
            <input
              value={listing.city}
              onChange={(event) =>
                setListing({ ...listing, city: event.target.value })
              }
              required
            />
          </label>
          <label>
            State / region
            <input
              value={listing.state}
              onChange={(event) =>
                setListing({ ...listing, state: event.target.value })
              }
            />
          </label>
          <label>
            Property type
            <select
              value={listing.property_type}
              onChange={(event) =>
                setListing({ ...listing, property_type: event.target.value })
              }
            >
              <option>Apartment</option>
              <option>House</option>
              <option>Condo</option>
              <option>Villa</option>
              <option>Studio</option>
            </select>
          </label>
          <label>
            Rental type
            <select
              value={listing.duration}
              onChange={(event) =>
                setListing({ ...listing, duration: event.target.value })
              }
            >
              <option value="shortlet">Short stay</option>
              <option value="longterm">Monthly</option>
            </select>
          </label>
          <label>
            Price
            <input
              type="number"
              min="1"
              step="0.01"
              value={listing.price}
              onChange={(event) =>
                setListing({ ...listing, price: event.target.value })
              }
              required
            />
          </label>
          <label>
            Bedrooms
            <input
              type="number"
              min="0"
              value={listing.bedrooms}
              onChange={(event) =>
                setListing({ ...listing, bedrooms: event.target.value })
              }
              required
            />
          </label>
          <label>
            Bathrooms
            <input
              type="number"
              min="1"
              value={listing.bathrooms}
              onChange={(event) =>
                setListing({ ...listing, bathrooms: event.target.value })
              }
              required
            />
          </label>
          <label>
            Maximum guests
            <input
              type="number"
              min="1"
              value={listing.max_guests}
              onChange={(event) =>
                setListing({ ...listing, max_guests: event.target.value })
              }
              required
            />
          </label>
          <label className="dashboard-form-wide">
            Image URL
            <input
              type="url"
              value={listing.image_url}
              onChange={(event) =>
                setListing({ ...listing, image_url: event.target.value })
              }
            />
          </label>
          <label className="dashboard-form-wide">
            Description
            <textarea
              rows="4"
              value={listing.description}
              onChange={(event) =>
                setListing({ ...listing, description: event.target.value })
              }
            />
          </label>
          <button
            className="dashboard-primary-link dashboard-form-wide"
            type="submit"
            disabled={savingListing}
          >
            {savingListing ? "Publishing…" : "Publish property"}
          </button>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default OwnerDashboard;
