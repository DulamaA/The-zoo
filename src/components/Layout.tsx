import { Link, NavLink } from "react-router-dom";
import Footer from "./Footer";
import CookieBar from "./CookieBar";
import RouteFade from "./RouteFade";
import { asset } from "../utils/asset";

// Main layout component with header, footer, and cookie bar
export default function Layout() {
  return (
    <>
      <div className="page">
        <header className="app-header">
          <nav className="navbar">
            <Link
              to="/"
              className="brand"
              style={{ display: "flex", alignItems: "center", gap: ".5rem" }}
            >
              <img
                src={asset("/images/logo.svg")}
                width={24}
                height={24}
                alt="The Zoo logo"
              />
              The Zoo
            </Link>

            <div className="navlinks">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `navlink ${isActive ? "active" : ""}`
                }
              >
                Start
              </NavLink>
              <NavLink
                to="/animals"
                className={({ isActive }) =>
                  `navlink ${isActive ? "active" : ""}`
                }
              >
                Djur
              </NavLink>
            </div>
          </nav>
        </header>
        <main className="main container">
          <RouteFade />
        </main>
        <Footer />
        <CookieBar />
      </div>
    </>
  );
}
