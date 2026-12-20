import './style.css';

const app = document.getElementById('app');

app.innerHTML = `
  <div class="home-page">

    <div class="home-topbar">
      <div class="home-container home-topbar-inner">
        <span>INTERNATIONAL LOGISTICS & SECURE ASSET STORAGE</span>
        <span>Professional Cargo & Asset Management</span>
      </div>
    </div>

    <header class="home-navbar">
      <div class="home-container home-nav-inner">
        <a href="index.html" class="home-brand">
          <div class="home-logo">
            <svg viewBox="0 0 48 48" fill="none">
              <path d="M24 3L42 10V23C42 34 34 41 24 45C14 41 6 34 6 23V10L24 3Z"
                stroke="currentColor" stroke-width="2.5"/>
              <path d="M16 21V17C16 12.5 19.5 10 24 10C28.5 10 32 12.5 32 17V21"
                stroke="currentColor" stroke-width="2.5"/>
              <rect x="13" y="20" width="22" height="16" rx="2"
                fill="currentColor"/>
              <circle cx="24" cy="27" r="2" fill="#101d32"/>
              <path d="M24 29V32" stroke="#101d32" stroke-width="2"/>
            </svg>
          </div>
          <div class="home-brand-text">
            <strong>GLOBAL SHIPMENT</strong>
            <small>LOGISTICS & SECURE STORAGE</small>
          </div>
        </a>

        <nav class="home-nav-links">
          <a href="index.html">Home</a>
          <a href="#home-services">Our Services</a>
          <a href="#home-about">About Us</a>
          <a href="contact.html" class="home-nav-button">Contact Us</a>
        </nav>
      </div>
    </header>

    <section class="home-hero">
      <div class="home-container home-hero-content">
        <div class="home-eyebrow">
          TRUSTED LOGISTICS. SECURE STORAGE.
        </div>

        <h1>
          Moving What Matters.<br>
          <span>Protecting What You Value.</span>
        </h1>

        <p>
          From international cargo movement to secure storage
          of valuable assets, we provide professional management,
          reliable records and visibility at every stage.
        </p>

        <div class="home-hero-actions">
          <a href="#home-tracking" class="home-primary-button">
            TRACK YOUR RECORD
          </a>
          <a href="#home-services" class="home-outline-button">
            EXPLORE OUR SERVICES
          </a>
        </div>

        <div class="home-hero-caption">
          INTERNATIONAL SHIPPING & SECURE ASSET MANAGEMENT
        </div>
      </div>
    </section>

    <section class="home-tracking-section" id="home-tracking">
      <div class="home-container">
        <div class="home-tracking-card">
          <div>
            <span class="home-section-label">ONLINE TRACKING PORTAL</span>
            <h2>Track Your Shipment or Stored Asset</h2>
            <p>
              Enter your registered tracking reference to view
              the latest available information.
            </p>
          </div>

          <form class="home-tracking-form" id="trackingForm">
            <input
              type="text"
              id="trackingNumber"
              placeholder="Enter your tracking number"
              required
            >
            <button type="submit">TRACK NOW →</button>
          </form>

          <small>
            One tracking portal for shipments and secure storage records.
          </small>
        </div>
      </div>
    </section>

    <section class="home-services-section" id="home-services">
      <div class="home-container">
        <div class="home-section-heading">
          <span class="home-section-label">OUR CORE SERVICES</span>
          <h2>More Than Logistics.<br>Complete Asset Management.</h2>
          <p>
            We bring together international shipment coordination
            and secure storage services under one professional platform.
          </p>
        </div>

        <div class="home-service-grid">

          <article class="home-service-card">
            <div class="home-service-image home-shipping-image"></div>
            <div class="home-service-content">
              <span class="home-service-number">01 / LOGISTICS</span>
              <h3>Global Shipment Services</h3>
              <p>
                Follow the movement of your cargo through
                registered shipment references and recorded
                progress updates.
              </p>
              <ul>
                <li>International air freight</li>
                <li>Ocean freight coordination</li>
                <li>Cargo tracking and updates</li>
                <li>Valuable cargo management</li>
              </ul>
              <a href="#home-tracking">TRACK A SHIPMENT →</a>
            </div>
          </article>

          <article class="home-service-card">
            <div class="home-service-image home-vault-image"></div>
            <div class="home-service-content">
              <span class="home-service-number">02 / ASSET SECURITY</span>
              <h3>Secure Storage Vault</h3>
              <p>
                A dedicated storage service for valuable assets,
                with registered records, storage information
                and payment visibility.
              </p>
              <ul>
                <li>Precious metals and gemstones</li>
                <li>Valuable goods and assets</li>
                <li>Registered storage records</li>
                <li>Storage status and payment tracking</li>
              </ul>
              <a href="#home-tracking">TRACK STORED ASSETS →</a>
            </div>
          </article>

        </div>
      </div>
    </section>

    <section class="home-about-section" id="home-about">
      <div class="home-container home-about-grid">
        <div class="home-about-image"></div>

        <div class="home-about-content">
          <span class="home-section-label">ABOUT GLOBAL SHIPMENT</span>
          <h2>Professional Management. Clear Records. Greater Confidence.</h2>

          <p>
            Global Shipment brings together logistics coordination
            and secure asset storage services designed around
            accountability, organization and customer visibility.
          </p>

          <p>
            Whether you are following an international shipment
            or monitoring an asset held in storage, our platform
            provides access to the relevant registered information.
          </p>

          <div class="home-about-points">
            <div>Professional shipment management</div>
            <div>Dedicated secure storage service</div>
            <div>Accessible tracking references</div>
            <div>Organized records and status updates</div>
          </div>
        </div>
      </div>
    </section>

    <section class="home-value-section">
      <div class="home-container home-value-inner">
        <div>
          <span class="home-section-label">SECURE STORAGE VAULT</span>
          <h2>Your Valuable Assets Deserve Dedicated Care.</h2>
          <p>
            From precious metals and gemstones to other valuable
            assets, our storage service provides registered
            records and a dedicated tracking reference for
            monitoring your storage information.
          </p>
          <a href="#home-tracking" class="home-primary-button">
            ACCESS STORAGE TRACKING
          </a>
        </div>

        <div class="home-value-image"></div>
      </div>
    </section>

    <section class="home-contact-section" id="home-contact">
      <div class="home-container">
        <span class="home-section-label">HERE TO ASSIST</span>
        <h2>Need Assistance With Your Shipment or Storage Record?</h2>
        <p>
          Our customer care contact information will be published here.
          In the meantime, you can access your registered record
          through our online tracking portal.
        </p>
        <a href="#home-tracking">GO TO TRACKING PORTAL →</a>
      </div>
    </section>

    <footer class="home-footer">
      <div class="home-container">
        <div class="home-footer-grid">

          <div>
            <a href="index.html" class="home-brand home-footer-brand">
              <div class="home-logo">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="M24 3L42 10V23C42 34 34 41 24 45C14 41 6 34 6 23V10L24 3Z"
                    stroke="currentColor" stroke-width="2.5"/>
                  <path d="M16 21V17C16 12.5 19.5 10 24 10C28.5 10 32 12.5 32 17V21"
                    stroke="currentColor" stroke-width="2.5"/>
                  <rect x="13" y="20" width="22" height="16" rx="2"
                    fill="currentColor"/>
                  <circle cx="24" cy="27" r="2" fill="#101d32"/>
                  <path d="M24 29V32" stroke="#101d32" stroke-width="2"/>
                </svg>
              </div>
              <div class="home-brand-text">
                <strong>GLOBAL SHIPMENT</strong>
                <small>LOGISTICS & SECURE STORAGE</small>
              </div>
            </a>

            <p class="home-footer-description">
              International shipment coordination and secure
              storage services for valuable assets.
            </p>
          </div>

          <div>
            <h4>Company</h4>
            <a href="index.html">Home</a>
            <a href="#home-about">About Us</a>
            <a href="#home-services">Our Services</a>
            <a href="contact.html">Customer Care</a>
          </div>

          <div>
            <h4>Our Services</h4>
            <a href="#home-services">Global Shipment</a>
            <a href="#home-services">Secure Storage Vault</a>
            <a href="#home-tracking">Track a Record</a>
          </div>

        </div>

        <div class="home-footer-bottom">
          <span>© ${new Date().getFullYear()} Global Shipment. All rights reserved.</span>
          <span>LOGISTICS & SECURE ASSET STORAGE</span>
        </div>
      </div>
    </footer>

  </div>
`;

document.getElementById('trackingForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const trackingNumber = document.getElementById('trackingNumber').value.trim();

  if (!trackingNumber) return;

  window.location.href = `tracking.html?number=${encodeURIComponent(
    trackingNumber
  )}`;
});
