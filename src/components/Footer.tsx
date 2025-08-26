export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <section className="footer-col">
          <h3>Kontakt</h3>
          <p>
            <a href="mailto:info@thezoo.example">info@thezoo.example</a>
            <br />
            <a href="tel:+4612345678">+46 12 345 678</a>
          </p>
        </section>

        <section className="footer-col">
          <h3>Adress</h3>
          <address>
            The Zoo
            <br />
            Djurgårdsvägen 1<br />
            114 00 Stockholm
          </address>
        </section>

        <section className="footer-col">
          <h3>Frågor & svar</h3>
          <ul className="footer-list">
            <li>
              <a href="#">Vanliga frågor (FAQ)</a>
            </li>
            <li>
              <a href="#">Biljetter & priser</a>
            </li>
            <li>
              <a href="#">Hitta hit</a>
            </li>
          </ul>
        </section>

        <section className="footer-col">
          <h3>Recensioner</h3>
          <ul className="footer-list">
            <li>
              <a href="#">Läs omdömen</a>
            </li>
            <li>
              <a href="#">Skriv en recension</a>
            </li>
          </ul>
        </section>

        <section className="footer-col">
          <h3>Öppettider</h3>
          <ul className="footer-list">
            <li>Mån - Fre: 10 - 18</li>
            <li>Lör: 10 - 19</li>
            <li>Sön: 11 - 17</li>
          </ul>
        </section>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <small>© {new Date().getFullYear()} The Zoo</small>
        </div>
      </div>
    </footer>
  );
}
