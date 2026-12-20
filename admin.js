
import './style.css';
import { supabase } from './supabase.js';

const app = document.getElementById('app');

let shipments = [];
let storageRecords = [];

const facilityImage =
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85';

const storagePurposes = [
  'Safekeeping',
  'Long-term storage',
  'Temporary storage pending collection',
];

function addStyles() {
  if (document.getElementById('vaultAdminStyles')) return;

  const style = document.createElement('style');
  style.id = 'vaultAdminStyles';

  style.textContent = `
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; background: #f4f5f7; color: #172337; }
    button, input, select, textarea { font: inherit; }
    button { cursor: pointer; }
    .vault-header {
      background: #101b2c; color: white; padding: 19px 5%;
      display: flex; align-items: center; justify-content: space-between;
      gap: 15px; flex-wrap: wrap;
    }
    .vault-brand { display:flex; align-items:center; gap:12px; }
    .vault-symbol {
      width:42px; height:42px; border:1px solid #c8a45d; color:#d7b66f;
      display:grid; place-items:center; border-radius:9px; font-size:22px;
    }
    .vault-brand h2 { margin:0; font-size:17px; letter-spacing:2px; }
    .vault-brand small { display:block; color:#c8a45d; font-size:9px; letter-spacing:3px; margin-top:5px; }
    .vault-logout {
      padding:10px 18px; border:1px solid #687487; background:transparent;
      color:white; border-radius:5px;
    }
    .vault-main { max-width:1400px; margin:auto; padding:30px 5%; }
    .vault-hero {
      min-height:245px; border-radius:12px; overflow:hidden; position:relative;
      display:flex; align-items:center; padding:35px;
      background:linear-gradient(90deg,rgba(10,21,36,.96),rgba(10,21,36,.72),rgba(10,21,36,.2)),
      url('${facilityImage}') center 48%/cover;
      color:white; margin-bottom:28px;
    }
    .vault-hero-content { max-width:600px; position:relative; z-index:1; }
    .vault-eyebrow { color:#d8b66d; font-size:11px; letter-spacing:3px; font-weight:bold; }
    .vault-hero h1 { font-size:clamp(28px,4vw,42px); margin:13px 0; }
    .vault-hero p { color:#d5dbe4; line-height:1.7; max-width:530px; margin:0; }
    .vault-stats {
      display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
      gap:16px; margin-bottom:28px;
    }
    .vault-card {
      background:white; padding:22px; border-radius:9px;
      border:1px solid #e8eaf0; box-shadow:0 3px 12px rgba(15,30,50,.035);
    }
    .vault-card-label { color:#788496; font-size:12px; }
    .vault-card-value { font-size:30px; font-weight:bold; margin-top:12px; color:#14243a; }
    .vault-section {
      background:white; padding:25px; border-radius:10px;
      border:1px solid #e8eaf0; margin-bottom:24px;
      box-shadow:0 3px 12px rgba(15,30,50,.035);
    }
    .vault-section h2 { font-size:19px; margin:0 0 8px; color:#14243a; }
    .vault-muted { color:#788496; font-size:13px; line-height:1.6; }
    .vault-form {
      display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr));
      gap:15px; margin-top:22px;
    }
    .vault-form label, #storageEditForm label {
      display:block; font-size:13px; color:#344256;
    }
    .vault-input {
      width:100%; padding:13px; border:1px solid #dce1e8;
      border-radius:6px; background:#fff; color:#172337;
      margin-top:7px;
    }
    .vault-input:focus { outline:2px solid #d7b66f; border-color:#c8a45d; }
    .vault-primary {
      background:#14243a; color:white; border:0; padding:14px 18px;
      border-radius:6px; font-weight:bold;
    }
    .vault-primary:hover { background:#233c5c; }
    .vault-gold { color:#c8a45d; }
    .vault-table-wrap { overflow-x:auto; margin-top:18px; }
    .vault-table { width:100%; border-collapse:collapse; min-width:950px; }
    .vault-table th { background:#f4f6f8; color:#687487; font-size:11px; text-transform:uppercase; letter-spacing:.7px; text-align:left; }
    .vault-table th, .vault-table td { padding:15px 12px; border-bottom:1px solid #edf0f3; }
    .vault-table td { font-size:13px; }
    .vault-manage {
      background:#f4ead5; color:#76551c; border:0;
      padding:8px 12px; border-radius:5px; font-weight:bold;
    }
    .vault-storage {
      display:grid; grid-template-columns:1.1fr .9fr; gap:22px;
      align-items:stretch;
    }
    .vault-storage-image {
      min-height:230px; border-radius:9px;
      background:url('${facilityImage}') center/cover;
    }
    .vault-storage-copy { padding:12px 0; }
    .vault-storage-copy h3 { font-size:23px; margin:12px 0; }
    .vault-login {
      min-height:100vh; display:grid; grid-template-columns:1fr 1fr;
      background:#101b2c;
    }
    .vault-login-image {
      background:linear-gradient(rgba(10,20,35,.35),rgba(10,20,35,.7)),
      url('${facilityImage}') center/cover;
      min-height:100vh;
    }
    .vault-login-side { display:grid; place-items:center; padding:25px; }
    .vault-login-box {
      width:100%; max-width:410px; background:white;
      padding:38px; border-radius:12px;
    }
    .vault-login-box h1 { font-size:23px; color:#14243a; margin:0 0 8px; }
    .vault-login-box label { display:block; font-size:13px; margin:20px 0 8px; }
    .vault-login-box button { width:100%; margin-top:22px; }
    .vault-message { margin-top:15px; font-size:13px; }
    @media(max-width:750px) {
      .vault-login { grid-template-columns:1fr; }
      .vault-login-image { display:none; }
      .vault-login-side { min-height:100vh; }
      .vault-hero { padding:25px; min-height:260px; }
      .vault-storage { grid-template-columns:1fr; }
      .vault-storage-image { min-height:190px; }
      .vault-main { padding:22px 4%; }
      .vault-section { padding:19px; }
    }
  `;

  document.head.appendChild(style);
}

