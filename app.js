// GetNewCustomers.com — Interactive Client Portfolio
(() => {
  "use strict";

  // =========================================================================
  // 1. VERIFIED LIVE PORTFOLIO PROJECTS (ALL HTTP 200)
  // =========================================================================
  const projects = [
    {
      title: "Mike Leonard Plumbing Demo",
      category: "plumbing",
      badge: "Plumbing Demo",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/mike-leonard-plumbing-demo/",
      summary: "Custom local plumbing showcase built for rapid mobile call conversion, emergency service clarity, and high-ticket water heater and drain jobs."
    },
    {
      title: "GNC Plumbing Landing v2 (GHL Integrated)",
      category: "plumbing",
      badge: "Plumbing Funnel",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/plumbing-staging/",
      summary: "Conversion-engineered plumbing vertical page wired to GoHighLevel intake, automated owner notifications, and zero-overflow mobile layout."
    },
    {
      title: "GNC Plumbing Landing (Production)",
      category: "plumbing",
      badge: "Plumbing Live",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/plumbing-landing/",
      summary: "Fast-loading plumbing acquisition page with verified first-party form routing straight to the owner's inbox."
    },
    {
      title: "Bitner Electric Custom Demo",
      category: "electrical",
      badge: "Electrical Demo",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/bitner-electric-demo/",
      summary: "Tailored residential and commercial electrical contractor demo built around panel upgrades, EV chargers, and direct dispatch calls."
    },
    {
      title: "GNC Electrician Vertical Landing",
      category: "electrical",
      badge: "Electrical Live",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/electrician-landing/",
      summary: "Production electrical contractor acquisition page with verified GoHighLevel CRM form, workflow tagging, and duplicate suppression."
    },
    {
      title: "JPB Landscaping Concept Demo",
      category: "landscaping",
      badge: "Landscaping Demo",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/landscaping-jpb-concept/",
      summary: "Independent redesign concept for a local landscaping crew featuring hardscape galleries, seasonal service clarity, and direct quote capture."
    },
    {
      title: "GNC Landscaping Vertical Landing",
      category: "landscaping",
      badge: "Landscaping Live",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/landscaping/",
      summary: "Dedicated outdoor trades acquisition page audited for mobile speed, crisp service framing, and zero-friction homeowner calls."
    },
    {
      title: "Lucky's Lawn Care (Live Lead Router)",
      category: "landscaping",
      badge: "Lawn & Turf",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/luckys-lawn-care/",
      summary: "Self-hosted lawn care site powered by our first-party PHP lead router with double-tap deduplication and verified email delivery."
    },
    {
      title: "Coronado Landscaping Scroll Cinema",
      category: "cinema",
      badge: "Scroll Cinema",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/coronado-landscaping-scroll/",
      summary: "Interactive scroll-driven visual experience showing high-ticket outdoor craftsmanship across desktop, iPad, and mobile viewports."
    },
    {
      title: "Level 5 Drywall Repair Cinema",
      category: "cinema",
      badge: "Drywall Cinema",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/level5-drywall-repair-cinema/",
      summary: "Editorial drywall and plaster repair showcase engineered to stand out from generic contractor templates."
    },
    {
      title: "Scroll Cinema Gallery (7 Live Scenes)",
      category: "cinema",
      badge: "Cinema Hub",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/scroll-cinema/",
      summary: "Interactive gallery housing 7 self-hosted scroll cinema experiences across landscaping, drywall, dental, and specialty trades."
    },
    {
      title: "Family First Dental Rebuild",
      category: "agency",
      badge: "Local Practice",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/family-first-dental/",
      summary: "Clean local service practice website highlighting same-day emergencies, family care, and straightforward appointment booking."
    },
    {
      title: "GetNewCustomers Future Concept",
      category: "agency",
      badge: "Brand Flagship",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/getnewcustomers-future/",
      summary: "Next-generation GNC agency concept showcasing our visual craft bar and direct contractor growth positioning."
    },
    {
      title: "22-Site Self-Hosted Portfolio Fleet",
      category: "agency",
      badge: "Full Fleet",
      url: "https://limitless-lime-goshawk-85.hostingersite.com/",
      summary: "Master self-hosted Hostinger hub indexing 22 live contractor and local business builds with zero dead links."
    }
  ];

  const workGrid = document.getElementById("workGrid");
  const filterBar = document.getElementById("filterBar");

  // Preview Modal Elements
  const previewModal = document.getElementById("previewModal");
  const previewTitle = document.getElementById("previewTitle");
  const previewCategory = document.getElementById("previewCategory");
  const previewFrame = document.getElementById("previewFrame");
  const previewOpenFull = document.getElementById("previewOpenFull");
  const previewSummary = document.getElementById("previewSummary");
  const iframeStage = document.getElementById("iframeStage");

  function openPreview(project) {
    previewTitle.textContent = project.title;
    previewCategory.textContent = project.badge;
    previewSummary.textContent = project.summary;
    previewOpenFull.href = project.url;
    previewFrame.src = project.url;
    setViewport("desktop");
    previewModal.hidden = false;
  }

  function closePreview() {
    previewModal.hidden = true;
    previewFrame.src = "about:blank";
  }

  function setViewport(vp) {
    iframeStage.classList.remove("vp-tablet", "vp-mobile");
    if (vp === "tablet") iframeStage.classList.add("vp-tablet");
    if (vp === "mobile") iframeStage.classList.add("vp-mobile");
    document.querySelectorAll("#viewportSwitches .chip-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.vp === vp);
    });
  }

  document.querySelectorAll("#viewportSwitches .chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => setViewport(btn.dataset.vp));
  });

  document.getElementById("previewClose").addEventListener("click", closePreview);
  previewModal.addEventListener("click", (e) => {
    if (e.target === previewModal) closePreview();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !previewModal.hidden) closePreview();
  });

  function renderProjects(filter = "all") {
    workGrid.innerHTML = "";
    const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);

    list.forEach((p) => {
      const card = document.createElement("article");
      card.className = "work-card";
      card.innerHTML = `
        <div class="work-top">
          <span class="trade-tag">${p.badge}</span>
          <span class="live-tag">HTTP 200 LIVE</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="work-actions">
          <button type="button" class="btn-primary btn-sm js-preview">Interactive Preview</button>
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">Open Live Site</a>
        </div>
      `;
      card.querySelector(".js-preview").addEventListener("click", () => openPreview(p));
      workGrid.appendChild(card);
    });
  }

  filterBar.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBar.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects("all");

  // =========================================================================
  // 2. TRADE VERTICAL SPOTLIGHT
  // =========================================================================
  const tradeData = {
    plumbing: {
      img: "assets/cat-plumbing.png",
      alt: "Precision copper plumbing manifold in sunlit mechanical room",
      title: "Plumbing Contractors",
      desc: "Built to capture urgent residential calls and high-ticket replacements rather than low-margin price shoppers.",
      bullets: [
        "Dedicated focus on water heater replacements, sewer lines, and emergency leaks.",
        "Google Business Profile categories, weekly job photos, and review replies engineered for Top-3 Map Pack calls.",
        "Live custom demos and GHL-integrated intake pages ready to inspect right now."
      ],
      links: [
        { label: "Mike Leonard Demo", url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/mike-leonard-plumbing-demo/" },
        { label: "Plumbing Landing v2", url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/plumbing-staging/" }
      ]
    },
    electrical: {
      img: "assets/cat-electrical.png",
      alt: "Precision electrical conduit and residential panel installation",
      title: "Electrical Contractors",
      desc: "Position your shop for 200-amp panel upgrades, whole-home rewiring, generator installs, and commercial service.",
      bullets: [
        "Clear licensed-electrician authority with tap-to-call mobile headers.",
        "Verified GoHighLevel form, automated tagging, and instant owner notifications.",
        "Local Maps visibility built around surrounding towns 5 to 15 miles from your shop."
      ],
      links: [
        { label: "Bitner Electric Demo", url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/bitner-electric-demo/" },
        { label: "Electrician Landing", url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/electrician-landing/" }
      ]
    },
    landscaping: {
      img: "assets/cat-landscaping.png",
      alt: "Architectural sandstone paver patio and landscaped garden",
      title: "Landscaping & Outdoor Trades",
      desc: "Showcase hardscaping, patios, retaining walls, and recurring lawn maintenance with visual proof homeowners trust.",
      bullets: [
        "Interactive scroll-cinema galleries that elevate high-ticket patio and design-build work.",
        "First-party lead routing with instant quote delivery and spam protection.",
        "Consistent Google Maps visibility for seasonal and year-round outdoor searches."
      ],
      links: [
        { label: "JPB Concept Demo", url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/landscaping-jpb-concept/" },
        { label: "Coronado Scroll Cinema", url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/coronado-landscaping-scroll/" },
        { label: "Lucky's Lawn Care", url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/luckys-lawn-care/" }
      ]
    },
    drywall: {
      img: "assets/cat-drywall.png",
      alt: "Sunlit architectural living space with smooth level-5 plaster walls",
      title: "Drywall, Plaster & Painting",
      desc: "Stand out immediately in a sea of outdated contractor pages with crisp, editorial craftsmanship presentation.",
      bullets: [
        "Clean visual storytelling built for level-5 finishes, ceiling repairs, and interior repaints.",
        "Zero-clutter mobile experience designed for homeowners requesting fast estimates.",
        "Paired with Google Business Profile optimization to capture direct local searches."
      ],
      links: [
        { label: "Level 5 Drywall Cinema", url: "https://limitless-lime-goshawk-85.hostingersite.com/sites/level5-drywall-repair-cinema/" },
        { label: "Scroll Cinema Gallery", url: "https://limitless-lime-goshawk-85.hostingersite.com/scroll-cinema/" }
      ]
    }
  };

  const tradeImg = document.getElementById("tradeImg");
  const tradeTitle = document.getElementById("tradeTitle");
  const tradeDesc = document.getElementById("tradeDesc");
  const tradeBullets = document.getElementById("tradeBullets");
  const tradeLinks = document.getElementById("tradeLinks");

  function renderTrade(key) {
    const t = tradeData[key];
    tradeImg.src = t.img;
    tradeImg.alt = t.alt;
    tradeTitle.textContent = t.title;
    tradeDesc.textContent = t.desc;
    tradeBullets.innerHTML = t.bullets.map((b) => `<li>${b}</li>`).join("");
    tradeLinks.innerHTML = t.links
      .map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">${l.label}</a>`)
      .join("");
    document.querySelectorAll("#tradeTabs .chip-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.trade === key);
    });
  }

  document.querySelectorAll("#tradeTabs .chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderTrade(btn.dataset.trade));
  });
  renderTrade("plumbing");

  // =========================================================================
  // 3. CONTRACTOR BREAK-EVEN CALCULATOR
  // =========================================================================
  const roiTier = document.getElementById("roiTier");
  const roiProfit = document.getElementById("roiProfit");
  const roiJobs = document.getElementById("roiJobs");
  const roiExplain = document.getElementById("roiExplain");

  function updateRoi() {
    const fee = Number(roiTier.value);
    const profit = Math.max(100, Number(roiProfit.value) || 600);
    const jobs = fee / profit;
    roiJobs.textContent = `${jobs.toFixed(1)} jobs / month`;
    roiExplain.textContent = `At $${profit.toLocaleString("en-US")} profit per job, ${jobs.toFixed(1)} additional completed jobs cover the $${fee.toLocaleString("en-US")}/mo plan (break-even math, not a guarantee).`;
  }

  roiTier.addEventListener("change", updateRoi);
  roiProfit.addEventListener("input", updateRoi);
  document.querySelectorAll("[data-profit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      roiProfit.value = btn.dataset.profit;
      updateRoi();
    });
  });
  updateRoi();

  // =========================================================================
  // 4. PRESENTATION MODE & PRIVATE OPERATOR DRAWER
  // =========================================================================
  const presentToggle = document.getElementById("presentToggle");
  const operatorToggle = document.getElementById("operatorToggle");
  const operatorDrawer = document.getElementById("operatorDrawer");

  presentToggle.addEventListener("click", () => {
    const active = document.body.classList.toggle("is-presenting");
    presentToggle.setAttribute("aria-pressed", String(active));
    presentToggle.textContent = active ? "Exit Presentation Mode" : "Presentation Mode";
    if (active) operatorDrawer.hidden = true;
  });

  operatorToggle.addEventListener("click", () => {
    operatorDrawer.hidden = !operatorDrawer.hidden;
  });
})();
