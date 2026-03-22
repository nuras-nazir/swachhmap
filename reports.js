(function() {

  // ── Demo reports (always shown) ──
  const demoReports = [
    {
      id: "demo1",
      type: "Construction Debris",
      location: "Connaught Place, New Delhi",
      landmark: "Near Palika Bazaar",
      status: "Pending",
      date: "Dec 12, 2025",
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Construction debris blocking the pedestrian walkway."
    },
    {
      id: "demo2",
      type: "Organic Waste",
      location: "Juhu Beach Road, Mumbai",
      landmark: "Near Juhu Circle",
      status: "In Progress",
      date: "Dec 11, 2025",
      image: "https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Organic waste dumped near the beach entrance causing foul smell."
    },
    {
      id: "demo3",
      type: "Plastic Waste",
      location: "MG Road, Sector 14, Gurugram",
      landmark: "Near Cyber Hub",
      status: "Cleaned",
      date: "Dec 10, 2025",
      image: "https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Large pile of plastic waste accumulated near the metro station entrance."
    },
    {
      id: "demo4",
      type: "Sewer Overflow",
      location: "Brigade Road, Bangalore",
      landmark: "Opposite Commercial Street",
      status: "Pending",
      date: "Dec 8, 2025",
      image: "https://images.pexels.com/photos/4239031/pexels-photo-4239031.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Overflowing sewage creating health hazard for pedestrians."
    },
    {
      id: "demo5",
      type: "E-Waste Dump",
      location: "Anna Salai, Chennai",
      landmark: "Near Spencer Plaza",
      status: "Cleaned",
      date: "Dec 7, 2025",
      image: "https://images.pexels.com/photos/1472443/pexels-photo-1472443.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "E-waste dumped illegally near the commercial complex."
    },
    {
      id: "demo6",
      type: "Plastic Waste",
      location: "Park Street, Kolkata",
      landmark: "Near Flurys",
      status: "In Progress",
      date: "Dec 6, 2025",
      image: "https://images.pexels.com/photos/2768961/pexels-photo-2768961.jpeg?auto=compress&cs=tinysrgb&w=600",
      desc: "Plastic bottles and bags scattered across the street."
    }
  ];

  const container = document.getElementById('reportsContainer');
  const searchEl   = document.getElementById('searchInput');
  const btns       = document.querySelectorAll('.filter-btn');

  let allReports = [...demoReports];
  let activeFilter = "all";
  let activeSearch = "";

  function statusClass(status) {
    if (status === 'Pending') return 'pending';
    if (status === 'In Progress') return 'progress';
    if (status === 'Cleaned') return 'cleaned';
    return 'pending';
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function render(list) {
    container.innerHTML = '';
    if (!list.length) {
      container.innerHTML = '<div style="grid-column:1/-1;padding:40px;text-align:center;color:var(--muted)">No reports found.</div>';
      return;
    }

    list.forEach(r => {
      const card = document.createElement('article');
      card.className = 'report-card';
      const imgSrc = r.image || r.imageBase64 || "https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg?auto=compress&cs=tinysrgb&w=600";
      const wasteType = r.type || r.wasteType || "Unknown";
      const location  = r.location || "";
      const landmark  = r.landmark || "";
      const desc      = r.desc || r.description || "";
      const date      = r.date ? formatDate(r.date) : "";
      const status    = r.status || "Pending";

      card.innerHTML = `
        <div style="position:relative;">
          <img class="report-image" src="${imgSrc}" alt="${wasteType}" loading="lazy"
            onerror="this.src='https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg?auto=compress&cs=tinysrgb&w=600'">
          <div class="status-badge ${statusClass(status)}">${status}</div>
          <div class="type-chip">${wasteType}</div>
        </div>
        <div class="report-info">
          <div class="report-title">${wasteType}</div>
          <div class="report-meta">📍 <strong>${location}</strong>
            ${landmark ? `<div style="color:var(--muted);font-size:13px;margin-top:6px">${landmark}</div>` : ""}
          </div>
          <div style="height:10px"></div>
          <div class="report-meta">${desc}</div>
          <div style="height:12px"></div>
          <div class="report-meta">🗓️ ${date}</div>
        </div>
      `;
      container.appendChild(card);
    });

    // animate in
    container.querySelectorAll('.report-card').forEach((el, idx) => {
      el.style.opacity = 0;
      el.style.transform = 'translateY(18px)';
      setTimeout(() => {
        el.style.transition = 'opacity .45s ease, transform .45s ease';
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }, 80 * idx);
    });
  }

  function applyFilters() {
    let list = allReports;
    if (activeFilter !== "all") list = list.filter(r => (r.status || "Pending") === activeFilter);
    if (activeSearch) {
      const q = activeSearch.toLowerCase();
      list = list.filter(r =>
        (r.location || "").toLowerCase().includes(q) ||
        (r.type || r.wasteType || "").toLowerCase().includes(q) ||
        (r.desc || r.description || "").toLowerCase().includes(q) ||
        (r.landmark || "").toLowerCase().includes(q)
      );
    }
    render(list);
  }

  function updateCounters(reports) {
    document.getElementById('countPending').innerText  = reports.filter(r => (r.status || "Pending") === 'Pending').length;
    document.getElementById('countProgress').innerText = reports.filter(r => r.status === 'In Progress').length;
    document.getElementById('countCleaned').innerText  = reports.filter(r => r.status === 'Cleaned').length;
  }

  // Fetch real reports from backend and merge with demo
  async function loadReports() {
    try {
      const res = await fetch("https://swachhmap-backend.onrender.com/api/reports");
      const dbReports = await res.json();

      // Merge: real reports first, then demo
      allReports = [...dbReports, ...demoReports];
    } catch (err) {
      console.warn("Could not load reports from backend, showing demo only.");
      allReports = [...demoReports];
    }

    updateCounters(allReports);
    applyFilters();
  }

  // Search
  searchEl.addEventListener('input', (e) => {
    activeSearch = e.target.value.trim();
    applyFilters();
  });

  // Filter buttons
  btns.forEach(b => {
    b.addEventListener('click', () => {
      btns.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      activeFilter = b.dataset.filter;
      applyFilters();
    });
  });

  // Load on page start
  loadReports();

})();