function renderLogin() {
  app.innerHTML = `
    <div class="vault-login">
      <div class="vault-login-image"></div>
      <div class="vault-login-side">
        <div class="vault-login-box">
          <div class="vault-brand-symbol" style="color:#c8a45d;font-size:25px;margin-bottom:22px">◆</div>
          <h1>SECURE STORAGE VAULT</h1>
          <p class="vault-muted">Administrative access portal</p>

          <form id="loginForm">
            <label>Email Address</label>
            <input id="email" type="email" required
              placeholder="Admin email" class="vault-input">

            <label>Password</label>
            <input id="password" type="password" required
              placeholder="Your password" class="vault-input">

            <button class="vault-primary" type="submit">SIGN IN SECURELY</button>
            <p id="loginMessage" class="vault-message"></p>
          </form>
        </div>
      </div>
    </div>
  `;

  document.getElementById('loginForm').addEventListener('submit', login);
}

async function login(e) {
  e.preventDefault();

  const message = document.getElementById('loginMessage');
  message.textContent = 'Signing in...';

  const { error } = await supabase.auth.signInWithPassword({
    email: document.getElementById('email').value,
    password: document.getElementById('password').value,
  });

  if (error) {
    message.textContent = error.message;
    return;
  }

  checkSession();
}

async function checkSession() {
  const { data, error } = await supabase.auth.getSession();

  if (error || !data.session) {
    renderLogin();
    return;
  }

  renderDashboard();
}

