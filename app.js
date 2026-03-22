const BACKEND_URL = "https://swachhmap-backend.onrender.com";
window.demoReports = [];

// ============ Badge System ============
const BADGES = [
  { points: 0,   icon: "🌱", title: "Newcomer",       desc: "Welcome to SwachhMap!" },
  { points: 50,  icon: "🧹", title: "Clean Starter",  desc: "You filed your first report!" },
  { points: 150, icon: "♻️", title: "Eco Warrior",    desc: "You're making a real difference!" },
  { points: 300, icon: "🌍", title: "Green Guardian", desc: "A true guardian of the environment!" },
  { points: 500, icon: "🏆", title: "Clean Hero",     desc: "You are a legend of cleanliness!" }
];

function getCurrentBadge(pts) {
    let badge = BADGES[0];
    for (const b of BADGES) { if (pts >= b.points) badge = b; }
    return badge;
}

function getNextBadge(pts) {
    return BADGES.find(b => b.points > pts) || null;
}

// ============ Points system ============
const POINTS_KEY = "swachh_points";
function getPoints() { return Number(localStorage.getItem(POINTS_KEY) || 0); }
function setPoints(n) { localStorage.setItem(POINTS_KEY, n); updatePointsUI(); }
function addPoints(n) {
    const before = getPoints();
    const after = before + n;
    const badgeBefore = getCurrentBadge(before);
    localStorage.setItem(POINTS_KEY, after);
    updatePointsUI();
    const badgeAfter = getCurrentBadge(after);
    if (badgeAfter.points !== badgeBefore.points) {
        showBadgeUnlock(badgeAfter);
    }
    return after;
}

function updatePointsUI() {
    const pts = getPoints();
    const badge = getCurrentBadge(pts);
    const next = getNextBadge(pts);

    const pointsSpan = document.getElementById("pointsCount");
    if (pointsSpan) pointsSpan.textContent = pts;
    const sd = document.querySelector(".points-badge span");
    if (sd) sd.textContent = pts;

    const badgeEl = document.getElementById("currentBadge");
    if (badgeEl) {
        badgeEl.textContent = `${badge.icon} ${badge.title}`;
        badgeEl.title = next ? `Next: ${next.icon} ${next.title} at ${next.points} pts` : "Max badge reached!";
    }
}

// ============ Badge Unlock Popup ============
function showBadgeUnlock(badge) {
    const existing = document.getElementById("badgePopup");
    if (existing) existing.remove();

    if (!document.getElementById("badgeAnim")) {
        const style = document.createElement("style");
        style.id = "badgeAnim";
        style.textContent = `@keyframes popIn { from { transform: scale(0.7); opacity:0; } to { transform: scale(1); opacity:1; } }`;
        document.head.appendChild(style);
    }

    const popup = document.createElement("div");
    popup.id = "badgePopup";
    popup.innerHTML = `
        <div style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.45);z-index:99998;display:flex;align-items:center;justify-content:center;">
            <div style="background:#fff;border-radius:24px;padding:40px 36px;text-align:center;max-width:340px;width:90%;box-shadow:0 24px 60px rgba(0,0,0,0.18);animation:popIn .4s cubic-bezier(.175,.885,.32,1.275);position:relative;z-index:99999;">
                <div style="font-size:72px;margin-bottom:12px;">${badge.icon}</div>
                <div style="font-size:13px;font-weight:700;color:#2f8f63;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">Badge Unlocked! 🎉</div>
                <div style="font-size:24px;font-weight:800;font-family:'Poppins',sans-serif;margin-bottom:8px;">${badge.title}</div>
                <div style="color:#888;font-size:15px;margin-bottom:24px;">${badge.desc}</div>
                <button onclick="document.getElementById('badgePopup').remove()" style="background:#2f8f63;color:#fff;border:none;padding:12px 32px;border-radius:999px;font-size:15px;font-weight:700;cursor:pointer;">Awesome! 🙌</button>
            </div>
        </div>
    `;
    document.body.appendChild(popup);
    setTimeout(() => { if (document.getElementById("badgePopup")) document.getElementById("badgePopup").remove(); }, 4000);
}

