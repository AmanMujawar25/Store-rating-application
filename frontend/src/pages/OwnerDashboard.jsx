/* ===== OwnerDashboard.css ===== */

.owner-page {
  display: flex;
  min-height: 100vh;
  background: #f4f6fb;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #1e293b;
  box-sizing: border-box;
}

.owner-page *,
.owner-page *::before,
.owner-page *::after {
  box-sizing: border-box;
}

/* ===== Sidebar ===== */
.owner-sidebar {
  width: 260px;
  flex-shrink: 0;
  background: linear-gradient(180deg, #1e1b4b 0%, #312e81 55%, #4338ca 100%);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}

.owner-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 22px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 18px;
}

.owner-logo-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  color: #fbbf24;
  flex-shrink: 0;
}

.owner-logo h2 {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.2;
}

.owner-logo span {
  display: block;
  font-size: 0.72rem;
  opacity: 0.75;
  margin-top: 2px;
  letter-spacing: 0.4px;
}

/* Nav */
.owner-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.owner-nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.78);
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.owner-nav-item span {
  font-size: 1rem;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.owner-nav-item:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

.owner-nav-item.active {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  font-weight: 600;
  box-shadow: inset 3px 0 0 #fbbf24;
}

/* Logout */
.owner-logout {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
  padding: 11px 14px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
}

.owner-logout span {
  font-size: 1rem;
  line-height: 1;
}

.owner-logout:hover {
  background: rgba(239, 68, 68, 0.25);
  border-color: rgba(239, 68, 68, 0.5);
}

/* ===== Main ===== */
.owner-main {
  flex: 1;
  min-width: 0;
  padding: 26px 30px 40px;
  display: flex;
  flex-direction: column;
}

.owner-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: #ffffff;
  border-radius: 18px;
  padding: 22px 26px;
  box-shadow: 0 4px 18px rgba(15, 23, 42, 0.06);
  border: 1px solid #eef2f7;
  margin-bottom: 22px;
}

.owner-label {
  display: inline-block;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: #6366f1;
  background: #eef2ff;
  padding: 4px 11px;
  border-radius: 999px;
  margin-bottom: 8px;
}

.owner-header h1 {
  margin: 0 0 4px;
  font-size: 1.55rem;
  font-weight: 700;
  line-height: 1.2;
}

.owner-header p {
  margin: 0;
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.5;
}

.owner-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 14px 8px 8px;
  background: #f8fafc;
  border: 1px solid #eef2f7;
  border-radius: 14px;
  flex-shrink: 0;
}

.owner-avatar {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #4f46e5, #818cf8);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  font-weight: 700;
  flex-shrink: 0;
}

.owner-profile strong {
  display: block;
  font-size: 0.85rem;
  color: #1e293b;
  line-height: 1.3;
}

.owner-profile span {
  display: block;
  font-size: 0.74rem;
  color: #64748b;
  margin-top: 1px;
}

/* ===== Message ===== */
.owner-message {
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 18px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #475569;
}

.owner-message.error {
  background: #fef2f2;
  border-color: #fecaca;
  color: #b91c1c;
}

/* ===== Loading ===== */
.owner-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 60px 20px;
  color: #64748b;
  font-size: 0.88rem;
  flex: 1;
}

.owner-spinner {
  width: 38px;
  height: 38px;
  border: 3px solid #e2e8f0;
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: ownerSpin 0.8s linear infinite;
}

@keyframes ownerSpin {
  to {
    transform: rotate(360deg);
  }
}

/* ===== Welcome section ===== */
.owner-welcome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  background: linear-gradient(120deg, #4f46e5 0%, #6366f1 55%, #818cf8 100%);
  color: #ffffff;
  border-radius: 18px;
  padding: 24px 26px;
  margin-bottom: 20px;
  box-shadow: 0 12px 28px rgba(79, 70, 229, 0.26);
  position: relative;
  overflow: hidden;
}

.owner-welcome::after {
  content: "";
  position: absolute;
  right: -50px;
  top: -50px;
  width: 180px;
  height: 180px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
}

.owner-welcome > div:first-child {
  position: relative;
  z-index: 1;
}

.owner-welcome span {
  display: inline-block;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 1.4px;
  background: rgba(255, 255, 255, 0.18);
  padding: 4px 11px;
  border-radius: 999px;
  margin-bottom: 8px;
}

.owner-welcome h2 {
  margin: 0 0 4px;
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.25;
}

.owner-welcome p {
  margin: 0;
  font-size: 0.85rem;
  opacity: 0.92;
  line-height: 1.5;
}

.welcome-icon {
  font-size: 2.6rem;
  width: 72px;
  height: 72px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  z-index: 1;
}

/* ===== Stats ===== */
.owner-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 22px;
}

.owner-stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #ffffff;
  border: 1px solid #eef2f7;
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.owner-stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
}

.stat-icon {
  width: 42px;
  height: 42px;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  flex-shrink: 0;
}

.stat-icon.purple {
  background: #eef2ff;
  color: #6366f1;
}

.stat-icon.yellow {
  background: #fef3c7;
  color: #d97706;
}