async function renderDashboard() {
  const { data, error } = await supabase
    .from('shipments')
    .select('*')
    .order('created_at', { ascending: false });

  shipments = data || [];

  const { data: storageData } = await supabase
    .from('storage_records')
    .select('*')
    .order('received_at', { ascending: false });

  storageRecords = storageData || [];

  app.innerHTML = `
    <header class="vault-header">
      <div class="vault-brand">
        <div class="vault-symbol">◆</div>
        <div>
          <h2>SECURE STORAGE VAULT</h2>
          <small>PROTECTION · STORAGE · TRACKING</small>
        </div>
      </div>
      <button id="logoutBtn" class="vault-logout">Log Out</button>
    </header>

    <main class="vault-main">
      <section class="vault-hero">
        <div class="vault-hero-content">
          <div class="vault-eyebrow">SECURE ASSET MANAGEMENT</div>
          <h1>Your Command Centre</h1>
          <p>Manage valuable goods, shipments and secure storage operations from one central administrative dashboard.</p>
        </div>
      </section>

      ${
        error ? `<p style="color:#c0392b">${escapeHTML(error.message)}</p>` : ''
      }

      <section class="vault-stats">
        ${statCard('Total Shipments', shipments.length)}
        ${statCard(
          'In Transit',
          shipments.filter((s) => s.status === 'In Transit').length
        )}
        ${statCard(
          'Delivered',
          shipments.filter((s) => s.status === 'Delivered').length
        )}
        ${statCard('Storage Records', storageRecords.length)}
      </section>

      <section class="vault-section">
        <h2>Secure Storage Vault</h2>
        <p class="vault-muted">
          Register customers' assets, manage storage charges and track payments.
        </p>

        <form id="storageForm" class="vault-form">

          <label>
            Customer Full Name
            <input name="customer_name" placeholder="Customer full name" required class="vault-input">
          </label>

          <label>
            Customer Email
            <input name="customer_email" type="email" placeholder="Customer email" class="vault-input">
          </label>

          <label>
            Depositor's Full Name
            <input name="depositor_name" placeholder="Full name of person depositing the item" required class="vault-input">
          </label>

          <label>
            Asset Name
            <input name="item_name" placeholder="e.g. Gold jewellery" required class="vault-input">
          </label>

          <label>
            Item Weight (kg)
            <input name="item_weight" type="number" min="0.001" step="0.001" placeholder="e.g. 2.500" required class="vault-input">
          </label>

          <label>
            Purpose of Storage
            <select name="storage_purpose" class="vault-input" required>
              <option value="">Select purpose</option>
              ${storagePurposes.map((purpose) => `
                <option value="${escapeHTML(purpose)}">${escapeHTML(purpose)}</option>
              `).join('')}
            </select>
          </label>

          <label>
            Quantity
            <input name="quantity" type="number" min="1" placeholder="Quantity" required class="vault-input">
          </label>

          <label>
            Asset Description
            <input name="description" placeholder="Optional description" class="vault-input">
          </label>

          <label>
            Payment Currency
            <select name="currency" class="vault-input" required>
              <option value="USD">USD — US Dollar ($)</option>
              <option value="GBP">GBP — British Pound (£)</option>
              <option value="EUR">EUR — Euro (€)</option>
            </select>
          </label>

          <label>
            Total Storage Fee
            <input name="storage_fee" type="number" min="0" step="0.01" placeholder="Enter total fee" required class="vault-input">
          </label>

          <label>
            Amount Paid
            <input name="amount_paid" type="number" min="0" step="0.01" placeholder="Enter amount paid" value="0" required class="vault-input">
          </label>

          <label>
            Amount Owing
            <input id="storageBalance" type="text" placeholder="Calculated automatically" readonly class="vault-input">
          </label>

          <label>
            Billing Arrangement
            <select name="billing_cycle" class="vault-input">
              <option value="One-time">One-time payment</option>
              <option value="Weekly">Weekly storage</option>
              <option value="Monthly">Monthly storage</option>
            </select>
          </label>

          <label>
            Date Received
            <input name="received_at" type="date" required class="vault-input">
          </label>

          <label>
            Expected Collection Date
            <input name="expected_collection_date" type="date" class="vault-input">
          </label>

          <label>
            Payment Due Date
            <input name="payment_due_date" type="date" class="vault-input">
          </label>

          <button type="submit" class="vault-primary">
            + CREATE STORAGE RECORD
          </button>
        </form>

        <p id="storageMessage" class="vault-message"></p>
        <h3>Registered Storage Records</h3>

        <div class="vault-table-wrap">
          <table class="vault-table">
            <thead>
              <tr>
                <th>Tracking Number</th>
                <th>Customer</th>
                <th>Depositor</th>
                <th>Weight (kg)</th>
                <th>Purpose</th>
                <th>Status</th>
                <th>Storage Fee</th>
                <th>Amount Paid</th>
                <th>Amount Owing</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              ${storageRecords.map((record) => {
                const balance =
                  Number(record.storage_fee || 0) - Number(record.amount_paid || 0);

                const formatMoney = (amount) =>
                  new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: record.currency || 'USD',
                  }).format(amount);

                return `
                  <tr>
                    <td>${escapeHTML(record.tracking_number)}</td>
                    <td>${escapeHTML(record.customer_name)}</td>
                    <td>${escapeHTML(record.depositor_name || '—')}</td>
                    <td>${record.item_weight == null ? '—' : escapeHTML(Number(record.item_weight).toFixed(3))}</td>
                    <td>${escapeHTML(record.storage_purpose || '—')}</td>
                    <td>${escapeHTML(record.status)}</td>
                    <td>${formatMoney(record.storage_fee)}</td>
                    <td>${formatMoney(record.amount_paid)}</td>
                    <td>${formatMoney(balance)}</td>
                    <td>
                      <button
                        type="button"
                        class="vault-primary"
                        onclick="manageStorageRecord('${record.id}')"
                      >
                        MANAGE
                      </button>

                      <button
                        type="button"
                        class="vault-primary"
                        style="background:#b42318;margin-top:6px;"
                        onclick="deleteStorageRecord('${record.id}')"
                      >
                        DELETE
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
              ${
                storageRecords.length === 0
                  ? '<tr><td colspan="10">No storage records have been registered yet.</td></tr>'
                  : ''
              }
            </tbody>
          </table>
        </div>
      </section>

      <section class="vault-section">
        <h2>Create New Shipment</h2>
        <p class="vault-muted">Register goods and generate a tracking reference.</p>

        <form id="shipmentForm" class="vault-form">
          <input name="item_name" placeholder="Item name (e.g. Electronics)" required class="vault-input">
          <input name="origin" placeholder="Origin" required class="vault-input">
          <input name="destination" placeholder="Destination" required class="vault-input">
          <input name="weight" type="number" step="0.01" placeholder="Weight (kg)" required class="vault-input">

          <select name="status" class="vault-input">
            <option value="Registered">Registered</option>
            <option value="In Transit">In Transit</option>
            <option value="Customs Clearance">Customs Clearance</option>
            <option value="Out for Delivery">Out for Delivery</option>
            <option value="Delivered">Delivered</option>
            <option value="On Hold">On Hold</option>
          </select>

          <input name="estimated_delivery" type="date" class="vault-input">

          <button type="submit" class="vault-primary">+ CREATE SHIPMENT</button>
        </form>

        <p id="shipmentMessage" class="vault-message"></p>
      </section>

      <section class="vault-section">
        <h2>Shipment Management</h2>
        <p class="vault-muted">View and manage registered shipments and their tracking updates.</p>

        <div class="vault-table-wrap">
          <table class="vault-table">
            <thead>
              <tr>
                <th>Tracking Number</th>
                <th>Item</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              ${shipments.map((s) => `
                <tr>
                  <td>${escapeHTML(s.tracking_number)}</td>
                  <td>${escapeHTML(s.item_name)}</td>
                  <td>${escapeHTML(s.status)}</td>
                  <td>
                    <button
                      type="button"
                      class="vault-primary"
                      onclick="manageShipment('${s.id}')"
                    >
                      MANAGE
                    </button>

                    <button
                      type="button"
                      class="vault-primary"
                      style="background:#b42318;margin-top:6px;"
                      onclick="deleteShipment('${s.id}')"
                    >
                      DELETE
                    </button>
                  </td>
                </tr>
              `).join('')}
              ${
                shipments.length === 0
                  ? '<tr><td colspan="4">No shipments have been registered yet.</td></tr>'
                  : ''
              }
            </tbody>
          </table>
        </div>
      </section>

      <div id="manageShipment"></div>
    </main>
  `;

  const storageForm = document.getElementById('storageForm');

  const storageFeeInput = storageForm.elements.namedItem('storage_fee');
  const amountPaidInput = storageForm.elements.namedItem('amount_paid');
  const currencyInput = storageForm.elements.namedItem('currency');
  const balanceInput = document.getElementById('storageBalance');

  function updateStorageBalance() {
    const fee = Number(storageFeeInput.value) || 0;
    const paid = Number(amountPaidInput.value) || 0;
    const currency = currencyInput.value;

    if (paid > fee) {
      balanceInput.value = 'Amount exceeds storage fee';
      amountPaidInput.setCustomValidity(
        'Amount paid cannot exceed the total storage fee.'
      );
      return;
    }

    amountPaidInput.setCustomValidity('');

    const balance = fee - paid;

    balanceInput.value = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(balance);
  }

  storageFeeInput.addEventListener('input', updateStorageBalance);
  amountPaidInput.addEventListener('input', updateStorageBalance);
  currencyInput.addEventListener('change', updateStorageBalance);

  updateStorageBalance();

  document
    .getElementById('storageForm')
    .addEventListener('submit', createStorageRecord);

  document.getElementById('logoutBtn').onclick = async () => {
    await supabase.auth.signOut();
    renderLogin();
  };

  document
    .getElementById('shipmentForm')
    .addEventListener('submit', createShipment);

  document.querySelectorAll('.updateBtn').forEach((btn) => {
    btn.onclick = () => manageShipment(btn.dataset.id);
  });
}

window.deleteStorageRecord = async (recordId) => {
  const record = storageRecords.find((item) => item.id === recordId);

  if (!record) {
    showNotification('Storage record not found.', 'error');
    return;
  }

  const confirmed = confirm(
    `Are you sure you want to permanently delete storage record ${record.tracking_number}? This will also delete its registered assets and storage history.`
  );

  if (!confirmed) return;

  const { error: updatesError } = await supabase
    .from('storage_updates')
    .delete()
    .eq('storage_record_id', recordId);

  if (updatesError) {
    showNotification(
      'Could not delete storage history: ' + updatesError.message,
      'error'
    );
    return;
  }

  const { error: itemsError } = await supabase
    .from('storage_items')
    .delete()
    .eq('storage_record_id', recordId);

  if (itemsError) {
    showNotification(
      'Could not delete registered assets: ' + itemsError.message,
      'error'
    );
    return;
  }

  const { error: recordError } = await supabase
    .from('storage_records')
    .delete()
    .eq('id', recordId);

  if (recordError) {
    showNotification(
      'Could not delete storage record: ' + recordError.message,
      'error'
    );
    return;
  }

  showNotification('Storage record deleted successfully.');
  await renderDashboard();
};

window.manageStorageRecord = async (recordId) => {
  const record = storageRecords.find((item) => item.id === recordId);

  if (!record) {
    alert('Storage record not found.');
    return;
  }

  const { data: items, error } = await supabase
    .from('storage_items')
    .select('*')
    .eq('storage_record_id', recordId);

  if (error) {
    alert(error.message);
    return;
  }

  const asset = items[0];

  const modal = document.createElement('div');
  modal.id = 'storageEditModal';

  modal.innerHTML = `
    <div style="position:fixed;inset:0;background:#0009;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:white;padding:28px;border-radius:12px;width:100%;max-width:600px;max-height:90vh;overflow:auto;">
        <h2>Edit Storage Record</h2>
        <p>Tracking Number: <strong>${escapeHTML(record.tracking_number)}</strong></p>

        <form id="storageEditForm">

          <label>Customer Name
            <input name="customer_name" class="vault-input" required value="${escapeHTML(record.customer_name || '')}">
          </label>

          <label>Customer Email
            <input name="customer_email" type="email" class="vault-input" value="${escapeHTML(record.customer_email || '')}">
          </label>

          <label>Depositor's Full Name
            <input name="depositor_name" class="vault-input" required value="${escapeHTML(record.depositor_name || '')}">
          </label>

          <label>Asset Name
            <input name="item_name" class="vault-input" required value="${escapeHTML(asset?.item_name || '')}">
          </label>

          <label>Item Weight (kg)
            <input name="item_weight" type="number" min="0.001" step="0.001" class="vault-input" required value="${record.item_weight == null ? '' : escapeHTML(record.item_weight)}">
          </label>

          <label>Purpose of Storage
            <select name="storage_purpose" class="vault-input" required>
              <option value="">Select purpose</option>
              ${storagePurposes.map((purpose) => `
                <option value="${escapeHTML(purpose)}" ${record.storage_purpose === purpose ? 'selected' : ''}>
                  ${escapeHTML(purpose)}
                </option>
              `).join('')}
            </select>
          </label>

          <label>Quantity
            <input name="quantity" type="number" min="1" class="vault-input" required value="${Number(asset?.quantity || 1)}">
          </label>

          <label>Asset Description
            <input name="description" class="vault-input" value="${escapeHTML(asset?.description || '')}">
          </label>

          <label>Storage Status
            <select name="status" class="vault-input">
              <option value="In Storage" ${record.status === 'In Storage' ? 'selected' : ''}>In Storage</option>
              <option value="Under Inspection" ${record.status === 'Under Inspection' ? 'selected' : ''}>Under Inspection</option>
              <option value="Ready for Collection" ${record.status === 'Ready for Collection' ? 'selected' : ''}>Ready for Collection</option>
              <option value="Collected" ${record.status === 'Collected' ? 'selected' : ''}>Collected</option>
            </select>
          </label>

          <label>Total Storage Fee
            <input name="storage_fee" type="number" min="0" step="0.01" class="vault-input" required value="${Number(record.storage_fee || 0)}">
          </label>

          <label>Amount Paid
            <input name="amount_paid" type="number" min="0" step="0.01" class="vault-input" required value="${Number(record.amount_paid || 0)}">
          </label>

          <label>Currency
            <select name="currency" class="vault-input">
              <option value="USD" ${record.currency === 'USD' ? 'selected' : ''}>USD</option>
              <option value="GBP" ${record.currency === 'GBP' ? 'selected' : ''}>GBP</option>
              <option value="EUR" ${record.currency === 'EUR' ? 'selected' : ''}>EUR</option>
            </select>
          </label>

          <label>Billing Arrangement
            <select name="billing_cycle" class="vault-input">
              <option value="One-time" ${record.billing_cycle === 'One-time' ? 'selected' : ''}>One-time</option>
              <option value="Weekly" ${record.billing_cycle === 'Weekly' ? 'selected' : ''}>Weekly</option>
              <option value="Monthly" ${record.billing_cycle === 'Monthly' ? 'selected' : ''}>Monthly</option>
            </select>
          </label>

          <label>Date Received
            <input name="received_at" type="date" class="vault-input" required value="${record.received_at?.slice(0, 10) || ''}">
          </label>

          <label>Expected Collection Date
            <input name="expected_collection_date" type="date" class="vault-input" value="${record.expected_collection_date?.slice(0, 10) || ''}">
          </label>

          <label>Payment Due Date
            <input name="payment_due_date" type="date" class="vault-input" value="${record.payment_due_date?.slice(0, 10) || ''}">
          </label>

          <button class="vault-primary" type="submit">SAVE CHANGES</button>
          <button type="button" id="closeStorageEdit" class="vault-primary">CLOSE</button>
        </form>

        <p id="storageEditMessage"></p>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById('closeStorageEdit').onclick = () => modal.remove();

  document.getElementById('storageEditForm').onsubmit = async (event) => {
    event.preventDefault();

    const form = event.target;
    const values = new FormData(form);
    const fee = Number(values.get('storage_fee'));
    const paid = Number(values.get('amount_paid'));
    const weight = Number(values.get('item_weight'));
    const message = document.getElementById('storageEditMessage');

    if (paid > fee) {
      message.textContent = 'Amount paid cannot exceed the storage fee.';
      return;
    }

    if (!Number.isFinite(weight) || weight <= 0) {
      message.textContent = 'Please enter a valid item weight greater than zero.';
      return;
    }

    message.textContent = 'Saving changes...';

    const { error: recordError } = await supabase
      .from('storage_records')
      .update({
        customer_name: values.get('customer_name'),
        customer_email: values.get('customer_email') || null,
        depositor_name: values.get('depositor_name'),
        item_weight: weight,
        storage_purpose: values.get('storage_purpose'),
        status: values.get('status'),
        storage_fee: fee,
        amount_paid: paid,
        currency: values.get('currency'),
        billing_cycle: values.get('billing_cycle'),
        received_at: values.get('received_at'),
        expected_collection_date: values.get('expected_collection_date') || null,
        payment_due_date: values.get('payment_due_date') || null,
      })
      .eq('id', recordId);

    if (recordError) {
      message.textContent = recordError.message;
      return;
    }

    if (asset) {
      const { error: itemError } = await supabase
        .from('storage_items')
        .update({
          item_name: values.get('item_name'),
          quantity: Number(values.get('quantity')),
          description: values.get('description') || null,
        })
        .eq('id', asset.id);

      if (itemError) {
        message.textContent = itemError.message;
        return;
      }
    }

    modal.remove();
    await renderDashboard();
    showNotification('Storage record updated successfully.');
  };
};

