import { Outlet, useLocation } from "react-router-dom";

export default function RouteFade() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="route-fade">
      <Outlet />
    </div>
  );
}
