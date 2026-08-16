function About() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-heading">
          <span>ABOUT EVENTHUB</span>
          <h1>Connecting People Through Events</h1>
        </div>

        <div className="about-content">
          <p>
            EventHub is an event discovery and management
            platform designed to help people discover
            meaningful experiences.
          </p>

          <p>
            From professional conferences and educational
            workshops to live concerts, EventHub provides a
            simple way to explore and register for events.
          </p>

          <div className="stats">
            <div>
              <strong>500+</strong>
              <span>Events</span>
            </div>

            <div>
              <strong>50K+</strong>
              <span>Attendees</span>
            </div>

            <div>
              <strong>100+</strong>
              <span>Organizers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;