async function createStorageRecord(event) {
  event.preventDefault();

  const form = event.target;
  const message = document.getElementById('storageMessage');
  const formData = new FormData(form);

  const storageFee = Number(formData.get('storage_fee'));
  const amountPaid = Number(formData.get('amount_paid'));
  const itemWeight = Number(formData.get('item_weight'));

  if (amountPaid > storageFee) {
    message.textContent = 'Amount paid cannot exceed the total storage fee.';
    return;
  }

  if (!Number.isFinite(itemWeight) || itemWeight <= 0) {
    message.textContent = 'Please enter a valid item weight greater than zero.';
    return;
  }

  const trackingNumber =
    'VA' +
    Date.now().toString().slice(-10) +
    Math.floor(10 + Math.random() * 90);

  message.textContent = 'Creating storage record...';

  const { data: record, error } = await supabase
    .from('storage_records')
    .insert({
      tracking_number: trackingNumber,
      customer_name: formData.get('customer_name'),
      customer_email: formData.get('customer_email') || null,
      depositor_name: formData.get('depositor_name'),
      item_weight: itemWeight,
      storage_purpose: formData.get('storage_purpose'),
      status: 'In Storage',
      received_at: formData.get('received_at'),
      expected_collection_date: formData.get('expected_collection_date') || null,
      currency: formData.get('currency'),
      storage_fee: storageFee,
      amount_paid: amountPaid,
      billing_cycle: formData.get('billing_cycle'),
      payment_due_date: formData.get('payment_due_date') || null,
    })
    .select()
    .single();

  if (error) {
    message.textContent = 'Could not create storage record: ' + error.message;
    return;
  }

  const { error: itemError } = await supabase.from('storage_items').insert({
    storage_record_id: record.id,
    item_name: formData.get('item_name'),
    description: formData.get('description') || null,
    quantity: Number(formData.get('quantity')),
  });

  if (itemError) {
    await supabase.from('storage_records').delete().eq('id', record.id);

    message.textContent = 'Could not save the asset: ' + itemError.message;
    return;
  }

  message.textContent =
    'Storage record created successfully. Tracking number: ' + trackingNumber;

  form.reset();

  await renderDashboard();
}

