// Mobile Drawer Menu — works on all pages
(function() {
  // Inject drawer HTML into every page
  const currentPage = location.pathname.split("/").pop() || "index.html";

  const navItems = [
    { href: "index.html",   icon: "🏠", label: "Home" },
    { href: "report.html",  icon: "📷", label: "Report" },
    { href: "reports.html", icon: "📋", label: "View Reports" },
    { href: "ai.html",      icon: "🤖", label: "AI Detection" },
    { href: "about.html",   icon: "ℹ️",  label: "About" },
    { href: "contact.html", icon: "✉️",  label: "Contact" },
  ];

  const navHTML = navItems.map(item => `
    <a href="${item.href}" class="${item.href === currentPage ? 'active' : ''}">
      <span class="nav-icon">${item.icon}</span>
      ${item.label}
    </a>
  `).join("");

  const drawerHTML = `
    <div class="mobile-overlay" id="mobileOverlay"></div>
    <div class="mobile-drawer" id="mobileDrawer">
      <div class="drawer-header">
        <div class="drawer-brand">
          <img src="assets/logo.png" alt="SwachhMap logo" />
          <span>SwachhMap</span>
        </div>
        <button class="drawer-close" id="drawerClose">✕</button>
      </div>

      <div class="drawer-points">
        ⭐ <span id="drawerPoints">0</span> pts &nbsp;·&nbsp; <span id="drawerBadge">🌱 Newcomer</span>
      </div>

      <nav class="drawer-nav">
        ${navHTML}
      </nav>

      <div class="drawer-footer">
        <a href="report.html" class="btn btn-cta">📷 Report Garbage Now</a>
      </div>
    </div>
  `;

  // Inject drawer
  document.body.insertAdjacentHTML("beforeend", drawerHTML);

  // Inject hamburger button into navbar
  const navActions = document.querySelector(".nav-actions");
  if (navActions) {
    const btn = document.createElement("button");
    btn.className = "hamburger-btn";
    btn.id = "hamburgerBtn";
    btn.setAttribute("aria-label", "Open menu");
    btn.innerHTML = `<span></span><span></span><span></span>`;
    navActions.appendChild(btn);
  }

  // Elements
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileOverlay = document.getElementById("mobileOverlay");
  const drawerClose = document.getElementById("drawerClose");

  function openDrawer() {
    mobileDrawer.classList.add("open");
    mobileOverlay.classList.add("show");
    hamburgerBtn.classList.add("open");
    document.body.style.overflow = "hidden";
    updateDrawerPoints();
  }

  function closeDrawer() {
    mobileDrawer.classList.remove("open");
    mobileOverlay.classList.remove("show");
    hamburgerBtn.classList.remove("open");
    document.body.style.overflow = "";
  }

  function updateDrawerPoints() {
    const pts = Number(localStorage.getItem("swachh_points") || 0);
    const drawerPts = document.getElementById("drawerPoints");
    const drawerBadge = document.getElementById("drawerBadge");
    if (drawerPts) drawerPts.textContent = pts;
    if (drawerBadge && typeof getCurrentBadge === "function") {
      const badge = getCurrentBadge(pts);
      drawerBadge.textContent = `${badge.icon} ${badge.title}`;
    }
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (mobileOverlay) mobileOverlay.addEventListener("click", closeDrawer);

  // Close on nav link click
  document.querySelectorAll(".drawer-nav a").forEach(a => {
    a.addEventListener("click", closeDrawer);
  });

  // Update points when drawer opens
  document.addEventListener("DOMContentLoaded", updateDrawerPoints);
})();