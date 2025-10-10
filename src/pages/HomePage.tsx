import { useEffect } from "react";
import styles from "../styles/modules/HomePage.module.scss";
import { Link } from "react-router-dom";
import { asset } from "../utils/asset";

// Home page component with welcome message and feature highlights
export default function HomePage() {
  // Set the document title on component mount
  useEffect(() => {
    document.title = "Start – The Zoo";
  }, []);

  // Prevent navigation for non-functional links
  function noNav(e: React.MouseEvent) {
    e.preventDefault();
  }

  // Render the home page
  return (
    <>
      <section className={styles.welcome}>
        <h1 className={styles.welcomeTitle}>Välkommen till The Zoo</h1>
        <p className={styles.welcomeLead}>
          Här kan du lära dig mer om djur från hela världen.
        </p>
      </section>

      <section aria-labelledby="fp-title">
        <h2 id="fp-title" className={styles.sectionTitle}>
          Upptäck mer
        </h2>

        <div className={styles.features}>
          <article className={`card ${styles.featureCard}`}>
            <div className={styles.featureMedia}>
              <img
                className="image"
                src={asset("/images/feature-about.jpg")}
                alt="Om oss"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className={styles.featureBody}>
              <h3 className={styles.featureTitle}>Om oss</h3>
              <p className={styles.featureText}>
                Lär känna teamet bakom The Zoo och hur vi arbetar med
                djurvälfärd varje dag.
              </p>
            </div>
            <div className={styles.featureActions}>
              <a
                className="button button--sm btn-secondary"
                href="#"
                onClick={noNav}
                aria-disabled="true"
              >
                Läs mer
              </a>
            </div>
          </article>

          <article className={`card ${styles.featureCard}`}>
            <div className={styles.featureMedia}>
              <img
                className="image"
                src={asset("/images/feature-events.jpg")}
                alt="Evenemang i parken"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className={styles.featureBody}>
              <h3 className={styles.featureTitle}>Evenemang</h3>
              <p className={styles.featureText}>
                Se kommande guidningar, matningar och specialaktiviteter i
                parken.
              </p>
            </div>
            <div className={styles.featureActions}>
              <a
                className="button button--sm btn-secondary"
                href="#"
                onClick={noNav}
                aria-disabled="true"
              >
                Visa schema
              </a>
            </div>
          </article>

          <article className={`card ${styles.featureCard}`}>
            <div className={styles.featureMedia}>
              <img
                className="image"
                src={asset("/images/feature-experiences.jpg")}
                alt="Djurupplevelser"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className={styles.featureBody}>
              <h3 className={styles.featureTitle}>Djurupplevelser</h3>
              <p className={styles.featureText}>
                Kom nära – följ med på matning och lär dig mer om dina
                favoritdjur.
              </p>
            </div>
            <div className={styles.featureActions}>
              <Link className="button button--sm btn-secondary" to="/animals">
                Se djuren
              </Link>
            </div>
          </article>

          <article className={`card ${styles.featureCard}`}>
            <div className={styles.featureMedia}>
              <img
                className="image"
                src={asset("/images/feature-adopt.jpg")}
                alt="Adoptera ett djur"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className={styles.featureBody}>
              <h3 className={styles.featureTitle}>Adoptera ett djur</h3>
              <p className={styles.featureText}>
                Stöd vår verksamhet genom att adoptera ett djur symboliskt.
              </p>
            </div>
            <div className={styles.featureActions}>
              <a
                className="button button--sm btn-secondary"
                href="#"
                onClick={noNav}
                aria-disabled="true"
              >
                Adoptera
              </a>
            </div>
          </article>
        </div>

        <div className={styles.ctaWrap}>
          <a
            className="button button--sm btn-soon-light"
            href="#"
            onClick={noNav}
            aria-disabled="true"
          >
            Köp biljetter
          </a>
        </div>
      </section>
    </>
  );
}
