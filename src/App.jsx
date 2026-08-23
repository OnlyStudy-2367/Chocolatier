import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate } from "react-router-dom";
import "./App.css";
import BuilderPage from "./BuilderPage";
import SustainabilityPage from "./SustainabilityPage";
import BulkOrdersPage from "./BulkOrdersPage";
import PrivacyPage from "./PrivacyPage";
import ShippingPage from "./ShippingPage";
import GrandCruPage from "./GrandCruPage";
import Boutique from "./Boutique";
import ReviewHamper from "./ReviewHamper";
import Checkout from "./Checkout";
import OrderConfirmation from "./OrderConfirmation";
import Vessel from "./Vessel";
import Contents from "./Contents";
import Personalize from "./Personalize";
import Cart from "./Cart";

const collections = [
  {
    title: "The Signature Box",
    text: "Our most-loved assortments in one iconic box.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBglpENYNq4bW--htYIC8Zu8xeU1yv9wClyltTYZqSLL2m6WTASsLhn-by2gvNc8tVnZaktQzdVMnYv1jwKAQxUgvU_E2koMTsA3yH7Eaw1ZDsruAOjKfM7YGLCIfTdgjGnVlsyfcJFPcffHPHxFc9cK_GTGe9CED4wvXGxMk4zDviBZl9dRXSBWo5Gd7PpuuvEVEkIQez3kVBVvYmfVXwYE8d7zIGUBmLxz2LPzPIU-BMQpAISj03etA",
  },
  {
    title: "Artisan Truffles",
    text: "Delicate shells with melting, infused centers.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBWT0ZZzL58Eq8_TmhMkJDXPsBtsoaZHKqXaHvqLor5BPQvA1gc1DhURMIEDDMeLVqrKFgpkCoBY4KkZmlI1nU5UfbA-J-0EONUfyMlM1KpWoBjGATaFSBHKGfmYiT3XBa8RSt2hNY72ZtLAkHDjQbiNuPcGbfZqdol_UiCLeB3kSNR-7zu3M03bSEwX6gUj2nA9WNaSkUVlI2KSSHzh9XhTsK-KhLOpBVyEaMH3EZCD9KBCh-81TeAOg",
  },
  {
    title: "Gold Edition",
    text: "Exclusive limited runs for special celebrations.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAy_AkoSt0XspRCYsXO5xlfBQfM6Ws_Hr1bIHZUhiWdsv0R-T2TdQBMMPgxgX6JPbflqTj_QeCgKFDGfyeICKrTxUeh2X86y2HpqWbiigKw6Mdd6SShDV-Ic9_L-jq3_Z8yH2KTnshF_t4BNw5TSA_lDW2piSnvcLwo7au7u1P7EXZoD5MZnVoaKA5osnC45gzKgHMLDIduK7Pt-_9hmmmCM-Ak2UiaCHn34z8dTbVYQYnta6b79qJztw",
  },
];

