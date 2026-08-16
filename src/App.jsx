import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Categories from "./pages/Categories";
import Conferences from "./pages/Conferences";
import Workshops from "./pages/Workshops";
import Concerts from "./pages/Concerts";
import CreateEvent from "./pages/CreateEvent";
import MyEvents from "./pages/MyEvents";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/events" element={<Events />} />

          {/* Dynamic Routing */}
          <Route path="/events/:eventId" element={<EventDetails />} />

          {/* Nested Routing */}
          <Route path="/categories" element={<Categories />}>
            <Route path="conferences" element={<Conferences />} />
            <Route path="workshops" element={<Workshops />} />
            <Route path="concerts" element={<Concerts />} />
          </Route>

          <Route path="/create-event" element={<CreateEvent />} />

          <Route path="/my-events" element={<MyEvents />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;