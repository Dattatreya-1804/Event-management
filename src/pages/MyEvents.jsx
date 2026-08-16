import { useContext } from "react";
import { EventContext } from "../context/EventContext";

function MyEvents() {
  const {
    myEvents,
    removeEvent,
  } = useContext(EventContext);

  return (
    <section className="page-section">
      <div className="container">

        <div className="page-heading">
          <span>YOUR EVENTS</span>

          <h1>My Events</h1>

          <p>
            Manage the events you created and the events
            you registered for.
          </p>
        </div>

        {myEvents.length === 0 ? (
          <div className="empty-state">

            <h2>No events yet</h2>

            <p>
              Create an event or register for an existing
              event to see it here.
            </p>

          </div>
        ) : (
          <div className="registered-list">

            {myEvents.map((event) => (
              <div
                className="registered-card"
                key={event.id}
              >

                <img
                  src={event.image}
                  alt={event.title}
                />

                <div>
                  <span className="category-badge">
                    {event.type === "created"
                      ? "Created Event"
                      : "Registered Event"}
                  </span>

                  <h3>{event.title}</h3>

                  <p>
                    📅 {event.date}
                  </p>

                  <p>
                    📍 {event.location}
                  </p>

                  <p>
                    📂 {event.category}
                  </p>
                </div>

                <button
                  className="danger-btn"
                  onClick={() =>
                    removeEvent(event.id)
                  }
                >
                  Remove
                </button>

              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default MyEvents;