import { useNavigate, useParams } from "react-router-dom";
import { useContext } from "react";

import useFetch from "../hooks/useFetch";
import Loader from "../components/Loader";
import { EventContext } from "../context/EventContext";

function EventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const { registerEvent, registeredEvents } =
    useContext(EventContext);

  const { data, loading, error } = useFetch(
    `https://api.stungevents.com/events?city=London&limit=10/${eventId}`
  );

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="container error-box">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  const event = {
    id: data.id,
    title: data.title,
    category: "Conference",
    description: data.description,
    image: data.thumbnail,
    date: `August ${10 + (data.id % 20)}, 2026`,
    location: "Hyderabad",
    price: Math.round(data.price * 80),
  };

  const isRegistered = registeredEvents.some(
    (item) => item.id === event.id
  );

  const handleRegister = () => {
    registerEvent(event);
  };

  return (
    <section className="page-section">
      <div className="container">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <div className="details-card">
          <img
            src={event.image}
            alt={event.title}
          />

          <div className="details-content">
            <span className="category-badge">
              {event.category}
            </span>

            <h1>{event.title}</h1>

            <p className="large-description">
              {event.description}
            </p>

            <div className="event-meta">
              <p>📅 {event.date}</p>
              <p>📍 {event.location}</p>
              <p>🎟️ ₹{event.price}</p>
            </div>

            <button
              className="primary-btn"
              onClick={handleRegister}
              disabled={isRegistered}
            >
              {isRegistered
                ? "Already Registered"
                : "Register for Event"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EventDetails;