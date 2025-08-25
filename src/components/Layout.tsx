import { NavLink, Outlet, Link } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header className="app-header">
        <nav className="navbar">
          <Link className="brand" to="/">
            The Zoo
          </Link>
          <div>
            <NavLink to="/" end className="navlink">
              Start
            </NavLink>
            <NavLink to="/animals" className="navlink">
              Djur
            </NavLink>
          </div>
        </nav>
      </header>
      <main className="main container">
        <Outlet />
      </main>
    </>
  );
}
