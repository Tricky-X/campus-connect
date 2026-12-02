const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "/api").replace(
  /\/$/,
  "",
);
const USER_ID =
  import.meta.env.VITE_USER_ID || "22222222-2222-2222-2222-222222222222";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-User-ID": USER_ID,
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (typeof body.detail === "string") {
        message = body.detail;
      }
    } catch {
      // Keep the HTTP status message when the server does not return JSON.
    }

    if (message === "DUPLICATE_REGISTRATION") {
      message = "You are already registered for this event.";
    } else if (message === "EVENT_FULL") {
      message = "This event has just filled up. Please explore other events.";
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export const api = {
  listEvents(search = "") {
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    return request(`/events${query}`);
  },
  getEvent(eventId) {
    return request(`/events/${encodeURIComponent(eventId)}`);
  },
  getMyRegistrations() {
    return request("/me/registrations");
  },
  register(eventId) {
    return request("/registrations", {
      method: "POST",
      body: JSON.stringify({ event_id: eventId }),
    });
  },
};

export const studentEmail =
  import.meta.env.VITE_USER_EMAIL || "student1@campus.edu";
