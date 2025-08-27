import { useEffect, useState } from "react";

const LS_KEY = "cookie-consent";
const OLD_PREFIX = "cookie-consent:";

export default function CookieBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(OLD_PREFIX)) keysToRemove.push(k);
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));

    setShow(!localStorage.getItem(LS_KEY));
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
          <a className="cookiebar__link" href="#">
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
