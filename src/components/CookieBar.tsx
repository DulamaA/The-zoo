import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const LS_KEY = "cookie-consent";

export default function CookieBar() {
  const location = useLocation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(!localStorage.getItem(LS_KEY));
  }, [location.key]);

  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === LS_KEY) setShow(!localStorage.getItem(LS_KEY));
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function accept() {
    localStorage.setItem(LS_KEY, "accepted");
    setShow(false);
  }
  function decline() {
    localStorage.setItem(LS_KEY, "declined");
    setShow(false);
  }

  if (!show) return null;

  return (
    <div
      className="cookiebar"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
    >
      <div className="cookiebar__inner">
        <p className="cookiebar__text">
          Vi använder kakor för grundläggande funktioner. Välj om du accepterar.
          <a
            className="cookiebar__link"
            href="#"
            aria-label="Läs mer om cookies"
          >
            {" "}
            Läs mer
          </a>
          .
        </p>
        <div className="cookiebar__actions">
          <button className="button btn-hungry" onClick={accept}>
            Acceptera
          </button>
          <button className="button btn-ok" onClick={decline}>
            Avvisa
          </button>
        </div>
      </div>
    </div>
  );
}