.stat-icon.blue {
  background: #e0f2fe;
  color: #0284c7;
}

.stat-icon.green {
  background: #dcfce7;
  color: #16a34a;
  font-weight: 700;
}

.owner-stat-card span {
  display: block;
  font-size: 0.74rem;
  color: #64748b;
  font-weight: 500;
  margin-bottom: 2px;
}

.owner-stat-card strong {
  display: block;
  font-size: 1.15rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
}

/* ===== Content sections ===== */
.owner-content {
  background: #ffffff;
  border: 1px solid #eef2f7;
  border-radius: 18px;
  padding: 22px 24px;
  box-shadow: 0 4px 18px rgba(15, 23, 42, 0.05);
  margin-bottom: 20px;
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.section-heading span {
  display: inline-block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 1.3px;
  text-transform: uppercase;
  color: #6366f1;
  background: #eef2ff;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 6px;
}

.section-heading h2 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.25;
}

.refresh-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: #475569;
  padding: 8px 14px;
  border-radius: 10px;
  font-size: 0.82rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
}

.refresh-button:hover {
  background: #e2e8f0;
  color: #1e293b;
}

/* Empty state */
.owner-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 46px 20px;
  background: #f8fafc;
  border: 1px dashed #dbe3ef;
  border-radius: 14px;
}

.empty-icon {
  font-size: 2.2rem;
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}

.owner-empty h3 {
  margin: 0 0 6px;
  font-size: 1rem;
  font-weight: 700;
  color: #334155;
}

.owner-empty p {
  margin: 0;
  font-size: 0.84rem;
  color: #64748b;
  line-height: 1.5;
}

/* ===== Store cards ===== */
.owner-stores {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
  margin-bottom: 18px;
}

.owner-store-card {
  background: #ffffff;
  border: 1px solid #eef2f7;
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.owner-store-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
}

.store-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid #f1f5f9;
  margin-bottom: 14px;
}

.store-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.store-title {
  flex: 1;
  min-width: 0;
}

.store-title h2 {
  margin: 0 0 2px;
  font-size: 1rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.store-title span {
  font-size: 0.72rem;
  color: #94a3b8;
}

.rating-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #fef3c7;
  color: #b45309;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  flex-shrink: 0;
}

.store-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 14px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.info-item > span {
  font-size: 0.95rem;
  color: #94a3b8;
  width: 18px;
  text-align: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.info-item div {
  min-width: 0;
  flex: 1;
}

.info-item small {
  display: block;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: #94a3b8;
  margin-bottom: 2px;
}

.info-item p {
  margin: 0;
  font-size: 0.82rem;
  color: #334155;
  line-height: 1.4;
  word-break: break-word;
}

.rating-summary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  background: #f8fafc;
  border-radius: 12px;
  padding: 12px 14px;
}

.rating-summary > div span {
  display: block;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: #94a3b8;
  margin-bottom: 3px;
}

.rating-summary > div strong {
  display: block;
  font-size: 1.1rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
}

.rating-summary > div strong small {
  font-size: 0.72rem;
  font-weight: 500;
  color: #94a3b8;
  margin-left: 2px;
}

/* ===== Ratings section ===== */
.ratings-section {
  margin-top: 4px;
}

.ratings-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.ratings-heading h3 {
  margin: 0 0 3px;
  font-size: 1rem;
  font-weight: 700;
  color: #1e293b;
}

.ratings-heading p {
  margin: 0;
  font-size: 0.8rem;
  color: #64748b;
  line-height: 1.45;
}

.review-count {
  display: inline-flex;
  align-items: center;
  background: #eef2ff;
  color: #6366f1;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  flex-shrink: 0;
}

.no-ratings {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 40px 20px;
  background: #f8fafc;
  border: 1px dashed #dbe3ef;
  border-radius: 14px;
  text-align: center;
}

.no-ratings span {
  font-size: 2rem;
}

.no-ratings p {
  margin: 0;
  font-size: 0.84rem;
  color: #64748b;
}

/* Table */
.ratings-table-wrapper {
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid #eef2f7;
  -webkit-overflow-scrolling: touch;
}

.ratings-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 680px;
  font-size: 0.84rem;
}

.ratings-table thead {
  background: #f8fafc;
}

.ratings-table th {
  text-align: left;
  padding: 12px 14px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #64748b;
  white-space: nowrap;
  border-bottom: 1px solid #eef2f7;
}

.ratings-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #f1f5f9;
  color: #334155;
  vertical-align: middle;
}

.ratings-table tbody tr:last-child td {
  border-bottom: none;
}

.ratings-table tbody tr:hover {
  background: #fafbff;
}

.customer-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.customer-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4f46e5, #818cf8);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.82rem;
  font-weight: 700;
  flex-shrink: 0;
}

.customer-cell strong {
  font-size: 0.84rem;
  font-weight: 600;
  color: #1e293b;
}

.customer-email {
  font-size: 0.8rem;
  color: #64748b;
  word-break: break-word;
}

.rating-value {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #fef3c7;
  color: #b45309;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  white-space: nowrap;
}

.rating-date {
  font-size: 0.8rem;
  color: #64748b;
  white-space: nowrap;
}

