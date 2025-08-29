import { Outlet, useLocation } from "react-router-dom";

// Component to wrap routes with a fade effect
export default function RouteFade() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="route-fade">
      <Outlet />
    </div>
  );
}