const products = [
  ["Midnight Sea Salt", "Dark Chocolate & Maldon Salt", "$32.00",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBDHal0nmBRFA3tSTJP5vCG0Q-ZA2r8h6gbpa0O8JVApn_vLMOLYJpbWTcRizYlcojkQwNl2X33tgXlm86TtZ739Zz7RGT_dXatT4Wxgtc9A2hejTc0FZoz3Y11zvgnSjpxRx8P8uF-0ESbODKvRkP0MUhLFfzl_Yg3FgnDRxXp8YZM3eSbHuNs2O7JWangNx0XeqQ-TMq5LXbAoEtf8UPB0Opeezz4HyxCNCCTOKalj14SO--bT1NUyg"],
  ["Champagne Pearl", "White Chocolate & Vintage Brut", "$38.00",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBSGTBuo448dY8bt4rVgYoNqpCfiDtIODRyCCNniHyeHBsA3XP4n0RR7GYqTAcieIPaEv-r4tlF-_6lo6RWrNhh8kZNkjlmU0BeDs6lRkIXUQW8KJe7pq0ItnmMvodxMMnvnZQ-A2VxOcSdnlkX3-shn8NW56xAEkiUj7VmdfXj6ZlBKDIhfFyn2wTEI5CD7WpyUWrEozLdy6uz8rjgNnod-_oMkYi-NeqDIFz8yD2qYemqYy6Oxla6kQ"],
  ["Piedmont Praline", "Milk Chocolate & Roasted Nut", "$29.00",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB6JlB9ySLNImbklwQKhAh5rqQu1T8mB7otrhCEbGdRt4YYaD1bdQtCU6KiiDA_dFrILwyd_4MP2isY3ov_GPatP1D-nYP5j7-v-iYoQcGZUFJLBzrpCX2VKVJYifEFv8SoSQcpVrPvUYfmM2qbK_lL-5kTqn_WLcBiKEa0A3EguxcC8G6HeUIJeT_XJcUIyaSqz4z98pO5rini2x7HV_xs2lvTXIPPWKXnuZ3Wt9x-T8WcQ0SpBg455Q"],
  ["Velvet Hearts", "Raspberry Infused Ganache", "$45.00",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCDlb5E86EBn5TC20-h9Ma1F9q1wLEvOIaXcYPfV4_2n27vkjsw9olYvzVV3wJ_zcgk8wvVuukRJBPFY8PCkxJDO4KZ89pOGKeqs2zOgWMCojILH4w9S_UJSiBdNwp_SyHMevZ-AtaW-J6TBj0lHydh4icmxXQQT3iCeY-llI2wvoSukQITs0S6tnlmGOI-N8X3nAowc96GUzNqVObikLT9lDlt2HuCBhwFh8stCRLwr1nHatvMxWhndA",
  ],
];

const occasions = [
  {
    title: "Birthdays",
    text: "Make their day unforgettable.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKo6k-4e-u2n9FCl4o0GHrz-LV52vx9yPe2oJjMqnX4BNFRrvb8ho8ni3PZJBfLzNWx4LYo3bsdepRqOTbuhVwaJqwctviUPToZHDQo_AzRpqF_FBcNXjhoH8TdJD448qfR1VnjXgUUiVskPww897ugeJira9Wjgxb08xyaAgxNt2lU6lFJwkXu5SKBaYI3ose0Y228MRlq-5bUk3Gx5yPGvL_iWYgCQKZWv2olBsybZ8Y3cEstfEhXQ",
  },
  {
    title: "Anniversaries",
    text: "Celebrate love with luxury.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWRj9buvsIsNPE1g-SvL2P3CRv9LFKuAb1_suHkUYn4lPrwOqXw06oAItpSJsftT3lNp4Y2SFQ5-0K3CzsOGHSpigULj2rEHVTaOA5XJBEEoxlflmTPOJJUPzSE4aFEEMiddHby-3iujR4gURP1U0eORdxSonw4sadjkAaG_KqEhMsWLvEBIBNF-JACzw1zaftnvSmiL-9HufViwXmYDgk22NH2IDzclTGv_z6cCDCl9nq8CpRek3FUg",
  },
  {
    title: "Corporate",
    text: "Impress clients and colleagues.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9ym6rJxb95Gyldp_T0REEq8Vn2cbxar4rsLLmI4Cs6fI1n0VH8Cg3NbINu1fRwtXyzsu0o4K2sA7XfJjyO0afruN8DdGnog6XZYABLvSP8h9safYM_vy6dxpF11hCaCyfJpNUOwxRfLn0y2_JJn8WuPYqRoZ-gIysa8xVIq6674hl4tB-DkKQXW3fqg_P4DCLFxJJyhX21X7io5XxWUPph1fn8ptFQzPcqUCIw55cwhkEzffM0finMw",
  },
];

function HomePage() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <button type="button" className="icon-btn" onClick={() => setMenuOpen(true)} aria-label="Open navigation menu">
          ☰
        </button>

        <Link to="/" className="logo" aria-label="Go to home page">CHOCOLATIER</Link>

        <div className="nav-icons">
          <button className="icon-btn">⌕</button>
          <button type="button" className="icon-btn" aria-label="Open cart" onClick={() => navigate("/cart")}>🛍</button>
          <NavLink to="/shipping" className={({ isActive }) =>
            isActive ? "icon-btn active-link" : "icon-btn"
          }>
            🚚
          </NavLink>
        </div>
      </header>

      {/* MOBILE MENU */}
      {menuOpen && (
        <>
          <div className="overlay" onClick={() => setMenuOpen(false)} />

          <aside className="drawer">
            <div className="drawer-top">
              <h2>THE COLLECTIONS</h2>
              <button onClick={() => setMenuOpen(false)}>×</button>
            </div>

            <nav>
              <Link to="/boutique" onClick={() => setMenuOpen(false)}>Boutique</Link>
              <a href="#hamper">Build Your Box</a>
              <a href="#occasions">Corporate Gifting</a>
              <a href="#story">Our Story</a>
              <a href="#contact">Contact</a>
              <NavLink to="/shipping" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? "" : ""}>
                Shipping & Returns
              </NavLink>
            </nav>
          </aside>
        </>
      )}

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay" />

        <div className="hero-content">
          <h1>Handcrafted Moments of Joy</h1>

          <p>
            Indulge in our curated selection of fine artisanal chocolates,
            crafted with passion and the world's rarest cocoa beans.
          </p>

          <div className="hero-buttons">
            <Link to="/grand-cru" className="hero-button">Explore Hampers</Link>
            <Link to="/review-hamper" className="hero-button outline-btn">Build Your Hamper</Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        {[
          ["♧", "Ethically Sourced", "Fair trade cocoa from sustainable family farms."],
          ["⚙", "Handcrafted", "Small batches made by master chocolatiers."],
          ["♢", "Luxury Packaging", "Elegance in every fold and ribbon."],
          ["⌁", "Fast Delivery", "Freshness guaranteed to your doorstep."],
        ].map(([icon, title, text]) => (
          <div className="feature-card" key={title}>
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>

      {/* COLLECTIONS */}
      <section className="section light-section" id="collections">
        <div className="section-heading">
          <div>
            <span>CURATED SELECTIONS</span>
            <h2>Featured Collections</h2>
          </div>
          <a href="#products">View All Collections</a>
        </div>

        <div className="horizontal-cards">
          {collections.map((item) => (
            <div className="collection-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href="#products">Shop Now →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HAMPER */}
      <section className="section hamper" id="hamper">
        <div className="hamper-image">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUJhHpiwr8JcftW-H3_nF-0hUwvkb74SbHWB5rUdEfyh_LUWP-BGnrZ2SNefVV8U5xqkdp_9MsppJuHd27TXgoZ_KU4oigUV2_0JlF7cD_4npUWpHhuUY0svUC8tpYwJta3rbtgDpIO_i6Lipxrp6c9m21pFnXBwiPLZDz0HhnqJQj1A7C-3Kv_vbtSjkdfvQ-45bspQqZ_IZd993v-LXEWf0u5p76nBwvPhVganTYuTKse-QPCalZtQ"
            alt="Chocolate hamper"
          />
          <div className="custom-badge">
            <strong>100%</strong>
            <small>CUSTOMIZABLE</small>
          </div>
        </div>

        <div className="hamper-text">
          <span>INTERACTIVE EXPERIENCE</span>
          <h2>Create Your Perfect Gift Box</h2>

          <p>
            Personalize your gifting journey. Select your box size, choose
            from over 40 artisanal varieties, and add a handwritten note to
            create a truly bespoke experience.
          </p>

          <ul>
            <li>✓ Choose from 4 box sizes</li>
            <li>✓ Personalized ribbon engraving</li>
            <li>✓ Same-day premium dispatch</li>
          </ul>

<Link to="/build-your-box" className="build-button">
  Start Building Now
</Link>
        </div>
      </section>

      {/* OCCASIONS */}
      <section className="section" id="occasions">
        <div className="center-heading">
          <span>FOR EVERY MOMENT</span>
          <h2>Gifting Occasions</h2>
        </div>

        <div className="occasion-grid">
          {occasions.map((item) => (
            <div className="occasion" key={item.title}>
              <img src={item.image} alt={item.title} />
              <div className="occasion-overlay" />
              <div className="occasion-text">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section products-section" id="products">
        <h2>Customer Favorites</h2>

        <div className="product-row">
          {products.map(([name, description, price, image]) => (
            <div className="product" key={name}>
              <img src={image} alt={name} />
              <h3>{name}</h3>
              <p>{description}</p>
              <strong>{price}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial" id="story">
        <div className="quote">“</div>

        <p>
          "The attention to detail is unparalleled. From the complex flavor
          profiles to the stunning gold-embossed packaging, Chocolatier has
          redefined what luxury gifting means to me."
        </p>

        <div className="customer">
          <div className="avatar" />
          <div>
            <strong>Eleanor Vance</strong>
            <small>LUXURY LIFESTYLE BLOGGER</small>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq section">
        <h2>Common Inquiries</h2>

        {[
          [
            "Do you offer international shipping?",
            "Yes, we provide climate-controlled international shipping to over 50 countries to ensure your chocolates arrive in perfect condition.",
          ],
          [
            "Are your chocolates allergen-friendly?",
            "We offer a specific range of vegan and nut-free collections, though all products are processed in a facility that handles dairy and nuts.",
          ],
          [
            "Can I include a gift message?",
            "Absolutely. Every order includes a complimentary hand-written calligraphy note. You can enter your message at checkout.",
          ],
        ].map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<span>⌄</span></summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Join The Inner Circle</h2>
        <p>
          Subscribe to receive exclusive access to limited editions, seasonal
          launches, and artisanal tasting events.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert(email ? `Thank you for subscribing, ${email}` : "Please enter your email.");
          }}
        >
          <input
            type="email"
            placeholder="Your Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button>Subscribe</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">CHOCOLATIER</div>
            <p>
              Crafting exceptional moments since 1924. Artisanal excellence
              delivered worldwide.
            </p>
          </div>

          <div>
            <h4>COLLECTIONS</h4>
            <Link to="/boutique">Boutique</Link>
            <a href="#hamper">Build Your Box</a>
            <a href="#occasions">Corporate Gifting</a>
            <a href="#products">Limited Editions</a>
          </div>

          <div>
            <h4>INFORMATION</h4>
            <a href="#story">Our Story</a>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/shipping">Shipping & Returns</Link>
            <Link to="/sustainability">Sustainability</Link>
          </div>

          <div>
            <h4>CONTACT</h4>
            <p>124 Confectionery Way,<br />Paris, France</p>
            <p>concierge@chocolatier.com</p>
            <p>+33 (0) 1 23 45 67 89</p>
          </div>
        </div>

        <div className="copyright">
          © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/build-your-box" element={<BuilderPage />} />
        <Route path="/sustainability" element={<SustainabilityPage />} />
        <Route path="/bulk-orders" element={<BulkOrdersPage />} />
        <Route path="/corporate" element={<BulkOrdersPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/shipping" element={<ShippingPage />} />
        <Route path="/grand-cru" element={<GrandCruPage />} />
        <Route path="/boutique" element={<Boutique />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/vessel" element={<Vessel />} />
        <Route path="/contents" element={<Contents />} />
        <Route path="/details" element={<Personalize />} />
        <Route path="/personalize" element={<Personalize />} />
        <Route path="/review" element={<ReviewHamper />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/review-hamper" element={<ReviewHamper />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;