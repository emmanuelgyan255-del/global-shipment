
import './style.css';
import { supabase } from './supabase.js';

const app = document.getElementById('app');

const params = new URLSearchParams(window.location.search);
const trackingNumber = params.get('number')?.trim();

function escapeHTML(value) {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
      }[char])
  );
}

function formatDate(value) {
  if (!value) return 'Not available';

  return new Date(value).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

let leafletPromise;

function loadLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (leafletPromise) return leafletPromise;

  leafletPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('#leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.onload = () => resolve(window.L);
    script.onerror = () => reject(new Error('Map library could not load.'));
    document.head.appendChild(script);
  });

  return leafletPromise;
}

async function geocodeLocation(location) {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(
      location
    )}`
  );

  if (!response.ok) throw new Error('Location lookup failed.');

  const results = await response.json();

  if (!results.length) return null;

  return [Number(results[0].lat), Number(results[0].lon)];
}

async function renderShipmentMap(data, updates) {
  const mapStatus = document.getElementById('mapStatus');

  try {
    const L = await loadLeaflet();

    const map = L.map('shipmentMap', {
      scrollWheelZoom: false,
    }).setView([25, 10], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const checkpoints = [
      { label: 'Origin', location: data.origin },
      ...updates.map((update) => ({
        label: update.title,
        location: update.location,
      })),
      { label: 'Destination', location: data.destination },
    ].filter((point) => point.location);

    const coordinates = [];

    for (let i = 0; i < checkpoints.length; i++) {
      const point = checkpoints[i];

      if (i > 0) {
        await new Promise((resolve) => setTimeout(resolve, 1100));
      }

      const position = await geocodeLocation(point.location);

      if (!position) continue;

      coordinates.push(position);

      const marker = L.circleMarker(position, {
        radius: 8,
        color: '#ffffff',
        weight: 3,
        fillColor:
          i === 0
            ? '#16875d'
            : i === checkpoints.length - 1
            ? '#c49a45'
            : '#2676c8',
        fillOpacity: 1,
      }).addTo(map);

      marker.bindPopup(
        `<strong>${escapeHTML(point.label)}</strong><br>${escapeHTML(
          point.location
        )}`
      );
    }

    if (coordinates.length >= 2) {
      L.polyline(coordinates, {
        color: '#16875d',
        weight: 4,
        opacity: 0.85,
        dashArray: '9, 9',
      }).addTo(map);

      map.fitBounds(coordinates, {
        padding: [40, 40],
        maxZoom: 5,
      });
    } else if (coordinates.length === 1) {
      map.setView(coordinates[0], 5);
    }

    setTimeout(() => map.invalidateSize(), 200);

    if (mapStatus) {
      mapStatus.textContent =
        coordinates.length >= 2
          ? 'Origin, destination and recorded checkpoints displayed.'
          : 'Some shipment locations could not be identified.';
    }
  } catch (error) {
    console.error('Shipment map error:', error);

    if (mapStatus) {
      mapStatus.textContent =
        'The map could not load. Please refresh the page.';
    }
  }
}

function showMessage(message) {
  app.innerHTML = `
    <div style="max-width:700px;margin:100px auto;padding:30px;text-align:center;">
      <h2>${escapeHTML(message)}</h2>
      <p style="margin-top:15px;">
        <a href="index.html">Return to homepage</a>
      </p>
    </div>
  `;
}

function renderStorage(data) {
  const items = Array.isArray(data.items) ? data.items : [];
  const updates = Array.isArray(data.updates)
    ? [...data.updates].reverse()
    : [];

  const currency = data.currency || 'USD';

  const money = (amount) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(Number(amount || 0));

  const dateOnly = (value) => {
    if (!value) return 'Not available';

    return new Date(value + 'T00:00:00').toLocaleDateString(undefined, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const status = data.status || 'In Storage';
  const totalFee = Number(data.storage_fee || 0);
  const amountPaid = Number(data.amount_paid || 0);

  const paymentProgress =
    totalFee > 0 ? Math.min((amountPaid / totalFee) * 100, 100) : 0;

  app.innerHTML = `
    <style>
      .storage-page {
        min-height:100vh;
        background:#f3f5f8;
        color:#172337;
        padding-bottom:50px;
        font-family:Arial,sans-serif;
      }

      .storage-header {
        background:#101b2c;
        color:white;
        padding:22px 6%;
        border-bottom:3px solid #c8a45d;
      }

      .storage-header-inner {
        max-width:1120px;
        margin:auto;
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:15px;
      }

      .storage-brand {
        display:flex;
        align-items:center;
        gap:13px;
      }

      .storage-brand-symbol {
        width:43px;
        height:43px;
        display:grid;
        place-items:center;
        border:1px solid #c8a45d;
        color:#d8b66d;
        border-radius:8px;
        font-size:21px;
      }

      .storage-brand strong {
        display:block;
        font-size:16px;
        letter-spacing:1.5px;
      }

      .storage-brand small {
        display:block;
        color:#c8a45d;
        font-size:9px;
        letter-spacing:2px;
        margin-top:5px;
      }

      .storage-home {
        color:#e0e5ec;
        text-decoration:none;
        font-size:13px;
      }

      .storage-container {
        max-width:1120px;
        margin:38px auto;
        padding:0 22px;
      }

      .storage-heading {
        margin-bottom:25px;
      }

      .storage-eyebrow {
        color:#a47b35;
        font-size:11px;
        font-weight:bold;
        letter-spacing:2px;
      }

      .storage-heading h1 {
        color:#14243a;
        font-size:30px;
        margin:10px 0 8px;
      }

      .storage-heading p {
        color:#788496;
        font-size:14px;
        line-height:1.6;
      }

      .storage-overview {
        display:grid;
        grid-template-columns:1.2fr .8fr;
        gap:20px;
        margin-bottom:20px;
      }

      .storage-card {
        background:white;
        padding:25px;
        border-radius:11px;
        border:1px solid #e6eaf0;
        box-shadow:0 4px 18px rgba(15,30,50,.045);
        margin-bottom:20px;
      }

      .storage-main-card {
        background:linear-gradient(125deg,#14243a,#203b59);
        color:white;
        border:0;
        position:relative;
        overflow:hidden;
      }

      .storage-main-card:after {
        content:'◆';
        position:absolute;
        right:25px;
        top:20px;
        font-size:100px;
        color:rgba(255,255,255,.045);
      }

      .storage-main-card small {
        color:#c8a45d;
        font-size:10px;
        font-weight:bold;
        letter-spacing:2px;
      }

      .storage-number {
        color:white;
        font-size:25px;
        font-weight:bold;
        letter-spacing:1px;
        overflow-wrap:anywhere;
        margin-top:12px;
        position:relative;
        z-index:1;
      }

      .storage-status {
        display: inline-block;
        background: rgba(216,182,109,.16);
        color: #f0d28e;
        border: 1px solid rgba(216,182,109,.45);
        padding: 9px 15px;
        border-radius: 30px;
        margin-top: 20px;
        font-size: 12px;
        font-weight: bold;
      }

      .storage-status.stored,
      .storage-status.in-storage {
        background: rgba(34,197,94,.15);
        color: #86efac;
        border-color: rgba(34,197,94,.4);
      }

      .storage-status.processing {
        background: rgba(59,130,246,.15);
        color: #93c5fd;
        border-color: rgba(59,130,246,.4);
      }

      .storage-status.pending-collection {
        background: rgba(216,182,109,.16);
        color: #f0d28e;
        border-color: rgba(216,182,109,.45);
      }

      .storage-status.collected {
        background: rgba(148,163,184,.15);
        color: #cbd5e1;
        border-color: rgba(148,163,184,.4);
      }

      .storage-print-button {
        display: inline-block;
        margin-top: 20px;
        padding: 12px 20px;
        background: #d8b66d;
        color: #101b2c;
        border: none;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: .5px;
        cursor: pointer;
        transition: .2s ease;
      }

      .storage-print-button:hover {
        background: #edcf8e;
      }

      @media print {
        body {
          background: white !important;
        }

        .storage-header,
        .storage-print-button,
        .storage-footer {
          display: none !important;
        }

        .storage-page {
          background: white !important;
        }

        .storage-card {
          box-shadow: none !important;
          border: 1px solid #ddd !important;
          break-inside: avoid;
        }

        .storage-container {
          max-width: 100% !important;
          margin: 0 !important;
          padding: 10px !important;
        }
      }

      .storage-main-caption {
        color:#c6d0dc;
        font-size:12px;
        margin-top:22px;
        line-height:1.6;
      }

      .storage-details h2,
      .storage-card h2 {
        color:#14243a;
        font-size:18px;
        margin:0 0 20px;
      }

      .storage-detail-row {
        display:flex;
        justify-content:space-between;
        gap:15px;
        padding:15px 0;
        border-bottom:1px solid #edf0f3;
      }

      .storage-detail-row:last-child {
        border-bottom:0;
      }

      .storage-detail-row span {
        color:#788496;
        font-size:13px;
      }

      .storage-detail-row strong {
        color:#20334b;
        font-size:13px;
        text-align:right;
      }

      .storage-payment-grid {
        display:grid;
        grid-template-columns:repeat(3,1fr);
        gap:13px;
      }

      .storage-payment-box {
        background:#f7f8fa;
        border:1px solid #edf0f3;
        padding:18px;
        border-radius:8px;
      }

      .storage-payment-box span {
        display:block;
        color:#788496;
        font-size:12px;
        margin-bottom:12px;
      }

      .storage-payment-box strong {
        color:#172b43;
        font-size:19px;
        overflow-wrap:anywhere;
      }

      .storage-payment-box.owing {
        background:#fff8ed;
        border-color:#f0dfc0;
      }

      .storage-payment-box.owing strong {
        color:#a56c18;
      }

      .storage-billing {
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:15px;
        margin-top:20px;
        padding-top:18px;
        border-top:1px solid #edf0f3;
      }

      .storage-billing span {
        display:block;
        color:#788496;
        font-size:12px;
        margin-bottom:7px;
      }

      .storage-billing strong {
        color:#20334b;
        font-size:13px;
      }

      .storage-item {
        display:flex;
        justify-content:space-between;
        gap:15px;
        padding:18px 0;
        border-bottom:1px solid #edf0f3;
      }

      .storage-item:last-child {
        border-bottom:0;
        padding-bottom:0;
      }

      .storage-item h3 {
        color:#20334b;
        font-size:15px;
        margin:0 0 8px;
      }

      .storage-item p {
        color:#788496;
        font-size:13px;
        line-height:1.6;
        margin:4px 0;
      }

      .storage-quantity {
        background:#f2f4f7;
        color:#536276;
        border-radius:6px;
        padding:8px 11px;
        height:fit-content;
        white-space:nowrap;
        font-size:12px;
        font-weight:bold;
      }

      .storage-timeline {
        margin:25px 0 0 8px;
        border-left:2px solid #e5e9ee;
        padding-left:25px;
      }

      .storage-update {
        position:relative;
        padding-bottom:28px;
      }

      .storage-update:last-child {
        padding-bottom:0;
      }

      .storage-update:before {
        content:'';
        position:absolute;
        left:-32px;
        top:3px;
        width:12px;
        height:12px;
        border-radius:50%;
        background:#c8a45d;
        border:3px solid #f7f2e8;
      }

      .storage-update h3 {
        color:#20334b;
        font-size:15px;
        margin:0 0 8px;
      }

      .storage-update p {
        color:#788496;
        font-size:13px;
        line-height:1.6;
        margin:5px 0;
      }

      .storage-update time {
        display:block;
        color:#a0a9b5;
        font-size:12px;
        margin-top:9px;
      }

      .storage-empty {
        color:#8793a2;
        font-size:13px;
        padding:12px 0;
      }

      .storage-footer {
        text-align:center;
        color:#929dab;
        font-size:12px;
        padding:25px;
      }

      @media(max-width:750px) {
        .storage-overview {
          grid-template-columns:1fr;
        }

        .storage-payment-grid {
          grid-template-columns:1fr;
        }

        .storage-payment-box {
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:10px;
        }

        .storage-payment-box span {
          margin:0;
        }
      }

      @media(max-width:520px) {
        .storage-header {
          padding:17px 5%;
        }

        .storage-brand strong {
          font-size:12px;
        }

        .storage-brand small {
          font-size:8px;
          letter-spacing:1px;
        }

        .storage-home {
          font-size:12px;
        }

        .storage-container {
          margin:27px auto;
          padding:0 15px;
        }

        .storage-heading h1 {
          font-size:25px;
        }

        .storage-card {
          padding:19px;
        }

        .storage-number {
          font-size:20px;
        }

        .storage-billing {
          grid-template-columns:1fr;
        }

        .storage-detail-row {
          flex-direction:column;
          gap:7px;
        }

        .storage-detail-row strong {
          text-align:left;
        }
      }
    </style>

    <div class="storage-page">
      <header class="storage-header">
        <div class="storage-header-inner">
          <div class="storage-brand">
            <div class="storage-brand-symbol">◆</div>
            <div>
              <strong>SECURE STORAGE VAULT</strong>
              <small>PROTECTION · STORAGE · TRACKING</small>
            </div>
          </div>
          <a href="index.html" class="storage-home">Home</a>
        </div>
      </header>

      <main class="storage-container">
        <div class="storage-heading">
          <div class="storage-eyebrow">CUSTOMER TRACKING PORTAL</div>
          <h1>Storage Overview</h1>
          <p>View the status of your stored assets, payment information and storage activity.</p>
        </div>

        <div class="storage-overview">
          <section class="storage-card storage-main-card">
            <small>YOUR STORAGE REFERENCE</small>
            <div class="storage-number">
              ${escapeHTML(data.tracking_number)}
            </div>
            <div class="storage-status ${status
              .toLowerCase()
              .replace(/\s+/g, '-')}">
  ${escapeHTML(status)}