function statCard(label, value) {
  return `
    <div class="vault-card">
      <div class="vault-card-label">${label}</div>
      <div class="vault-card-value">${value}</div>
    </div>
  `;
}

async function createShipment(e) {
  e.preventDefault();

  const message = document.getElementById('shipmentMessage');
  message.textContent = 'Creating shipment...';

  const form = new FormData(e.target);
  const tracking = 'SV' + Date.now().toString().slice(-9);

  const shipment = {
    tracking_number: tracking,
    item_name: form.get('item_name'),
    origin: form.get('origin'),
    destination: form.get('destination'),
    weight: Number(form.get('weight')),
    status: form.get('status'),
    estimated_delivery: form.get('estimated_delivery') || null,
  };

  const { data, error } = await supabase
    .from('shipments')
    .insert(shipment)
    .select()
    .single();

  if (error) {
    message.textContent = error.message;
    return;
  }

  showNotification(
    'Shipment created successfully. Tracking number: ' + data.tracking_number
  );

  await renderDashboard();
}

window.deleteShipment = async (shipmentId) => {
  const shipment = shipments.find((s) => s.id === shipmentId);

  if (!shipment) {
    showNotification('Shipment not found.', 'error');
    return;
  }

  const confirmed = confirm(
    `Are you sure you want to permanently delete shipment ${shipment.tracking_number} and all its tracking updates?`
  );

  if (!confirmed) return;

  const { error: updatesError } = await supabase
    .from('shipment_updates')
    .delete()
    .eq('shipment_id', shipmentId);

  if (updatesError) {
    showNotification(
      'Could not delete tracking updates: ' + updatesError.message,
      'error'
    );
    return;
  }

  const { error: shipmentError } = await supabase
    .from('shipments')
    .delete()
    .eq('id', shipmentId);

  if (shipmentError) {
    showNotification(
      'Could not delete shipment: ' + shipmentError.message,
      'error'
    );
    return;
  }

  showNotification('Shipment and its tracking history deleted successfully.');
  await renderDashboard();
};

