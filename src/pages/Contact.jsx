import { useState } from "react";

function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim()) {
      alert("Please enter your message.");
      return;
    }

    alert("Thank you! Your message has been submitted.");
    setMessage("");
  };

  return (
    <section className="page-section">
      <div className="container form-container">
        <div className="page-heading">
          <span>CONTACT US</span>
          <h1>Get In Touch</h1>
          <p>
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <form
          className="event-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label>Your Message</label>

            <textarea
              rows="6"
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              placeholder="Write your message..."
            />
          </div>

          <button
            type="submit"
            className="primary-btn"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;