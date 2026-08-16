import { useNavigate } from "react-router-dom";

function EventCard({ event }) {
  const navigate = useNavigate();

  return (
    <div className="event-card">
      <img
        src={event.image}
        alt={event.title}
        className="event-image"
      />

      <div className="event-content">
        <span className="category-badge">
          {event.category}
        </span>

        <h3>{event.title}</h3>

        <p>
          <strong>📅</strong> {event.date}
        </p>

        <p>
          <strong>📍</strong> {event.location}
        </p>

        <p className="event-description">
          {event.description}
        </p>

        <button
          className="primary-btn"
          onClick={() => navigate(`/events/${event.id}`)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default EventCard;