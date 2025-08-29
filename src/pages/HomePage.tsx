import styles from "../styles/modules/HomePage.module.scss";
import { Link } from "react-router-dom";

// Home page component with welcome message and feature highlights
export default function HomePage() {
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
        {/* Feature cards grid */}
        <div className={styles.features}>
          <article className={`card ${styles.featureCard}`}>
            <div className={styles.featureMedia}>
              <img
                className="image"
                src="/images/feature-about.jpg"
                alt="Om oss"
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
              <a className="button btn-soon" href="#">
                Läs mer
              </a>
            </div>
          </article>

          <article className={`card ${styles.featureCard}`}>
            <div className={styles.featureMedia}>
              <img
                className="image"
                src="/images/feature-events.jpg"
                alt="Evenemang i parken"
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
              <a className="button btn-soon" href="#">
                Visa schema
              </a>
            </div>
          </article>

          <article className={`card ${styles.featureCard}`}>
            <div className={styles.featureMedia}>
              <img
                className="image"
                src="/images/feature-experiences.jpg"
                alt="Djurupplevelser"
              />
            </div>
            <div className={styles.featureBody}>
              <h3 className={styles.featureTitle}>Djurupplevelser</h3>
              <p className={styles.featureText}>
                Kom nära - följ med på matning och lär dig mer om dina
                favoritdjur.
              </p>
            </div>
            <div className={styles.featureActions}>
              <Link className="button btn-soon" to="/animals">
                Se djuren
              </Link>
            </div>
          </article>

          <article className={`card ${styles.featureCard}`}>
            <div className={styles.featureMedia}>
              <img
                className="image"
                src="/images/feature-adopt.jpg"
                alt="Adoptera ett djur"
              />
            </div>
            <div className={styles.featureBody}>
              <h3 className={styles.featureTitle}>Adoptera ett djur</h3>
              <p className={styles.featureText}>
                Stöd vår verksamhet genom att adoptera ett djur symboliskt.
              </p>
            </div>
            <div className={styles.featureActions}>
              <a className="button btn-soon" href="#">
                Adoptera
              </a>
            </div>
          </article>
        </div>

        <div className={styles.ctaWrap}>
          <a className="button btn-soon-light" href="#">
            Köp biljetter
          </a>
        </div>
      </section>
    </>
  );
}
