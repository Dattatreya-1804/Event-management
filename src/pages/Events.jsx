import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useSearchParams } from "react-router-dom";

import EventCard from "../components/EventCard";
import Loader from "../components/Loader";
import useFetch from "../hooks/useFetch";

function Events() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  // Get values from URL
  const urlSearch = searchParams.get("search") || "";
  const urlCategory =
    searchParams.get("category") || "All";

  // Local input state
  const [searchInput, setSearchInput] =
    useState(urlSearch);

  const [category, setCategory] =
    useState(urlCategory);

  // Fetch events ONLY ONCE
  const {
    data,
    loading,
    error,
  } = useFetch(
    "https://api.stungevents.com/events?limit=30"
  );

  // Keep input synchronized with URL
  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    setCategory(urlCategory);
  }, [urlCategory]);

  // Update URL after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams();

      if (searchInput.trim()) {
        params.set(
          "search",
          searchInput.trim()
        );
      }

      if (category !== "All") {
        params.set("category", category);
      }

      setSearchParams(params);
    }, 400);

    return () => clearTimeout(timer);
  }, [
    searchInput,
    category,
    setSearchParams,
  ]);

  // Convert API events to our application format
  const events = useMemo(() => {
    if (!Array.isArray(data)) {
      return [];
    }

    return data.map((event) => ({
      id:
        event.slug ||
        event.id,

      title:
        event.title ||
        "Untitled Event",

      category:
        event.category ||
        "Other",

      description:
        event.description ||
        "Join us for this exciting event.",

      date: event.start_utc
        ? new Date(
            event.start_utc
          ).toLocaleDateString(
            "en-IN",
            {
              day: "numeric",
              month: "long",
              year: "numeric",
            }
          )
        : "Date to be announced",

      location:
        event.venue_name &&
        event.city
          ? `${event.venue_name}, ${event.city}`
          : event.city ||
            "Location to be announced",

      image:
        event.slug
          ? `https://api.stungevents.com/og/${event.slug}`
          : "https://images.unsplash.com/photo-1505236858219-8359eb29e329",

      ticketUrl:
        event.ticket_url || "#",
    }));
  }, [data]);

  // Search + category filtering
  const filteredEvents = useMemo(() => {
    const searchText =
      searchInput
        .trim()
        .toLowerCase();

    return events.filter((event) => {
      // Search condition
      const matchesSearch =
        searchText === "" ||
        event.title
          .toLowerCase()
          .includes(searchText) ||
        event.description
          .toLowerCase()
          .includes(searchText) ||
        event.location
          .toLowerCase()
          .includes(searchText) ||
        event.category
          .toLowerCase()
          .includes(searchText);

      // Category condition
      const matchesCategory =
        category === "All" ||
        event.category
          .toLowerCase() ===
          category.toLowerCase();

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [
    events,
    searchInput,
    category,
  ]);

  // Loading
  if (loading) {
    return <Loader />;
  }

  // Error
  if (error) {
    return (
      <div className="container error-box">
        <h2>
          Unable to Load Events
        </h2>

        <p>{error}</p>

        <button
          className="primary-btn"
          onClick={() =>
            window.location.reload()
          }
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <section className="page-section">
      <div className="container">

        {/* PAGE HEADING */}

        <div className="page-heading">

          <span>
            EVENT DISCOVERY
          </span>

          <h1>
            Discover Events
          </h1>

          <p>
            Find concerts, festivals,
            sports and other exciting
            events.
          </p>

        </div>

        {/* SEARCH + CATEGORY */}

        <div className="filters">

          <input
            type="text"
            placeholder="Search events..."
            value={searchInput}
            onChange={(e) =>
              setSearchInput(
                e.target.value
              )
            }
          />

          <select
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
          >

            <option value="All">
              All Categories
            </option>

            <option value="concerts">
              Concerts
            </option>

            <option value="nightlife">
              Nightlife
            </option>

            <option value="sports">
              Sports
            </option>

            <option value="festivals">
              Festivals
            </option>

            <option value="film">
              Film
            </option>

            <option value="other">
              Other
            </option>

          </select>

        </div>

        {/* URL INFORMATION */}

        <div className="url-info">
          Search and filter values are
          reflected in the URL.
        </div>

        {/* RESULTS */}

        {filteredEvents.length === 0 ? (
          <div className="empty-state">

            <h2>
              No events found
            </h2>

            <p>
              Try another search or
              category.
            </p>

          </div>
        ) : (
          <div className="event-grid">

            {filteredEvents.map(
              (event) => (
                <EventCard
                  key={event.id}
                  event={event}
                />
              )
            )}

          </div>
        )}

      </div>
    </section>
  );
}

export default Events;