async function manageShipment(id) {
  const shipment = shipments.find((s) => s.id === id);
  if (!shipment) return;

  const { data: updates, error: historyError } = await supabase
    .from('shipment_updates')
    .select('*')
    .eq('shipment_id', id)
    .order('created_at', { ascending: false });

  const historyHTML = historyError
    ? `<p class="vault-message">${escapeHTML(historyError.message)}</p>`
    : updates.length
    ? updates
        .map(
          (update) => `
          <div class="vault-card" style="margin-top:12px;padding:18px;">
            <h3>${escapeHTML(update.title)}</h3>
            <p>${escapeHTML(update.location)}</p>
            <p>${escapeHTML(update.description || '')}</p>
            <small>${escapeHTML(new Date(update.created_at).toLocaleString())}</small>
            <div style="text-align:right;margin-top:12px;">
              <button
                type="button"
                class="vault-primary"
                style="background:#b42318;"
                onclick="deleteShipmentUpdate('${update.id}', '${id}')"
              >
                DELETE UPDATE
              </button>
            </div>
          </div>
        `
        )
        .join('')
    : '<p class="vault-muted">No tracking updates have been recorded yet.</p>';

  document.getElementById('manageShipment').innerHTML = `
    <section class="vault-section">
      <h2>Manage Shipment: ${escapeHTML(shipment.tracking_number)}</h2>

      <form id="updateForm" class="vault-form">
        <label>Shipment Status
          <select name="status" class="vault-input">
            ${[
              'Registered',
              'In Transit',
              'Customs Clearance',
              'On Hold',
              'Out for Delivery',
              'Delivered',
            ]
              .map(
                (s) => `
              <option value="${s}" ${shipment.status === s ? 'selected' : ''}>${s}</option>
            `
              )
              .join('')}
          </select>
        </label>

        <label>Update Location
          <input name="location" class="vault-input" placeholder="Current location" required>
        </label>

        <label>Update Title
          <input name="title" class="vault-input" placeholder="e.g. Arrived at facility" required>
        </label>

        <label style="grid-column:1/-1">Description / Notes
          <textarea name="description" class="vault-input" rows="4" placeholder="Enter update details"></textarea>
        </label>

        <button class="vault-primary" type="submit">SAVE UPDATE</button>
      </form>

      <p id="updateMessage" class="vault-message"></p>

      <h3 style="margin-top:30px;">Shipment Update History</h3>
      ${historyHTML}
    </section>
  `;

  document.getElementById('updateForm').onsubmit = async (e) => {
    e.preventDefault();

    const form = new FormData(e.target);
    const message = document.getElementById('updateMessage');
    message.textContent = 'Saving update...';

    const status = form.get('status');

    const { error: statusError } = await supabase
      .from('shipments')
      .update({ status })
      .eq('id', id);

    if (statusError) {
      message.textContent = statusError.message;
      return;
    }

    const { error: updateError } = await supabase
      .from('shipment_updates')
      .insert({
        shipment_id: id,
        title: form.get('title'),
        location: form.get('location'),
        description: form.get('description'),
      });

    if (updateError) {
      message.textContent =
        'Status saved, but timeline update failed: ' + updateError.message;
      return;
    }

    showNotification('Shipment updated successfully.');
    await renderDashboard();
    await manageShipment(id);
  };
}

window.deleteShipmentUpdate = async (updateId, shipmentId) => {
  const confirmed = confirm(
    'Are you sure you want to delete this shipment update?'
  );

  if (!confirmed) return;

  const { error } = await supabase
    .from('shipment_updates')
    .delete()
    .eq('id', updateId)
    .eq('shipment_id', shipmentId);

  if (error) {
    showNotification('Could not delete update: ' + error.message, 'error');
    return;
  }

  showNotification('Shipment update deleted successfully.');

  await renderDashboard();
  await manageShipment(shipmentId);
};

function showNotification(message, type = 'success') {
  let notification = document.getElementById('siteNotification');

  if (!notification) {
    notification = document.createElement('div');
    notification.id = 'siteNotification';
    document.body.appendChild(notification);
  }

  notification.className = `site-notification ${type}`;
  notification.textContent = message;

  requestAnimationFrame(() => {
    notification.classList.add('show');
  });

  clearTimeout(window.notificationTimer);

  window.notificationTimer = setTimeout(() => {
    notification.classList.remove('show');
  }, 4000);
}

function escapeHTML(value) {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      }[char])
  );
}

addStyles();
checkSession();
