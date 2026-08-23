import { useState } from "react";
import { Link } from "react-router-dom";
import "./BuilderPage.css";
// Local image
import craftsmanshipImage from "./images/explore-image.png";

const products = [
  {
    name: "Handcrafted Chocolate",
    price: "$12.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCMjG8beyRQAesNYQcW8htzTWZisnMyA1vTIew76Ec_c7dr4F8fU6FrjPT-IRodEjBpocPIB-20uRIgiEC13dsmQ4a7t3ylFjVZdM9uBc4N-fzfOggbR_pHuWDcup6Bl8dSymR3snGGsrL8EW_E4CWaZbHRDL-xzjO7rQRfZK4HsnllOEYMCoDmT96wGMURzwGAwhewLPDuoiyUfDmwGvpjIy7nuJZVUkz-uO1dT2IuRYmyVoLbCdf1kw",
  },
  {
    name: "Spirar Spin-Almond",
    price: "$12.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDJVN7-l6r1DEjdCCNabtkTDh02f_yTST89KUVkBPDmwpApQ0wF2Em3PA9rAfPlwCuK4wosiLzI9ANYQdPLXBq7V6u6PQnDc86pZz12ZpNNaoFFmUrXkW_2crfI-2m1rwNj4vWVLtTntS3nLwyl1pMDBsAq2Z_etHCWjsq4UCgoabSIbEjmWSDNr3NzbFX8uV5htx2J69GuPe4TUiiH2PqhnmVyXqk3Ol7z8qYyUnBWjV-pBSbjRo54bw",
  },
  {
    name: "Sea Salt & Almond",
    price: "$12.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDWFJYIUZRQzWvb70SvXFDkN76mKd3DFjjSLbBYtIyEXlvh9CgAfCvBtidzZ4zY0i1AMFKuqoUiwK4lhG7q6luezbUViKKFNB3YAMxRBVjZx6D8K2la6JQIZYpViHgOlHb6yzK7BOvWiYRVF5OJcgjm2xg_SZEqa7iVPDwrnpeRi1h3vnV9e1S-dxJI86Lx17D39Jcr8mEN6gRo3x-k79FfCQl_HdDVRR8tRGoG2xGmdnNF5rM6JpobSw",
  },
  {
    name: "Chocolat Cinecolate",
    price: "$12.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBWQyKY118Yd3PkuY1LMdbm3oRCLia55q4g-pse7BP4dA0qHVJfHSbPn5hosaL0bBDezQkqJpDIFC1PGZAZgDIMsrPRplYM5B76YrT70DH40Hb-Az-Hq6UcEDxyF9fpGIDfB9QVNoNmQ39YZ7mx8Z7_MA6jpem4hg9Uihao1nTVyZMy3jCUy10i3Id6p9PT9l5bxHxmtCYEsWHOR6dhNkOhgbNEGvVPC3ifOHWcP6_KcV-PoR9rFMiDOQ",
  },
];

function BuilderPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");

  const subscribe = (e) => {
    e.preventDefault();

    if (email) {
      alert(`Thank you for subscribing, ${email}`);
      setEmail("");
    }
  };

  return (
    <div className="builder-page">

      {/* NAVBAR */}
      <header className="builder-navbar">
        <button
          className="nav-button"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>

        <Link to="/" className="builder-logo">
          CHOCOLATIER
        </Link>

        <button className="nav-button">⌕</button>
      </header>

      {/* MENU */}
      {menuOpen && (
        <>
          <div
            className="menu-overlay"
            onClick={() => setMenuOpen(false)}
          />

          <aside className="menu-drawer">
            <div className="drawer-header">
              <h3>MENU</h3>

              <button onClick={() => setMenuOpen(false)}>
                ×
              </button>
            </div>

            <nav>
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>

              <Link
                to="/build-your-box"
                onClick={() => setMenuOpen(false)}
              >
                Build Your Box
              </Link>

              <Link
                to="/corporate"
                onClick={() => setMenuOpen(false)}
              >
                Bulk & Corporate Orders
              </Link>

              <Link
                to="/sustainability"
                onClick={() => setMenuOpen(false)}
              >
                Sustainability
              </Link>

              <Link
                to="/privacy"
                onClick={() => setMenuOpen(false)}
              >
                Privacy Policy
              </Link>

              <Link
                to="/shipping"
                onClick={() => setMenuOpen(false)}
              >
                Shipping & Returns
              </Link>
            </nav>
          </aside>
        </>
      )}

      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Our Story</span>
      </div>

      {/* HERO */}
      <section className="builder-section hero-builder">
        <div className="hero-builder-image">

          {/* LOCAL IMAGE */}
          <img
            src={craftsmanshipImage}
            alt="Premium craftsmanship"
          />

          <div className="hero-builder-overlay">
            <h1>Experience Premium Craftsmanship</h1>
          </div>

        </div>
      </section>

      {/* ARTISAN */}
      <section className="builder-section artisan">
        <div className="artisan-image">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6nI1r-w-2asyG-2q5jD80YGeWvFkeKz5SUNmxEXdIBDJiu8rIOrwF-v0gRaxgmjpHAhUCb1iZDgzgPj3KEyXnrkRepbAAS4-XWViNkUYpKe89l-ZSP_1X4vgPaGA476qzgcIO4dsFZFf7txrLHdYhx-4eeTbRvNUwqyRkfqkGLVj0FJ4FfgOxXxJINQxkfj_oApiInBHHBPzAJZzVwK3iuloIKj_-32K-E5aZQUtucxnV0USxBhbUaQ"
            alt="Jean-Pierre Leroy"
          />
        </div>

        <div className="artisan-content">
          <span>FEATURED ARTISAN</span>

          <h2>Jean-Pierre Leroy</h2>

          <p>
            With over 25 years of experience in the most prestigious
            Parisian chocolate ateliers, Jean-Pierre Leroy brings a
            refined French sensibility to every creation. His mastery
            of texture and balance defines the pinnacle of artisanal
            excellence.
          </p>

          <Link to="/grand-cru">
            <button>Shop Jean-Pierre's Creations</button>
          </Link>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="builder-section">
        <div className="section-title">
          <h2>Best Sellers</h2>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.name}>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <h3>{product.name}</h3>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="builder-section">
        <div className="newsletter-builder">
          <div className="newsletter-content">
            <h2>Join Our Newsletter</h2>

            <p>
              Stay updated on new collections, exclusive offers,
              and artisan stories.
            </p>

            <form onSubmit={subscribe}>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="builder-footer">
        <div className="footer-grid">

          <div>
            <div className="footer-logo">
              CHOCOLATIER
            </div>
          </div>

          <div className="footer-links">
            <Link to="/privacy">
              Privacy Policy
            </Link>

            <Link to="/shipping">
              Shipping & Returns
            </Link>
          </div>

          <div className="footer-links">
            <Link to="/corporate">
              Bulk Orders
            </Link>

            <Link to="/sustainability">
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

        <div className="copyright">
          © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
        </div>
      </footer>

    </div>
  );
}

export default BuilderPage;