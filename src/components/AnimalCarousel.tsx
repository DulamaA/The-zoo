import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import type { Animal } from "../models/Animal";
import ZooImage from "./ZooImage";
import styles from "../styles/modules/Carousel.module.scss";

interface Props {
  animals: Animal[];
}

export default function AnimalCarousel({ animals }: Props) {
  const [idx, setIdx] = useState(0);
  const count = animals.length;
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIdx(0);
  }, [count]);

  function prev() {
    setIdx((i) => (i - 1 + count) % count);
  }
  function next() {
    setIdx((i) => (i + 1) % count);
  }

  if (!count) return null;

  return (
    <div className={styles.carousel} role="region" aria-label="Djurkarusell">
      <button
        className={`${styles.nav} ${styles.prev}`}
        onClick={prev}
        aria-label="Föregående"
      >
        ‹
      </button>

      <div className={styles.viewport}>
        <div
          ref={trackRef}
          className={styles.track}
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {animals.map((a) => (
            <article className={styles.slide} key={a.id}>
              <div className={styles.media}>
                <ZooImage
                  src={a.imageUrl || a.image || a.imageURL}
                  alt={a.name}
                />
              </div>
              <div className={styles.body}>
                <h3 className={styles.title}>{a.name}</h3>
                <div className={styles.metaGroup}>
                  {a.latinName && (
                    <em className={styles.latin}>{a.latinName}</em>
                  )}
                  {typeof a.yearOfBirth === "number" && (
                    <span className={styles.year}>
                      Födelseår: {a.yearOfBirth}
                    </span>
                  )}
                </div>

                <p className={styles.desc}>
                  {a.shortDescription || a.description}
                </p>
                <Link className="button btn-hungry" to={`/animals/${a.id}`}>
                  Läs mer
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <button
        className={`${styles.nav} ${styles.next}`}
        onClick={next}
        aria-label="Nästa"
      >
        ›
      </button>

      <div className={styles.dots} aria-label="Slides">
        {animals.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === idx ? styles.active : ""}`}
            onClick={() => setIdx(i)}
            aria-label={`Gå till slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
