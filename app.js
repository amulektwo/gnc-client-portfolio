// GetNewCustomers.com — Interactive Client Portfolio (All 29 Verified Live Builds)
(() => {
  "use strict";

  const FLEET = "https://limitless-lime-goshawk-85.hostingersite.com";

  // =========================================================================
  // 1. ALL 29 VERIFIED LIVE PORTFOLIO PROJECTS (WITH REAL THUMBNAILS)
  // =========================================================================
  const projects = [
    // --- NEWEST TRADE VERTICALS & CUSTOM CONTRACTOR DEMOS (NOV 26-28, ALL UNIQUE VISUALS) ---
    {
      num: "01",
      title: "Mike Leonard Plumbing Demo",
      category: "plumbing-elec",
      isCinema: false,
      badge: "Plumbing Custom Demo",
      thumb: "assets/card-mike-leonard.png",
      url: `${FLEET}/sites/mike-leonard-plumbing-demo/`,
      summary: "Custom local plumbing showcase built for rapid mobile call conversion, emergency service clarity, and high-ticket water heater and drain jobs."
    },
    {
      num: "02",
      title: "GNC Plumbing Landing v2 (GHL Integrated)",
      category: "plumbing-elec",
      isCinema: false,
      badge: "Plumbing Funnel",
      thumb: "assets/card-plumbing-v2.png",
      url: `${FLEET}/sites/plumbing-staging/`,
      summary: "Conversion-engineered plumbing vertical page wired to GoHighLevel intake, automated owner notifications, and verified 0px mobile overflow."
    },
    {
      num: "03",
      title: "GNC Plumbing Landing (Production)",
      category: "plumbing-elec",
      isCinema: false,
      badge: "Plumbing Live",
      thumb: "assets/card-plumbing-prod.png",
      url: `${FLEET}/sites/plumbing-landing/`,
      summary: "Fast-loading plumbing acquisition page with verified first-party form routing straight to the owner's inbox."
    },
    {
      num: "04",
      title: "Bitner Electric Custom Demo",
      category: "plumbing-elec",
      isCinema: false,
      badge: "Electrical Custom Demo",
      thumb: "assets/card-bitner-electric.png",
      url: `${FLEET}/sites/bitner-electric-demo/`,
      summary: "Tailored residential and commercial electrical contractor demo built around panel upgrades, EV chargers, and direct dispatch calls."
    },
    {
      num: "05",
      title: "GNC Electrician Vertical Landing",
      category: "plumbing-elec",
      isCinema: false,
      badge: "Electrical GHL Live",
      thumb: "assets/card-electric-landing.png",
      url: `${FLEET}/sites/electrician-landing/`,
      summary: "Production electrical contractor acquisition page with verified GoHighLevel CRM form, workflow tagging, and duplicate suppression."
    },
    {
      num: "06",
      title: "JPB Landscaping Concept Demo",
      category: "outdoor",
      isCinema: false,
      badge: "Landscaping Concept",
      thumb: "assets/card-jpb-landscape.png",
      url: `${FLEET}/sites/landscaping-jpb-concept/`,
      summary: "Independent redesign concept for a local landscaping crew featuring hardscape galleries, seasonal service clarity, and direct quote capture."
    },
    {
      num: "07",
      title: "GNC Landscaping Vertical Landing",
      category: "outdoor",
      isCinema: false,
      badge: "Landscaping Live",
      thumb: "assets/card-landscape-landing.png",
      url: `${FLEET}/sites/landscaping/`,
      summary: "Dedicated outdoor trades acquisition page audited for mobile speed, crisp service framing, and zero-friction homeowner calls."
    },

    // --- ALL 22 SELF-HOSTED HOSTINGER FLEET BUILDS (REAL SCREENSHOTS) ---
    {
      num: "08",
      title: "We Them Bullies",
      category: "kennels",
      isCinema: false,
      badge: "Real Dogs Flagship",
      thumb: `${FLEET}/assets/wethembullies-real.jpg`,
      url: `${FLEET}/sites/wethembullies-real/`,
      summary: "Real kennel photography, stud showcase, breeding services, and direct text-to-inquire flow built for a working Lancaster XL Bully program."
    },
    {
      num: "09",
      title: "We Them Bullies Cinema",
      category: "kennels",
      isCinema: false,
      badge: "Cinema Pass",
      thumb: `${FLEET}/assets/wethembullies-real-cinema.jpg`,
      url: `${FLEET}/sites/wethembullies-real-cinema/`,
      summary: "Ambient video and motion-layered edition of the real-content kennel site with looping footage and atmospheric sound controls."
    },
    {
      num: "10",
      title: "We Them Bullies Shop",
      category: "kennels",
      isCinema: false,
      badge: "Commerce Build",
      thumb: `${FLEET}/assets/wethembullies-shop.jpg`,
      url: `${FLEET}/sites/wethembullies-shop/`,
      summary: "Full kennel site expanded with a dedicated /shop/ merch catalog covering heavyweight hoodies, embroidered dad hats, and logo tees."
    },
    {
      num: "11",
      title: "Blackwood Kennels",
      category: "kennels",
      isCinema: false,
      badge: "Kennel Flagship",
      thumb: `${FLEET}/assets/blackwood-kennels.jpg`,
      url: `${FLEET}/sites/blackwood-kennels/`,
      summary: "Editorial kennel flagship built around pedigree proof, stud profiles, and high-trust buyer inquiries with live lead routing."
    },
    {
      num: "12",
      title: "Blackwood Kennels Cinema",
      category: "kennels",
      isCinema: false,
      badge: "Cinema Pass",
      thumb: `${FLEET}/assets/blackwood-cinema.jpg`,
      url: `${FLEET}/sites/blackwood-cinema/`,
      summary: "Full-bleed motion study for Blackwood Kennels adding looping video scenes and curated audio atmosphere."
    },
    {
      num: "13",
      title: "We Them Bullies Reveal",
      category: "kennels",
      isCinema: true,
      badge: "Scroll Cinema",
      thumb: `${FLEET}/sites/wethembullies-scroll/frames/f_081.webp`,
      url: `${FLEET}/sites/wethembullies-scroll/`,
      summary: "Interactive scroll-scrubbed reveal bringing the hero portrait out of shadow frame by frame."
    },
    {
      num: "14",
      title: "Level 5 Drywall Repair",
      category: "drywall",
      isCinema: false,
      badge: "Drywall Flagship",
      thumb: `${FLEET}/assets/level5-drywall-repair.jpg`,
      url: `${FLEET}/sites/level5-drywall-repair/`,
      summary: "Trade-first drywall repair site focused on seamless skim-coat proof, fast estimate calls, and clean before-and-after credibility."
    },
    {
      num: "15",
      title: "Level 5 Drywall Cinema",
      category: "drywall",
      isCinema: false,
      badge: "Cinema Pass",
      thumb: `${FLEET}/assets/level5-drywall-repair-cinema.jpg`,
      url: `${FLEET}/sites/level5-drywall-repair-cinema/`,
      summary: "Motion-enhanced pass for Level 5 Drywall Repair pairing jobsite video clips with direct quote capture."
    },
    {
      num: "16",
      title: "Level 5 Wall Restoration",
      category: "drywall",
      isCinema: true,
      badge: "Scroll Cinema",
      thumb: `${FLEET}/sites/level5-drywall-repair-scroll/frames/f_081.webp`,
      url: `${FLEET}/sites/level5-drywall-repair-scroll/`,
      summary: "Scroll to repair a damaged wall and reveal a smooth level-5 finish frame by frame."
    },
    {
      num: "17",
      title: "Signature Painting & Power Washing",
      category: "drywall",
      isCinema: false,
      badge: "Animated v2 Flagship",
      thumb: `${FLEET}/assets/signature-painting-v2.jpg`,
      url: `${FLEET}/sites/signature-painting-v2/`,
      summary: "Video-rich Central PA painting and power-washing build featuring a living-portrait opener, looping job clips, and direct quote intake."
    },
    {
      num: "18",
      title: "Coronado Landscaping (EN / ES)",
      category: "outdoor",
      isCinema: false,
      badge: "Bilingual Flagship",
      thumb: `${FLEET}/assets/coronado-landscaping-v2.jpg`,
      url: `${FLEET}/sites/coronado-landscaping-v2/`,
      summary: "Bilingual English and Spanish hardscaping and landscaping build anchored by real crew photography and fast estimate requests."
    },
    {
      num: "19",
      title: "Coronado Landscaping Cinema",
      category: "outdoor",
      isCinema: false,
      badge: "Cinema Pass",
      thumb: `${FLEET}/assets/coronado-landscaping-cinema.jpg`,
      url: `${FLEET}/sites/coronado-landscaping-cinema/`,
      summary: "Cinematic video pass for Coronado Landscaping designed to make a hand-built outdoor crew look unmistakably top tier."
    },
    {
      num: "20",
      title: "Coronado Backyard Transformation",
      category: "outdoor",
      isCinema: true,
      badge: "Scroll Cinema",
      thumb: `${FLEET}/sites/coronado-landscaping-scroll/frames/f_081.webp`,
      url: `${FLEET}/sites/coronado-landscaping-scroll/`,
      summary: "Interactive scroll-driven backyard transformation from bare dirt to finished lawn and flower beds."
    },
    {
      num: "21",
      title: "Coronado Lawn Study",
      category: "outdoor",
      isCinema: true,
      badge: "Scroll Cinema",
      thumb: `${FLEET}/sites/scroll-cinema-demo/frames/f_081.webp`,
      url: `${FLEET}/sites/scroll-cinema-demo/`,
      summary: "Guide a smooth camera move across finished residential landscaping as you scroll."
    },
    {
      num: "22",
      title: "Lucky's Lawn Care",
      category: "outdoor",
      isCinema: false,
      badge: "Phone-First Flagship",
      thumb: `${FLEET}/assets/luckys-lawn-care.jpg`,
      url: `${FLEET}/sites/luckys-lawn-care/`,
      summary: "Fast, phone-first build for a working lawn crew with a hero film, first-party PHP lead router, and a call-to-estimate button always within thumb reach."
    },
    {
      num: "23",
      title: "Family First Dental",
      category: "dental",
      isCinema: false,
      badge: "Practice Flagship",
      thumb: `${FLEET}/assets/family-first-dental.jpg`,
      url: `${FLEET}/sites/family-first-dental/`,
      summary: "Warm, trust-first dental practice site with real team photography, calm pacing, and direct call-or-book patient actions."
    },
    {
      num: "24",
      title: "Dental Smile Scroll Study",
      category: "dental",
      isCinema: true,
      badge: "Scroll Cinema",
      thumb: `${FLEET}/assets/dental-smile-scroll.jpg`,
      url: `${FLEET}/sites/dental-smile-scroll/`,
      summary: "Frame-by-frame scroll-scrubbed interactive canvas study built from 81 sequenced WebP frames for high-impact dental storytelling."
    },
    {
      num: "25",
      title: "Family First Operatory Reveal",
      category: "dental",
      isCinema: true,
      badge: "Scroll Cinema",
      thumb: `${FLEET}/sites/dental-clinic-scroll/frames/f_081.webp`,
      url: `${FLEET}/sites/dental-clinic-scroll/`,
      summary: "Step inside a modern dental operatory as the room illuminates frame by frame on scroll."
    },
    {
      num: "26",
      title: "Get New Customers Flagship",
      category: "agency",
      isCinema: false,
      badge: "Canonical Flagship",
      thumb: `${FLEET}/assets/getnewcustomers-future.jpg`,
      url: `${FLEET}/sites/getnewcustomers-future/`,
      summary: "The agency's own flagship site with looping Veo atmosphere, panning mobile previews, and live links wired straight into the Hostinger fleet."
    },
    {
      num: "27",
      title: "Get New Customers Scroll",
      category: "agency",
      isCinema: true,
      badge: "Scroll Cinema",
      thumb: `${FLEET}/assets/gnc-scroll.jpg`,
      url: `${FLEET}/sites/gnc-scroll/`,
      summary: "Scroll-driven canvas sequence showcasing custom motion capabilities without heavy runtime bloat."
    },
    {
      num: "28",
      title: "Client Offer Sheet: Keith",
      category: "agency",
      isCinema: false,
      badge: "Estimate Proposal",
      thumb: `${FLEET}/assets/client-offers-keith.jpg`,
      url: `${FLEET}/sites/client-offers-keith/`,
      summary: "One-page interactive proposal styled like a printed trade estimate sheet so contractors can read deliverables and terms in two minutes."
    },
    {
      num: "29",
      title: "Client Offer Sheet: Trevor",
      category: "agency",
      isCinema: false,
      badge: "Plan Proposal",
      thumb: `${FLEET}/assets/client-offers-trevor.jpg`,
      url: `${FLEET}/sites/client-offers-trevor/`,
      summary: "Blueprint-style partnership proposal laying out scope, timeline, and direct call approval with zero agency fluff."
    }
  ];

  const workGrid = document.getElementById("workGrid");
  const filterBar = document.getElementById("filterBar");
  const workSearch = document.getElementById("workSearch");
  const workCount = document.getElementById("workCount");

  let activeFilter = "all";
  let searchQuery = "";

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

  function renderProjects() {
    const q = searchQuery.trim().toLowerCase();
    const list = projects.filter((p) => {
      const catOk =
        activeFilter === "all" ||
        (activeFilter === "cinema" ? p.isCinema : p.category === activeFilter);
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.badge} ${p.summary} ${p.category}`.toLowerCase();
      return hay.includes(q);
    });

    workCount.textContent = `Showing ${list.length} of ${projects.length}`;
    workGrid.innerHTML = "";

    if (list.length === 0) {
      workGrid.innerHTML = `<p class="muted-sub">No builds match "${searchQuery}". Clear the search or pick All Work.</p>`;
      return;
    }

    list.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = "work-card";
      const loadMode = idx < 4 ? "eager" : "lazy";
      card.innerHTML = `
        <div class="work-thumb js-preview" title="Launch interactive preview">
          <img src="${p.thumb}" alt="Preview of ${p.title}" loading="${loadMode}" />
          <span class="work-num">${p.num}</span>
        </div>
        <div class="work-body">
          <div class="work-top">
            <span class="trade-tag">${p.badge}</span>
            <span class="live-tag">LIVE</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="work-actions">
            <button type="button" class="btn-primary btn-sm js-preview">Interactive Preview</button>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">Open Live Site</a>
          </div>
        </div>
      `;
      card.querySelectorAll(".js-preview").forEach((el) => {
        el.addEventListener("click", () => openPreview(p));
      });
      workGrid.appendChild(card);
    });
  }

  filterBar.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBar.querySelectorAll(".chip-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });

  workSearch.addEventListener("input", () => {
    searchQuery = workSearch.value;
    renderProjects();
  });

  renderProjects();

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
        { label: "Mike Leonard Demo", url: `${FLEET}/sites/mike-leonard-plumbing-demo/` },
        { label: "Plumbing Landing v2", url: `${FLEET}/sites/plumbing-staging/` }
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
        { label: "Bitner Electric Demo", url: `${FLEET}/sites/bitner-electric-demo/` },
        { label: "Electrician Landing", url: `${FLEET}/sites/electrician-landing/` }
      ]
    },
    landscaping: {
      img: "assets/cat-landscaping.png",
      alt: "Architectural sandstone paver patio and landscaped garden",
      title: "Landscaping & Outdoor Trades",
      desc: "Showcase hardscaping, patios, retaining walls, and recurring lawn maintenance with visual proof homeowners trust.",
      bullets: [
        "Bilingual EN/ES hardscaping flagships and interactive scroll-cinema galleries.",
        "First-party lead routing with instant quote delivery and spam protection.",
        "Consistent Google Maps visibility for seasonal and year-round outdoor searches."
      ],
      links: [
        { label: "Coronado EN/ES", url: `${FLEET}/sites/coronado-landscaping-v2/` },
        { label: "JPB Concept Demo", url: `${FLEET}/sites/landscaping-jpb-concept/` },
        { label: "Lucky's Lawn Care", url: `${FLEET}/sites/luckys-lawn-care/` }
      ]
    },
    drywall: {
      img: "assets/cat-drywall.png",
      alt: "Sunlit architectural living space with smooth level-5 plaster walls",
      title: "Drywall, Plaster & Painting",
      desc: "Stand out immediately in a sea of outdated contractor pages with crisp, editorial craftsmanship presentation.",
      bullets: [
        "Clean visual storytelling built for level-5 finishes, ceiling repairs, and interior repaints.",
        "Interactive wall-restoration scroll cinema and video-rich painting flagships.",
        "Paired with Google Business Profile optimization to capture direct local searches."
      ],
      links: [
        { label: "Level 5 Drywall Cinema", url: `${FLEET}/sites/level5-drywall-repair-cinema/` },
        { label: "Signature Painting v2", url: `${FLEET}/sites/signature-painting-v2/` },
        { label: "Wall Restoration Scroll", url: `${FLEET}/sites/level5-drywall-repair-scroll/` }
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
      const isSelected = b.dataset.trade === key;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-selected", String(isSelected));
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
  // 4. CONTINUOUS BACKGROUND SOUNDTRACK & OPERATOR DESK DRAWER
  // =========================================================================
  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  const operatorToggle = document.getElementById("operatorToggle");
  const operatorDrawer = document.getElementById("operatorDrawer");

  let userMuted = false;

  function syncMusicUI(playing) {
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.textContent = playing ? "Soundtrack: On" : "Soundtrack: Off";
  }

  function tryStartMusic() {
    if (!bgMusic || userMuted || !bgMusic.paused) return;
    bgMusic.volume = 0.28;
    const promise = bgMusic.play();
    if (promise && typeof promise.then === "function") {
      promise
        .then(() => syncMusicUI(true))
        .catch(() => syncMusicUI(false));
    }
  }

  musicToggle.addEventListener("click", () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      userMuted = false;
      bgMusic.volume = 0.28;
      bgMusic.play().then(() => syncMusicUI(true)).catch(() => {});
    } else {
      userMuted = true;
      bgMusic.pause();
      syncMusicUI(false);
    }
  });

  // Start soundtrack automatically on first page interaction (iPad Safari safe)
  const unlockOnce = () => {
    tryStartMusic();
    window.removeEventListener("pointerdown", unlockOnce);
    window.removeEventListener("keydown", unlockOnce);
  };
  window.addEventListener("pointerdown", unlockOnce, { passive: true });
  window.addEventListener("keydown", unlockOnce, { passive: true });
  tryStartMusic();

  operatorToggle.addEventListener("click", () => {
    const willOpen = operatorDrawer.hidden;
    operatorDrawer.hidden = !willOpen;
    operatorToggle.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) {
      operatorDrawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
})();
