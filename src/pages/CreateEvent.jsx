
import { useId, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { EventContext } from "../context/EventContext";

function CreateEvent() {
  const titleId = useId();
  const emailId = useId();
  const dateId = useId();
  const locationId = useId();
  const categoryId = useId();
const { createEvent } = useContext(EventContext);
const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    email: "",
    date: "",
    location: "",
    category: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Event title is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.date) {
      newErrors.date = "Date is required";
    }

    if (!form.location.trim()) {
      newErrors.location = "Location is required";
    }

    if (!form.category) {
      newErrors.category = "Select a category";
    }

    return newErrors;
  };
const handleSubmit = (e) => {
  e.preventDefault();

  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    setSuccess(false);
    return;
  }

  const newEvent = {
    id: `created-${Date.now()}`,

    title: form.title,

    description:
      `Join us for ${form.title}. This event is organized by ${form.email}.`,

    date: form.date,

    location: form.location,

    category: form.category,

    email: form.email,

    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329",
  };

  // Add event to global state
  createEvent(newEvent);

  setErrors({});
  setSuccess(true);

  setForm({
    title: "",
    email: "",
    date: "",
    location: "",
    category: "",
  });
};

  return (
    <section className="page-section">
      <div className="container form-container">
        <div className="page-heading">
          <span>CREATE EVENT</span>
          <h1>Create Your Event</h1>
          <p>
            Fill in the details below to submit your event.
          </p>
        </div>

        {success && (
          <div className="success-message">
            🎉 Event submitted successfully!
          </div>
        )}

        <form
          className="event-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label htmlFor={titleId}>
              Event Title
            </label>

            <input
              id={titleId}
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter event title"
            />

            {errors.title && (
              <small>{errors.title}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={emailId}>
              Organizer Email
            </label>

            <input
              id={emailId}
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
            />

            {errors.email && (
              <small>{errors.email}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={dateId}>
              Event Date
            </label>

            <input
              id={dateId}
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />

            {errors.date && (
              <small>{errors.date}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={locationId}>
              Location
            </label>

            <input
              id={locationId}
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Enter event location"
            />

            {errors.location && (
              <small>{errors.location}</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={categoryId}>
              Category
            </label>

            <select
              id={categoryId}
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">
                Select category
              </option>
              <option value="Conference">
                Conference
              </option>
              <option value="Workshop">
                Workshop
              </option>
              <option value="Concert">
                Concert
              </option>
            </select>

            {errors.category && (
              <small>{errors.category}</small>
            )}
          </div>

          <button
            type="submit"
            className="primary-btn"
          >
            Create Event
          </button>
        </form>
      </div>
    </section>
  );
}

export default CreateEvent;