/* ===== Settings forms ===== */
.owner-settings-form {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 14px;
}

.owner-settings-form label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #334155;
  margin-top: 8px;
}

.owner-settings-form input,
.owner-settings-form textarea {
  width: 100%;
  border: 1.5px solid #e2e8f0;
  background: #f8fafc;
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 0.88rem;
  color: #1e293b;
  font-family: inherit;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.owner-settings-form textarea {
  resize: vertical;
  min-height: 80px;
  line-height: 1.5;
}

.owner-settings-form input:focus,
.owner-settings-form textarea:focus {
  border-color: #6366f1;
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.12);
}

.owner-settings-form button {
  align-self: flex-start;
  margin-top: 16px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(120deg, #4f46e5, #6366f1);
  color: #ffffff;
  font-size: 0.86rem;
  font-weight: 600;
  font-family: inherit;
  padding: 11px 22px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 6px 16px rgba(79, 70, 229, 0.28);
}

.owner-settings-form button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(79, 70, 229, 0.36);
}

.owner-settings-form button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  box-shadow: none;
}

.owner-content > .owner-store-card + .owner-store-card {
  margin-top: 16px;
}

/* ===== Footer ===== */
.owner-footer {
  margin-top: auto;
  padding-top: 20px;
  text-align: center;
  font-size: 0.76rem;
  color: #94a3b8;
}

/* ===== Responsive ===== */

@media (max-width: 1100px) {
  .owner-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .owner-page {
    flex-direction: column;
  }

  .owner-sidebar {
    width: 100%;
    height: auto;
    position: static;
    flex-direction: row;
    align-items: center;
    padding: 12px 16px;
    gap: 12px;
    overflow-x: auto;
    overflow-y: hidden;
  }

  .owner-logo {
    border-bottom: none;
    margin-bottom: 0;
    padding: 0;
    flex-shrink: 0;
  }

  .owner-logo h2,
  .owner-logo span {
    display: none;
  }

  .owner-nav {
    flex-direction: row;
    gap: 6px;
    flex: 1;
    overflow-x: auto;
  }

  .owner-nav-item {
    white-space: nowrap;
    padding: 9px 12px;
    font-size: 0.82rem;
  }

  .owner-nav-item.active {
    box-shadow: inset 0 -3px 0 #fbbf24;
  }

  .owner-logout {
    margin-top: 0;
    padding: 9px 12px;
    font-size: 0.82rem;
    flex-shrink: 0;
  }

  .owner-main {
    padding: 18px 16px 30px;
  }

  .owner-header {
    flex-direction: column;
    align-items: flex-start;
    padding: 18px 18px;
  }

  .owner-profile {
    align-self: stretch;
  }
}

@media (max-width: 640px) {
  .owner-stats {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .owner-stat-card {
    padding: 12px;
    gap: 10px;
  }

  .stat-icon {
    width: 36px;
    height: 36px;
    font-size: 0.95rem;
  }

  .owner-stat-card strong {
    font-size: 1rem;
  }

  .owner-welcome {
    flex-direction: column;
    align-items: flex-start;
    padding: 20px 18px;
  }

  .welcome-icon {
    align-self: flex-end;
    width: 56px;
    height: 56px;
    font-size: 2rem;
    border-radius: 14px;
  }

  .owner-welcome h2 {
    font-size: 1.15rem;
  }

  .owner-content {
    padding: 16px 14px;
    border-radius: 16px;
  }

  .section-heading h2 {
    font-size: 1.05rem;
  }

  .owner-stores {
    grid-template-columns: 1fr;
  }

  .owner-store-card {
    padding: 14px;
  }

  .store-title h2 {
    font-size: 0.92rem;
  }

  .rating-summary {
    padding: 10px 12px;
  }

  .rating-summary > div strong {
    font-size: 1rem;
  }

  .owner-settings-form button {
    align-self: stretch;
    width: 100%;
  }
}

@media (max-width: 420px) {
  .owner-stats {
    grid-template-columns: 1fr;
  }

  .owner-sidebar {
    padding: 10px 12px;
    gap: 8px;
  }

  .owner-nav-item {
    padding: 8px 10px;
    font-size: 0.76rem;
    gap: 6px;
  }

  .owner-nav-item span {
    font-size: 0.85rem;
  }

  .owner-logout span {
    display: none;
  }

  .owner-main {
    padding: 14px 12px 24px;
  }

  .owner-header {
    padding: 16px 14px;
  }

  .owner-header h1 {
    font-size: 1.25rem;
  }

  .owner-profile {
    padding: 6px 10px 6px 6px;
  }

  .owner-avatar {
    width: 38px;
    height: 38px;
    font-size: 0.95rem;
  }

  .owner-profile strong {
    font-size: 0.8rem;
  }

  .owner-profile span {
    font-size: 0.7rem;
  }

  .ratings-table {
    min-width: 560px;
    font-size: 0.78rem;
  }

  .ratings-table th,
  .ratings-table td {
    padding: 10px;
  }

  .customer-avatar {
    width: 28px;
    height: 28px;
    font-size: 0.72rem;
  }
}