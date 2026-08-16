import { NavLink, Outlet } from "react-router-dom";

function Categories() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-heading">
          <span>EVENT CATEGORIES</span>
          <h1>Explore Categories</h1>
          <p>
            Find events based on your interests.
          </p>
        </div>

        <div className="category-nav">
          <NavLink to="/categories/conferences">
            Conferences
          </NavLink>

          <NavLink to="/categories/workshops">
            Workshops
          </NavLink>

          <NavLink to="/categories/concerts">
            Concerts
          </NavLink>
        </div>

        <div className="nested-content">
          <Outlet />
        </div>
      </div>
    </section>
  );
}

export default Categories;