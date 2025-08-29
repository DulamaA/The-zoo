import { useEffect, useRef, useState } from "react";

// Local storage key for cookie consent
const LS_KEY = "cookie-consent";
const OLD_PREFIX = "cookie-consent:";

// Cookie consent bar component
export default function CookieBar() {
  const [show, setShow] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // On mount, check local storage for consent status
  useEffect(() => {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(OLD_PREFIX)) keysToRemove.push(k);
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));

    setShow(!localStorage.getItem(LS_KEY));
  }, []);

  // Focus dialog when shown
  useEffect(() => {
    if (show) {
      dialogRef.current?.focus();
    }
  }, [show]);

  // Accept or decline cookies
  function accept() {
    localStorage.setItem(LS_KEY, "accepted");
    setShow(false);
  }
  function decline() {
    localStorage.setItem(LS_KEY, "declined");
    setShow(false);
  }

  // Handle Escape key to decline
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      decline();
    }
  }

  if (!show) return null;

  // Render cookie consent bar
  return (
    <div
      className="cookiebar"
      role="dialog"
      aria-modal="true"
      aria-describedby="cookiebar-desc"
      aria-label="Cookie consent"
      onKeyDown={onKeyDown}
    >
      <div className="cookiebar__inner" tabIndex={-1} ref={dialogRef}>
        <p id="cookiebar-desc" className="cookiebar__text">
          Vi använder kakor för grundläggande funktioner. Välj om du accepterar.
          <a
            className="cookiebar__link"
            href="/privacy"
            onClick={(e) => e.preventDefault()}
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
