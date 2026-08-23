import { Link } from "react-router-dom";
import "./SustainabilityPage.css";

function SustainabilityPage() {
  return (
    <div className="sustainability-page">

      {/* NAVBAR */}
      <header className="sustainability-navbar">
        <button className="nav-button">☰</button>

        <div className="nav-left">
          <Link to="/">Boutique</Link>
          <Link to="/build-your-box">Build Your Box</Link>
        </div>

        <Link to="/" className="sustainability-logo">
          CHOCOLATIER
        </Link>

        <button className="nav-button">⌕</button>
      </header>


      {/* MAIN */}
      <main className="sustainability-main">

        {/* HERO */}
        <section className="sustainability-hero">

          <div className="hero-text">
            <p>OUR COMMITMENT</p>

            <h1>
              Rooted in
              <br />
              <span>Nature</span>
            </h1>

            <div className="hero-description">
              We believe that true luxury begins at the source.
              Our dedication to ethical cacao sourcing, eco-conscious
              packaging, and fair-wage partnerships ensures every
              creation is as kind to the earth as it is indulgent.
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo_PaNb5-Hntj3tYw0JEtgyi9HuwTMmRJTegIhFWqb8nsW72WB5eWJfGP4ihsKCDOfo1BZ287pyziWcd875zOLaeFpZayG_6KF1CO6fKkEAa8DsRKobxwZ-3wnGcWXyiAFnJbtJv8KmQFMsstcDP9-RThN-usGQz4mzUNy3FSUcBCWDPyrUTVgJ9MyKDuUV6iTn2UgR0v-mqGuMyw5YayOXeypEQdc_jbO_HnIXfuTtGMQNJTNZdfl6g"
              alt="Cacao farm"
            />
          </div>

        </section>


        {/* ETHICAL SOURCING */}
        <section className="ethical-section">

          <div className="ethical-heading">
            <h2>Ethical Cacao Sourcing</h2>

            <p>
              Tracing every bean to its roots, ensuring fair wages
              and regenerative farming practices.
            </p>
          </div>

          <div className="ethical-grid">

            {/* BIG CARD */}
            <div className="trade-card">

              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLhObeYHrYRpxg7JTxO-F6J0_h1kvQ-gZUCCH6C35Artjb3oXFXjIBc7Nsfg-infAwoExgZvWbVg5UczJRF8oW6BumnSsKb3Ato2-i8dZTTS48DBe5T2UCQAVwKz5EKSPeQdtLUXg7iSIbCC68cBAiTwiSMHfhogXdguBvw7Ivsqh1KtdD1_Vjj6OqrxyX9rc2PbMHRGvutyhf5dQU9G2RAj5c0HTav5JyUUmftZQEkSW21d_rOQ2VTQ"
                alt="Cacao farmer holding cacao pods"
              />

              <div className="trade-overlay">
                <h3>Direct Trade Partnerships</h3>

                <p>
                  We bypass middlemen to ensure farmers receive
                  a premium well above market rates.
                </p>
              </div>

            </div>


            {/* SMALL CARD */}
            <div className="farming-card">

              <div className="eco-icon">♧</div>

              <div>
                <h3>Regenerative Farming</h3>

                <p>
                  Our partners utilize agroforestry techniques
                  that restore soil health and biodiversity.
                </p>
              </div>

            </div>

          </div>

        </section>


        {/* ECO PACKAGING */}
        <section className="packaging-section">

          <div className="packaging-container">

            <div className="packaging-image">

              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfM9DW6Ru4_U5q4VgjiU06Fak_xqNJrygOku9f3faGzihqEPhyF1lVf0j2-tnrs0UADhMHEr-p2gS3xvKbFZb7BcwpjpiIiJ8KfBvzmqhyHJvMDJFsn_-V7J8lVWW7bDoaIY2-j0xEEghHMV8QBXeToHerROfJNTjXwnY1wWsdw-bjw7ozCJvYzU0BSmBixTC0D5yzkXe0a7BeVj_cyBcC0cA9FHgIDvYcQgwjyu0W9zrZHya9pDIPag"
                alt="Eco friendly chocolate packaging"
              />

              <div className="recyclable-card">
                <span>♻</span>

                <div>
                  <h4>100% Recyclable</h4>
                  <p>
                    Every element of our packaging is designed
                    for a second life.
                  </p>
                </div>
              </div>

            </div>


            <div className="packaging-content">

              <p className="eyebrow">
                ZERO WASTE VISION
              </p>

              <h2>
                Unboxing Without Compromise
              </h2>

              <p className="packaging-description">
                Luxury shouldn't come at the expense of our planet.
                We've redesigned our entire unboxing experience to
                be completely sustainable, replacing plastics with
                biodegradable materials, soy-based inks, and certified
                compostable inner wrappers.
              </p>


              <div className="packaging-features">

                <div>
                  <h3>FSC Certified</h3>

                  <p>
                    All our paper goods are sourced from responsibly
                    managed forests.
                  </p>
                </div>

                <div>
                  <h3>Compostable Films</h3>

                  <p>
                    The protective film keeping your chocolates fresh
                    returns safely to the earth.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </section>

      </main>


      {/* FOOTER */}
      <footer className="sustainability-footer">

        <div className="footer-grid">

          <div className="footer-brand">
            CHOCOLATIER
          </div>

          <div className="footer-column">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/shipping">Shipping & Returns</Link>
          </div>

          <div className="footer-column">
            <Link to="/corporate">Bulk Orders</Link>
            <Link
              to="/sustainability"
              className="active-link"
            >
              Sustainability
            </Link>
          </div>

          <div className="footer-newsletter">
            <p>JOIN OUR NEWSLETTER</p>

            <input
              type="email"
              placeholder="Email Address"
            />
          </div>

        </div>

        <div className="footer-bottom">
          © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
        </div>

      </footer>

    </div>
  );
}

export default SustainabilityPage;