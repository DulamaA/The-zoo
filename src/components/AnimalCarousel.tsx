import { useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import ZooImage from "./ZooImage";
import { useAnimalsContext } from "../contexts/useAnimalsContext";
import { listStatus, formatRelative } from "../utils/time";
import styles from "../styles/modules/carousel.module.scss";

export default function AnimalCarousel() {
  const { animals, loading, error, refetch } = useAnimalsContext();

  // Current slide position
  const [index, setIndex] = useState(0);

  // Slides to show
  const slides = useMemo(() => animals ?? [], [animals]);
  const len = slides.length;

  //Change slide with wrap-around
  const go = useCallback(
    (i: number) => {
      if (len === 0) return;
      const next = ((i % len) + len) % len;
      setIndex(next);
    },
    [len]
  );

  // Handlers for prev/next buttons
  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  // Render states
  if (loading) return <p>Laddar…</p>;
  if (error)
    return (
      <div role="alert">
        <p>Fel: {error}</p>
        <button onClick={refetch}>Försök igen</button>
      </div>
    );
  if (!len)
    return (
      <div>
        <p>Inga djur hittades.</p>
        <button onClick={refetch}>Ladda om</button>
      </div>
    );

  return (
    // Carousel container with ARIA roles
    <section
      className={styles.carousel}
      role="region"
      aria-label="Djuren karusell"
      aria-roledescription="karusell"
    >
      {/* Navigation buttons */}
      <button
        type="button"
        className={`${styles.nav} ${styles.prev}`}
        aria-label="Föregående"
        onClick={prev}
      >
        ‹
      </button>
      <button
        type="button"
        className={`${styles.nav} ${styles.next}`}
        aria-label="Nästa"
        onClick={next}
      >
        ›
      </button>

      {/* Viewport and track */}
      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((a) => {
            const img = a.imageUrl ?? a.image ?? "";
            const s = listStatus(a.lastFed);
            const lastText = formatRelative(a.lastFed);

            return (
              <article className={styles.slide} key={a.id}>
                <div className={styles.media}>
                  <Link to={`/animals/${a.id}`} aria-label={`Öppna ${a.name}`}>
                    <ZooImage src={img} alt={a.name} />
                  </Link>
                </div>

                {/* Slide content */}
                <div className={styles.body}>
                  <h3 className={styles.title}>
                    <Link to={`/animals/${a.id}`}>{a.name}</Link>
                  </h3>

                  <p className={styles.meta}>
                    {a.longDescription || a.shortDescription}
                  </p>

                  <div className={styles.metaGroup}>
                    {a.latinName && (
                      <span className={styles.latin}>{a.latinName}</span>
                    )}
                    {typeof a.yearOfBirth === "number" && (
                      <span className={styles.year}>
                        Födelseår: {a.yearOfBirth}
                      </span>
                    )}
                    {a.medicine && <span>Medicin: {a.medicine}</span>}
                  </div>

                  <Link
                    to={`/animals/${a.id}`}
                    className="button btn-secondary"
                  >
                    Läs mer
                  </Link>

                  <div className={styles.statusRow}>
                    <span
                      className={`${styles.status} ${styles[s.level]}`}
                      title={`Senast matad: ${lastText}`}
                      aria-label={`${s.label}. Senast matad: ${lastText}`}
                    >
                      {s.label}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className={styles.dots} role="tablist" aria-label="Slides">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`${styles.dot} ${i === index ? styles.active : ""}`}
            aria-label={`Gå till slide ${i + 1}`}
            aria-selected={i === index}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}
