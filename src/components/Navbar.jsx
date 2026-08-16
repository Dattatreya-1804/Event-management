import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { EventContext } from "../context/EventContext";

function Navbar() {
  const { registeredEvents } = useContext(EventContext);

  const navStyle = ({ isActive }) => ({
    color: isActive ? "#2563eb" : "#1f2937",
    fontWeight: isActive ? "700" : "500",
  });

  return (
    <header className="navbar">
      <div className="container nav-container">
        <NavLink to="/" className="logo">
          Event<span>Hub</span>
        </NavLink>

        <nav>
          <NavLink to="/" style={navStyle}>
            Home
          </NavLink>

          <NavLink to="/events" style={navStyle}>
            Events
          </NavLink>

          <NavLink to="/categories" style={navStyle}>
            Categories
          </NavLink>

          <NavLink to="/create-event" style={navStyle}>
            Create Event
          </NavLink>

          <NavLink to="/about" style={navStyle}>
            About
          </NavLink>

          <NavLink to="/contact" style={navStyle}>
            Contact
          </NavLink>

          <NavLink to="/my-events" style={navStyle}>
            My Events ({registeredEvents.length})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;