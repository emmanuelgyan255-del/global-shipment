
import './style.css';

const app = document.getElementById('app');

app.innerHTML = `
<style>
.contact-page {
  background: #f5f7fa;
  color: #243247;
  min-height: 100vh;
  font-family: Arial, sans-serif;
}

.contact-container {
  width: min(1120px, 90%);
  margin: auto;
}

.contact-nav {
  background: #101d32;
  padding: 22px 0;
}

.contact-nav-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.contact-brand {
  color: white;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 1px;
}

.contact-brand span {
  display: block;
  color: #d8b66d;
  font-size: 10px;
  letter-spacing: 2px;
  margin-top: 5px;
}

.contact-nav a {
  color: white;
  text-decoration: none;
  font-size: 13px;
  margin-left: 25px;
}

.contact-nav a:hover {
  color: #d8b66d;
}

.contact-hero {
  background: linear-gradient(110deg, #101d32, #203b5b);
  color: white;
  padding: 85px 0;
}

.contact-eyebrow {
  color: #d8b66d;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
}

.contact-hero h1 {
  font-size: clamp(32px, 5vw, 48px);
  line-height: 1.2;
  max-width: 720px;
  margin: 18px 0;
}

.contact-hero p {
  color: #d5deea;
  max-width: 650px;
  line-height: 1.8;
  font-size: 16px;
}

.contact-section {
  padding: 65px 0;
}

.contact-section h2 {
  color: #14243b;
  font-size: 28px;
  margin-bottom: 15px;
}

.contact-intro {
  max-width: 750px;
  color: #64748b;
  line-height: 1.8;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 25px;
  margin-top: 35px;
}

.contact-card {
  background: white;
  padding: 32px;
  border: 1px solid #e2e8f0;
  border-radius: 7px;
}

.contact-card h3 {
  color: #14243b;
  margin: 15px 0 12px;
  font-size: 19px;
}

.contact-card p {
  color: #64748b;
  line-height: 1.8;
  font-size: 14px;
}

.contact-icon {
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7f1e4;
  color: #a7833f;
  border-radius: 6px;
  font-size: 22px;
}

.contact-notice {
  margin-top: 22px;
  padding: 15px;
  background: #f8f5ed;
  border-left: 3px solid #d8b66d;
  color: #66532f;
  font-size: 13px;
  line-height: 1.7;
}

.contact-steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  margin-top: 35px;
}

.contact-step {
  background: white;
  border: 1px solid #e2e8f0;
  padding: 27px;
  border-radius: 7px;
}

.contact-step-number {
  color: #b18d4c;
  font-size: 25px;
  font-weight: bold;
}

.contact-step h3 {
  color: #14243b;
  font-size: 17px;
  margin: 14px 0 10px;
}

.contact-step p {
  color: #64748b;
  line-height: 1.7;
  font-size: 14px;
}

.contact-email-panel {
  background: #14243b;
  color: white;
  padding: 38px;
  border-radius: 7px;
  margin-top: 35px;
}

.contact-email-panel h3 {
  font-size: 22px;
  margin-bottom: 12px;
}

.contact-email-panel p {
  color: #d5deea;
  line-height: 1.8;
  font-size: 14px;
}

.contact-email-status {
  display: inline-block;
  margin-top: 18px;
  padding: 10px 15px;
  border: 1px solid rgba(216,182,109,.5);
  color: #e5c987;
  border-radius: 4px;
  font-size: 12px;
}

.contact-footer {
  background: #0b1728;
  color: #b9c4d2;
  padding: 28px 0;
  text-align: center;
  font-size: 12px;
  line-height: 1.8;
}

@media(max-width:700px) {
  .contact-nav-inner {
    align-items: flex-start;
    flex-direction: column;
  }

  .contact-nav a {
    margin: 0 18px 0 0;
  }

  .contact-hero {
    padding: 60px 0;
  }

  .contact-grid,
  .contact-steps {
    grid-template-columns: 1fr;
  }

  .contact-section {
    padding: 48px 0;
  }

  .contact-email-panel {
    padding: 25px;
  }
}
</style>

<div class="contact-page">

  <header class="contact-nav">
    <div class="contact-container contact-nav-inner">
      <div class="contact-brand">
        GLOBAL SHIPMENT
        <span>LOGISTICS & SECURE STORAGE</span>
      </div>

      <nav>
        <a href="./">Home</a>
        <a href="./#home-services">Our Services</a>
        <a href="./tracking.html">Track Record</a>
      </nav>
    </div>
  </header>

  <section class="contact-hero">
    <div class="contact-container">
      <div class="contact-eyebrow">CUSTOMER SUPPORT & ENQUIRIES</div>
      <h1>We're Here to Help You.</h1>
      <p>
        Whether you need assistance with a shipment or want to learn
        more about storing valuable assets with us, this is where
        your enquiry begins.
      </p>
    </div>
  </section>

  <section class="contact-section">
    <div class="contact-container">
      <h2>Get in Touch With Our Team</h2>
      <p class="contact-intro">
        We believe in clear communication and professional customer
        support. Customers can contact our team for information about
        shipment services, secure storage arrangements, account
        enquiries and general assistance.
      </p>

      <div class="contact-grid">

        <div class="contact-card">
          <div class="contact-icon">✉</div>
          <h3>General Enquiries</h3>
          <p>
            Contact our team for questions about our services,
            shipment coordination, tracking records or other
            company-related enquiries.
          </p>
        </div>

        <div class="contact-card">
          <div class="contact-icon">◆</div>
          <h3>Secure Storage Enquiries</h3>
          <p>
            Interested in storing gold, precious metals, gemstones
            or other valuable assets? Contact us to discuss your
            storage requirements and learn about the process.
          </p>
        </div>

      </div>

      <div class="contact-notice">
        Our official customer support email address will be published
        here once our company contact details have been finalized.
      </div>
    </div>
  </section>

  <section class="contact-section" style="background:#edf1f6;">
    <div class="contact-container">
      <h2>How to Store Your Valuables With Us</h2>
      <p class="contact-intro">
        If you are considering placing valuable assets in secure
        storage, you can begin by sending our team an enquiry.
        The following steps explain how the process begins.
      </p>

      <div class="contact-steps">

        <div class="contact-step">
          <div class="contact-step-number">01</div>
          <h3>Send an Enquiry</h3>
          <p>
            Email our team when the official customer support
            address becomes available. Tell us that you are
            interested in secure asset storage.
          </p>
        </div>

        <div class="contact-step">
          <div class="contact-step-number">02</div>
          <h3>Discuss Your Requirements</h3>
          <p>
            Provide general information about the type of assets
            you intend to store, your expected storage period
            and any questions you may have.
          </p>
        </div>

        <div class="contact-step">
          <div class="contact-step-number">03</div>
          <h3>Receive Further Guidance</h3>
          <p>
            Our team will explain the applicable requirements,
            available arrangements, fees and next steps for
            proceeding with a storage request.
          </p>
        </div>

      </div>
    </div>
  </section>

  <section class="contact-section">
    <div class="contact-container">
      <h2>What Should You Include in Your Enquiry?</h2>
      <p class="contact-intro">
        To help us understand your request, we recommend including:
      </p>

      <div class="contact-card" style="margin-top:25px;">
        <p>• Your full name and preferred contact details</p>
        <p>• The type of valuables you wish to store</p>
        <p>• The approximate storage period you have in mind</p>
        <p>• Your general questions or special requirements</p>
        <p>
          For your security, do not send passwords, banking
          credentials or unnecessary sensitive information.
        </p>
      </div>

      <div class="contact-email-panel">
        <h3>Customer Support Email</h3>
        <p>
          Our official email contact is currently being finalized.
          This page will be updated with the correct address so
          customers can contact our team directly.
        </p>
        <div class="contact-email-status">
          OFFICIAL EMAIL ADDRESS COMING SOON
        </div>
      </div>
    </div>
  </section>

  <footer class="contact-footer">
    <div class="contact-container">
      <strong>GLOBAL SHIPMENT</strong><br>
      International Logistics & Secure Asset Storage<br><br>
      Professional Management. Clear Records. Greater Confidence.
    </div>
  </footer>

</div>
`;