</div>
            <p class="storage-main-caption">
              Keep this tracking reference safe. You can use it to access your storage information.
            </p>
            <button
  type="button"
  class="storage-print-button"
  onclick="window.print()"
>
  PRINT / SAVE AS PDF
</button>
          </section>

          <section class="storage-card storage-details">
            <h2>Storage Details</h2>

            <div class="storage-detail-row">
              <span>Current status</span>
              <strong>${escapeHTML(status)}</strong>
            </div>

            <div class="storage-detail-row">
              <span>Date received</span>
              <strong>${escapeHTML(formatDate(data.received_at))}</strong>
            </div>

            <div class="storage-detail-row">
              <span>Expected collection</span>
              <strong>${escapeHTML(
                dateOnly(data.expected_collection_date)
              )}</strong>
            </div>

            <div class="storage-detail-row">
              <span>Depositor's Name</span>
              <strong>${escapeHTML(data.depositor_name || 'Not provided')}</strong>
            </div>

            <div class="storage-detail-row">
              <span>Item Weight</span>
              <strong>${
                data.item_weight == null
                  ? 'Not provided'
                  : escapeHTML(data.item_weight) + ' kg'
              }</strong>
            </div>

            <div class="storage-detail-row">
              <span>Purpose of Storage</span>
              <strong>${escapeHTML(data.storage_purpose || 'Not provided')}</strong>
            </div>
          </section>
        </div>

        <section class="storage-card">
        <h2>Payment Overview</h2>

