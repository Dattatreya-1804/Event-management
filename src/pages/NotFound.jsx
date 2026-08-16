import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="not-found">
      <div>
        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          Sorry, the page you're looking for doesn't exist.
        </p>

        <button
          className="primary-btn"
          onClick={() => navigate("/")}
        >
          Go Home
        </button>
      </div>
    </section>
  );
}

export default NotFound;