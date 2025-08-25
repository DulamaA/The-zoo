import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header className="app-header">
        <nav className="navbar">
          <a className="brand" href="/">
            The Zoo
          </a>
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