<div class="storage-payment-grid">
  <div class="storage-payment-box">
    <span>Total Storage Fee</span>
    <strong>${money(data.storage_fee)}</strong>
  </div>

  <div class="storage-payment-box">
    <span>Amount Paid</span>
    <strong>${money(data.amount_paid)}</strong>
  </div>

  <div class="storage-payment-box owing">
    <span>Amount Owing</span>
    <strong>${money(data.amount_owing)}</strong>
  </div>
</div>

<div class="storage-progress-section">
  <div class="storage-progress-heading">
    <strong>Payment Progress</strong>
    <span>${Math.round(paymentProgress)}% paid</span>
  </div>

  <div class="storage-progress-track">
    <div
      class="storage-progress-fill"
      style="width:${paymentProgress}%"
    ></div>
  </div>
</div>

          <div class="storage-billing">
            <div>
              <span>Billing Arrangement</span>
              <strong>${escapeHTML(data.billing_cycle || 'One-time')}</strong>
            </div>

            <div>
              <span>Payment Due Date</span>
              <strong>${escapeHTML(dateOnly(data.payment_due_date))}</strong>
            </div>
          </div>
        </section>

        <section class="storage-card">
          <h2>Registered Assets</h2>

          ${
            items.length
              ? items
                  .map(
                    (item) => `
                  <div class="storage-item">
                    <div>
                      <h3>${escapeHTML(item.item_name)}</h3>
                      ${
                        item.description
                          ? `<p>${escapeHTML(item.description)}</p>`
                          : ''
                      }
                    </div>
                    <div class="storage-quantity">
                      Qty: ${escapeHTML(item.quantity)}
                    </div>
                  </div>
                `
                  )
                  .join('')
              : '<p class="storage-empty">No assets have been registered.</p>'
          }
        </section>

        <section class="storage-card">
          <h2>Storage Activity</h2>
          <p style="color:#8793a2;font-size:13px;margin-top:-10px;">
            Updates and recorded activity relating to your stored assets.
          </p>

          ${
            updates.length
              ? `<div class="storage-timeline">
                  ${updates
                    .map(
                      (update) => `
                    <div class="storage-update">
                      <h3>${escapeHTML(update.title)}</h3>
                      <p>${escapeHTML(update.location || '')}</p>
                      ${
                        update.description
                          ? `<p>${escapeHTML(update.description)}</p>`
                          : ''
                      }
                      <time>${escapeHTML(formatDate(update.created_at))}</time>
                    </div>
                  `
                    )
                    .join('')}
                </div>`
              : '<p class="storage-empty">No storage activity has been recorded yet.</p>'
          }
        </section>
      </main>

      <footer class="storage-footer">
        © ${new Date().getFullYear()} Secure Storage Vault. All rights reserved.
      </footer>
    </div>
  `;
}

async function loadShipment() {
  if (!trackingNumber) {
    showMessage('Please enter a tracking number.');
    return;
  }

  app.innerHTML = `
    <div style="max-width:700px;margin:100px auto;text-align:center;padding:30px;">
      <h2>Searching for your shipment...</h2>
      <p>Please wait.</p>
    </div>
  `;

  const { data, error } = await supabase.rpc('get_public_shipment', {
    p_tracking_number: trackingNumber,
  });

  if (error) {
    console.error('Tracking error:', error);
    showMessage(
      'Unable to retrieve shipment information. Please try again later.'
    );
    return;
  }

  if (!data) {
    const { data: storageData, error: storageError } = await supabase.rpc(
      'get_public_storage',
      {
        p_tracking_number: trackingNumber,
      }
    );

    if (storageError) {
      console.error('Storage tracking error:', storageError);
      showMessage(
        'Unable to retrieve tracking information. Please try again later.'
      );
      return;
    }

    if (!storageData) {
      showMessage(
        'No shipment or storage record was found with that tracking number.'
      );
      return;
    }

    renderStorage(storageData);
    return;
  }

  const updates = Array.isArray(data.updates)
    ? [...data.updates].reverse()
    : [];
  const totalFee = Number(data.storage_fee || 0);
  const amountPaid = Number(data.amount_paid || 0);

  const paymentProgress =
    totalFee > 0 ? Math.min((amountPaid / totalFee) * 100, 100) : 0;

  const statusText = String(data.status || '').toLowerCase();

  app.innerHTML = `
    <style>
      .tracking-page {
        min-height: 100vh;
        background: #f3f6f8;
        padding-bottom: 60px;
      }

      .tracking-header {
        background: #101d32;
        color: white;
        padding: 22px 6%;
      }

      .tracking-header a {
        color: white;
        text-decoration: none;
        font-size: 20px;
        font-weight: 700;
      }

      .tracking-container {
        max-width: 1000px;
        margin: 45px auto;
        padding: 0 20px;
      }

      .tracking-title {
        margin-bottom: 25px;
      }

      .tracking-title h1 {
        color: #101d32;
        font-size: 30px;
        margin-bottom: 8px;
      }

      .tracking-overview {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 22px;
        align-items: stretch;
        margin-bottom: 22px;
      }

      .tracking-overview .tracking-card {
        margin-bottom: 0;
      }

      .shipment-map-card {
        min-width: 0;
      }

      #shipmentMap {
        width: 100%;
        height: 340px;
        margin-top: 20px;
        border-radius: 10px;
        background: #e8edf1;
        z-index: 1;
      }

      .map-caption {
        color: #7b8794;
        font-size: 13px;
        line-height: 1.6;
        margin-top: 12px;
      }

      @media(max-width:850px) {
        .tracking-overview {
          grid-template-columns: 1fr;
        }

        #shipmentMap {
          height: 320px;
        }
      }

      .tracking-card {
        background: white;
        border-radius: 12px;
        padding: 28px;
        margin-bottom: 22px;
        box-shadow: 0 5px 20px rgba(0,0,0,.05);
      }

      .tracking-number {
        color: #16875d;
        font-weight: 700;
        font-size: 18px;
        overflow-wrap: anywhere;
      }

      .shipment-status {
        display: inline-block;
        margin-top: 12px;
        padding: 9px 15px;
        border-radius: 20px;
        background: #e6f5ed;
        color: #16875d;
        font-weight: 700;
      }

      .shipment-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 25px;
        margin-top: 25px;
      }

      .shipment-field small {
        display: block;
        color: #7b8794;
        margin-bottom: 7px;
      }

      .shipment-field strong {
        color: #182b43;
        overflow-wrap: anywhere;
      }

      .timeline {
        margin-top: 25px;
        border-left: 2px solid #dce5e9;
        padding-left: 25px;
      }

      .timeline-item {
        position: relative;
        padding-bottom: 30px;
      }

      .timeline-item:last-child {
        padding-bottom: 0;
      }

      .timeline-item:before {
        content: '';
        position: absolute;
        left: -33px;
        top: 4px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #16875d;
        border: 3px solid #e5f5ed;
      }

      .timeline-item h3 {
        color: #172b43;
        font-size: 17px;
        margin-bottom: 6px;
      }

      .timeline-location {
        color: #16875d;
        font-weight: 600;
        margin-bottom: 7px;
      }

      .timeline-item p {
        color: #657384;
        line-height: 1.6;
      }

      .timeline-date {
        display: block;
        color: #929eaa;
        font-size: 13px;
        margin-top: 8px;
      }

      .tracking-footer {
        text-align: center;
        color: #87919d;
        padding: 25px;
      }

      @media(max-width:600px) {
        .shipment-grid {
          grid-template-columns: 1fr;
          gap: 18px;
        }

        .tracking-card {
          padding: 20px;
        }

        .tracking-title h1 {
          font-size: 25px;
        }
      }
    </style>

    <div class="tracking-page">
      <header class="tracking-header">
        <a href="index.html">GLOBAL SHIPMENT</a>
      </header>

      <main class="tracking-container">
        <div class="tracking-title">
          <h1>Shipment Tracking</h1>
          <p>View the latest recorded information about your shipment.</p>
        </div>

        <div class="tracking-overview">

          <section class="tracking-card">
            <small>TRACKING NUMBER</small>
            <div class="tracking-number">
              ${escapeHTML(data.tracking_number)}
            </div>

            <div class="shipment-status">
              ${escapeHTML(data.status)}
            </div>

            <div class="shipment-grid">
              <div class="shipment-field">
                <small>Shipment</small>
                <strong>${escapeHTML(data.item_name)}</strong>
              </div>

              <div class="shipment-field">
                <small>Weight</small>
                <strong>${
                  data.weight == null
                    ? 'Not provided'
                    : escapeHTML(data.weight) + ' kg'
                }</strong>
              </div>

              <div class="shipment-field">
                <small>Origin</small>
                <strong>${escapeHTML(data.origin)}</strong>
              </div>

              <div class="shipment-field">
                <small>Destination</small>
                <strong>${escapeHTML(data.destination)}</strong>
              </div>

              <div class="shipment-field">
                <small>Estimated delivery</small>
                <strong>${
                  data.estimated_delivery
                    ? escapeHTML(
                        new Date(
                          data.estimated_delivery + 'T00:00:00'
                        ).toLocaleDateString()
                      )
                    : 'Not available'
                }</strong>
              </div>

              <div class="shipment-field">
                <small>Shipment registered</small>
                <strong>${escapeHTML(formatDate(data.created_at))}</strong>
              </div>
            </div>
          </section>

          <section class="tracking-card shipment-map-card">
            <h2>Shipment Route</h2>
            <p style="color:#7b8794;margin-top:8px;">
              Follow the recorded journey across the world.
            </p>

            <div id="shipmentMap"></div>

            <p id="mapStatus" class="map-caption">
              Preparing shipment map...
            </p>
          </section>

        </div>

        <section class="tracking-card">
          <h2>Shipment Journey</h2>
          <p style="color:#7b8794;margin-top:8px;">
            Recorded shipment checkpoints and updates.
          </p>

          ${
            updates.length
              ? `<div class="timeline">
                  ${updates
                    .map(
                      (update) => `
                    <div class="timeline-item">
                      <h3>${escapeHTML(update.title)}</h3>
                      <div class="timeline-location">
                        ${escapeHTML(update.location)}
                      </div>
                      <p>${escapeHTML(update.description || '')}</p>
                      <span class="timeline-date">
                        ${escapeHTML(formatDate(update.created_at))}
                      </span>
                    </div>
                  `
                    )
                    .join('')}
                </div>`
              : '<p style="margin-top:25px;color:#7b8794;">No shipment updates have been recorded yet.</p>'
          }
        </section>
      </main>

      <footer class="tracking-footer">
        © ${new Date().getFullYear()} Global Shipment. All rights reserved.
      </footer>
    </div>
    `;

  renderShipmentMap(data, updates);
}

loadShipment();
