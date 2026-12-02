import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { api, studentEmail } from "./api.js";

const artwork = [
  { match: /ai build/i, icon: "neurology" },
  { match: /rover|robot/i, icon: "robot_2" },
  { match: /open source/i, icon: "code" },
  { match: /llm/i, icon: "psychology" },
  { match: /drone/i, icon: "flight" },
  { match: /git/i, icon: "account_tree" },
];

function Icon({ children, className = "" }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {children}
    </span>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="CampusConnect home">
          <span className="brand-mark">
            <Icon>hub</Icon>
          </span>
          <span>CampusConnect</span>
        </Link>
        <nav className="main-nav" aria-label="Primary">
          <NavLink to="/" end>
            Explore Events
          </NavLink>
          <NavLink to="/registrations">My Registrations</NavLink>
        </nav>
        <div className="user-pill">
          <span className="avatar">
            <Icon>person</Icon>
          </span>
          <span>{studentEmail}</span>
        </div>
      </div>
    </header>
  );
}

function PageShell({ children, className = "" }) {
  return <main className={`page-shell ${className}`}>{children}</main>;
}

function ErrorNotice({
  message,
  onRetry,
  title = "We couldn’t load this right now.",
}) {
  return (
    <div className="notice notice-error" role="alert">
      <Icon>error</Icon>
      <div>
        <strong>{title}</strong>
        <p>{message}</p>
        {onRetry && (
          <button className="text-button" type="button" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    </div>
  );
}

function Loading({ label = "Loading events…" }) {
  return (
    <div className="loading-state" role="status">
      <span className="spinner" />
      {label}
    </div>
  );
}

function getCategory(title = "") {
  if (/robot|rover|drone/i.test(title)) return "Robotics";
  if (/open source|git/i.test(title)) return "Open Source";
  if (/ai|llm|language model/i.test(title)) return "AI";
  return "Campus";
}

function getArtwork(title = "") {
  return artwork.find((item) => item.match.test(title));
}

function EventCard({ event }) {
  const image = getArtwork(event.title);
  const hasSeatsLeft = Number.isFinite(event.seats_left);

  return (
    <article className="event-card">
      <Link
        className="event-card-image"
        to={`/events/${encodeURIComponent(event.id)}`}
        aria-label={`View ${event.title}`}
      >
        <span className="art-placeholder">
          <Icon>{image?.icon || "event"}</Icon>
        </span>
        <span className="image-category">{getCategory(event.title)}</span>
      </Link>
      <div className="event-card-content">
        <div className="event-card-topline">
          <span className="eyebrow">{getCategory(event.title)} · Campus event</span>
          {event.status && (
            <span className={`status-dot ${event.status === "open" ? "is-open" : ""}`}>
              {event.status === "open" ? "Open" : event.status}
            </span>
          )}
        </div>
        <h2>
          <Link to={`/events/${encodeURIComponent(event.id)}`}>{event.title}</Link>
        </h2>
        <p className="event-card-description">
          Event details, schedule, and location are available on the event page.
        </p>
        <div className="event-card-footer">
          <span className="capacity-meta">
            <Icon>groups</Icon>
            {hasSeatsLeft
              ? `${event.seats_left} seats left`
              : Number.isFinite(event.capacity)
                ? `${event.capacity} total seats`
                : "See availability"}
          </span>
          <Link className="inline-link" to={`/events/${encodeURIComponent(event.id)}`}>
            View Details <Icon>arrow_forward</Icon>
          </Link>
        </div>
      </div>
    </article>
  );
}

function ExploreEvents() {
  const [events, setEvents] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEvents = () => {
    setLoading(true);
    setError("");
    api
      .listEvents(search)
      .then(setEvents)
      .catch((loadError) => setError(loadError.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let current = true;
    setLoading(true);
    setError("");
    api
      .listEvents(search)
      .then((result) => {
        if (current) setEvents(result);
      })
      .catch((loadError) => {
        if (current) setError(loadError.message);
      })
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
  }, [search]);

  const visibleEvents =
    category === "All"
      ? events
      : events.filter((event) => getCategory(event.title) === category);

  return (
    <PageShell>
      <section className="explore-intro">
        <span className="kicker">
          <span className="kicker-dot" /> CAMPUS LIFE, CONNECTED
        </span>
        <h1>Find your next campus experience.</h1>
        <p>
          Discover hands-on workshops, technical build nights, and student-led
          labs happening across campus this semester.
        </p>
      </section>

      <section className="event-browser" aria-label="Browse campus events">
        <div className="browse-toolbar">
          <form
            className="search-box"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              setSearch(searchText.trim());
            }}
          >
            <Icon>search</Icon>
            <input
              aria-label="Search events"
              placeholder="Search events, workshops, and more…"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
            {searchText && (
              <button
                className="clear-search"
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchText("");
                  setSearch("");
                }}
              >
                <Icon>close</Icon>
              </button>
            )}
          </form>
          <div className="filters" aria-label="Filter by category">
            {["All", "AI", "Robotics", "Open Source"].map((item) => (
              <button
                className={`filter-chip ${category === item ? "active" : ""}`}
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="section-heading">
          <div>
            <h2>Explore events</h2>
            <p>Find something worth showing up for.</p>
          </div>
          {!loading && !error && (
            <span className="result-count">
              {visibleEvents.length} {visibleEvents.length === 1 ? "event" : "events"}
            </span>
          )}
        </div>

        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorNotice message={error} onRetry={loadEvents} />
        ) : visibleEvents.length ? (
          <div className="event-grid">
            {visibleEvents.map((event) => (
              <EventCard event={event} key={event.id} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">
              <Icon>search_off</Icon>
            </span>
            <h3>No events found</h3>
            <p>Try another search or choose a different category.</p>
            <button
              className="button button-secondary"
              type="button"
              onClick={() => {
                setSearchText("");
                setSearch("");
                setCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </PageShell>
  );
}

function firstValue(object, keys) {
  for (const key of keys) {
    if (object?.[key] !== undefined && object[key] !== null && object[key] !== "") {
      return object[key];
    }
  }
  return null;
}

function formatDate(value) {
  if (!value) return null;
  const date =
    typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? new Date(
          Number(value.slice(0, 4)),
          Number(value.slice(5, 7)) - 1,
          Number(value.slice(8, 10)),
        )
      : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  }).format(date);
}

function EventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState("");

  const loadDetails = () => {
    setLoading(true);
    setError("");
    Promise.all([api.getEvent(eventId), api.getMyRegistrations()])
      .then(([eventDetails, registrations]) => {
        setEvent(eventDetails);
        setRegistered(
          registrations.some(
            (registration) =>
              registration.event_id === eventId ||
              registration.events?.id === eventId,
          ),
        );
      })
      .catch((loadError) => setError(loadError.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let current = true;
    setLoading(true);
    setError("");
    Promise.all([api.getEvent(eventId), api.getMyRegistrations()])
      .then(([eventDetails, registrations]) => {
        if (!current) return;
        setEvent(eventDetails);
        setRegistered(
          registrations.some(
            (registration) =>
              registration.event_id === eventId ||
              registration.events?.id === eventId,
          ),
        );
      })
      .catch((loadError) => {
        if (current) setError(loadError.message);
      })
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
  }, [eventId]);

  const handleRegister = async () => {
    setRegistering(true);
    setError("");
    try {
      await api.register(eventId);
      navigate("/registrations", {
        state: { registeredEvent: event },
      });
    } catch (registrationError) {
      setError(registrationError.message);
      if (registrationError.message.includes("already registered")) {
        setRegistered(true);
      }
      if (registrationError.message.includes("filled up")) {
        try {
          setEvent(await api.getEvent(eventId));
        } catch (refreshError) {
          setError(
            `${registrationError.message} Availability refresh failed: ${refreshError.message}`,
          );
        }
      }
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <PageShell className="detail-shell">
        <Loading label="Loading event…" />
      </PageShell>
    );
  }

  if (error && !event) {
    return (
      <PageShell className="detail-shell">
        <ErrorNotice message={error} onRetry={loadDetails} />
      </PageShell>
    );
  }

  if (!event) return null;

  const date = formatDate(
    firstValue(event, ["event_date", "date", "starts_at", "start_date"]),
  );
  const time = firstValue(event, ["start_time", "time"]);
  const location = firstValue(event, ["location", "venue", "place"]);
  const description =
    firstValue(event, ["description", "details", "summary"]) ||
    "More information about this event will be shared by the organizer.";
  const seatsLeft = Number.isFinite(event.seats_left) ? event.seats_left : null;
  const isFull = seatsLeft === 0;
  const isOpen = event.status === "open";
  const image = getArtwork(event.title);

  return (
    <PageShell className="detail-shell">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Explore Events</Link>
        <Icon>chevron_right</Icon>
        <span aria-current="page">{event.title}</span>
      </nav>
      <article className="detail-card">
        <div className="detail-hero">
          <div className="detail-art-placeholder">
            <Icon>{image?.icon || "event"}</Icon>
          </div>
        </div>
        <div className="detail-content">
          <span className="eyebrow">{getCategory(event.title)} · CAMPUS EVENT</span>
          <h1>{event.title}</h1>
          <div className="event-facts">
            {date && (
              <span className="fact-chip">
                <Icon>calendar_today</Icon>
                {date}
              </span>
            )}
            {time && (
              <span className="fact-chip">
                <Icon>schedule</Icon>
                {time}
              </span>
            )}
            {location && (
              <span className="fact-chip">
                <Icon>location_on</Icon>
                {location}
              </span>
            )}
            {seatsLeft !== null && (
              <span className={`fact-chip seats-chip ${isFull ? "full" : ""}`}>
                <Icon>groups</Icon>
                {isFull ? "No seats left" : `${seatsLeft} seats left`}
              </span>
            )}
          </div>
          <p className="detail-description">{description}</p>

          <div className="registration-panel">
            <div>
              <h2>Make it part of your semester.</h2>
              <p>
                {registered
                  ? "You’re already on the list for this event."
                  : isFull
                    ? "This event has reached its capacity."
                    : "Save your spot. You can find your events in My Registrations."}
              </p>
            </div>
            {registered ? (
              <Link className="button button-success" to="/registrations">
                <Icon>check</Icon> Registered
              </Link>
            ) : (
              <button
                className="button button-primary"
                type="button"
                disabled={!isOpen || isFull || registering}
                onClick={handleRegister}
              >
                {registering ? "Registering…" : isFull || !isOpen ? "Registration closed" : "Register Now"}
                {!registering && !isFull && isOpen && <Icon>arrow_forward</Icon>}
              </button>
            )}
          </div>
          {error && (
            <ErrorNotice
              message={error}
              title="Registration didn’t complete."
            />
          )}
        </div>
      </article>
    </PageShell>
  );
}

function RegistrationCard({ registration }) {
  const event = registration.events || {};
  const title = event.title || "Campus event";
  const date = formatDate(
    firstValue(event, ["event_date", "date", "starts_at", "start_date"]),
  );
  const location = firstValue(event, ["location", "venue", "place"]);
  const metadata = [date, location].filter(Boolean).join(" · ");

  return (
    <Link
      className="registration-card"
      to={`/events/${encodeURIComponent(event.id || registration.event_id)}`}
    >
      <span className="registration-icon">
        <Icon>event</Icon>
      </span>
      <span className="registration-card-copy">
        <strong>{title}</strong>
        <span>{metadata || "View event details"}</span>
      </span>
      <span className="registered-badge">
        <Icon>check</Icon> Registered
      </span>
      <Icon className="registration-arrow">arrow_forward</Icon>
    </Link>
  );
}

function MyRegistrations() {
  const location = useLocation();
  const confirmation = location.state?.registeredEvent;
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadRegistrations = () => {
    setLoading(true);
    setError("");
    api
      .getMyRegistrations()
      .then(setRegistrations)
      .catch((loadError) => setError(loadError.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let current = true;
    setLoading(true);
    setError("");
    api
      .getMyRegistrations()
      .then((result) => {
        if (current) setRegistrations(result);
      })
      .catch((loadError) => {
        if (current) setError(loadError.message);
      })
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
  }, []);

  return (
    <PageShell className="registrations-shell">
      {confirmation && (
        <section className="confirmation-card" aria-label="Registration confirmation">
          <span className="confirmation-icon">
            <Icon>check_circle</Icon>
          </span>
          <span className="confirmed-badge">
            <Icon>verified</Icon> Confirmed
          </span>
          <h1>You’re registered for {confirmation.title}!</h1>
          <p>
            Your place is confirmed. You can revisit event details any time from
            your registrations.
          </p>
          <a className="button button-primary" href="#my-registrations">
            Go to My Registrations
          </a>
        </section>
      )}

      <section className="registrations-list" id="my-registrations">
        <div className="section-heading registrations-heading">
          <div>
            <span className="kicker">
              <span className="kicker-dot" /> YOUR CAMPUS CALENDAR
            </span>
            <h1>My Registrations</h1>
            <p>All the events you’ve saved, in one place.</p>
          </div>
          {!loading && !error && (
            <span className="result-count">
              {registrations.length} {registrations.length === 1 ? "event" : "events"}
            </span>
          )}
        </div>
        {loading ? (
          <Loading label="Loading your registrations…" />
        ) : error ? (
          <ErrorNotice message={error} onRetry={loadRegistrations} />
        ) : registrations.length ? (
          <div className="registration-list">
            {registrations.map((registration) => (
              <RegistrationCard key={registration.id} registration={registration} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">
              <Icon>confirmation_number</Icon>
            </span>
            <h2>No registrations yet</h2>
            <p>Your next campus experience is waiting to be discovered.</p>
            <Link className="button button-primary" to="/">
              Explore Events <Icon>arrow_forward</Icon>
            </Link>
          </div>
        )}
      </section>
    </PageShell>
  );
}

function NotFound() {
  return (
    <PageShell className="not-found">
      <span className="empty-icon">
        <Icon>travel_explore</Icon>
      </span>
      <h1>This page wandered off campus.</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link className="button button-primary" to="/">
        Explore Events
      </Link>
    </PageShell>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<ExploreEvents />} />
        <Route path="/events/:eventId" element={<EventDetails />} />
        <Route path="/registrations" element={<MyRegistrations />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