// ============ Toast ============
function showToast(msg) {
    let t = document.createElement("div");
    t.innerText = msg;
    Object.assign(t.style, { position:'fixed', right:'18px', bottom:'22px', background:'#2E2E2E', color:'#fff', padding:'10px 14px', borderRadius:'10px', zIndex:9999, opacity:0, transition:'all .28s' });
    document.body.appendChild(t);
    requestAnimationFrame(() => t.style.opacity = 1);
    setTimeout(() => { t.style.opacity = 0; setTimeout(() => t.remove(), 300); }, 2200);
}

// ============ Scroll animations ============
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("fade-in-up"); observer.unobserve(entry.target); }
    });
}, { threshold: 0.12 });

// ============ Homepage CTA points ============
document.addEventListener("click", (e) => {
    if (e.target.closest('.btn-cta')) {
        if (window.location.pathname.endsWith("index.html") || window.location.pathname === "/") {
            addPoints(10);
            showToast(`+10 Green Points! Total: ${getPoints()}`);
        }
    }
});

// ============================
// INIT ON ALL PAGES
// ============================
document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("pointsCount")) {
        const s = document.createElement("span"); s.id = "pointsCount"; s.style.display = "none";
        document.body.appendChild(s);
    }

    // Inject badge label into navbar
    const pointsBadge = document.getElementById("pointsBadge");
    if (pointsBadge && !document.getElementById("currentBadge")) {
        const badgeSpan = document.createElement("span");
        badgeSpan.id = "currentBadge";
        badgeSpan.style.cssText = "font-size:12px;font-weight:700;margin-left:4px;color:#2f8f63;";
        pointsBadge.appendChild(badgeSpan);
    }

    updatePointsUI();

    // Scroll animations
    document.querySelectorAll(".hero, .section, .feature-card, .impact-card, .step-card, .promo-card, .report-card").forEach(el => {
        observer.observe(el);
    });

    // Hamburger
    const hamburger = document.getElementById("hamburger");
    const navLinksEl = document.querySelector(".nav-links");
    if (hamburger && navLinksEl) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navLinksEl.classList.toggle("show");
        });
    }

    // Auto active nav link
    const links = document.querySelectorAll(".nav-links a");
    const current = location.pathname.split("/").pop();
    links.forEach(link => {
        if (link.getAttribute("href") === current) link.classList.add("active");
    });

    // Clickable points badge
    if (pointsBadge) {
        pointsBadge.style.cursor = "pointer";
        pointsBadge.onclick = () => {
            const pts = getPoints();
            const current = getCurrentBadge(pts);
            const next = getNextBadge(pts);
            const msg = next
                ? `${current.icon} ${current.title}\n\n⭐ ${pts} pts\n\nNeed ${next.points - pts} more pts for ${next.icon} ${next.title}`
                : `${current.icon} ${current.title}\n\n⭐ ${pts} pts\n\nMax badge reached! 🏆`;
            alert(msg);
        };
    }
});

// ============================
// REPORT PAGE LOGIC
// ============================
document.addEventListener("DOMContentLoaded", () => {
    const uploadArea = document.getElementById("uploadArea");
    if (!uploadArea) return;

    const imageInput   = document.getElementById("imageInput");
    const imagePreview = document.getElementById("imagePreview");

    // OPEN FILE PICKER
    uploadArea.addEventListener("click", () => imageInput.click());

    // PREVIEW IMAGE
    imageInput.addEventListener("change", () => {
        if (!imageInput.files.length) return;
        const reader = new FileReader();
        reader.onload = e => {
            imagePreview.src = e.target.result;
            imagePreview.style.display = "block";
            document.querySelector(".upload-inner").style.display = "none";
        };
        reader.readAsDataURL(imageInput.files[0]);
    });
});