import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="container hero-content">
        <div>
          <span className="hero-tag">
            ✨ Discover Amazing Experiences
          </span>

          <h1>
            Find Events That
            <span> Inspire You</span>
          </h1>

          <p>
            Discover conferences, workshops, concerts and
            unforgettable experiences happening around you.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/events")}
            >
              Explore Events
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/create-event")}
            >
              Create an Event
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;