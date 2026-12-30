(() => {
  "use strict";

  const CFG = window.MS_CONFIG;
  const Q_BANK = window.MS_QUESTIONS;

  const LS_LEADS = "ms_balasore_leads_v1";
  const LS_RECEIPTS = "ms_balasore_receipts_v1";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // Safe localStorage helpers
  function loadStore(key, fallback = []) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveStore(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }

  let leads = loadStore(LS_LEADS, []);
  let receipts = loadStore(LS_RECEIPTS, []);

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3000);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg), () => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }
  function fallbackCopy(text, okMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg);
    } catch {
      showToast("Copy blocked — please select and copy manually.");
    }
    ta.remove();
  }

  function triggerDownload(filename, content, mime = "text/plain;charset=utf-8") {
    try {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return true;
    } catch {
      return false;
    }
  }

  function escHtml(str = "") {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[ch]));
  }

  function formatINR(num) {
    const n = Number(num) || 0;
    return "₹" + n.toLocaleString("en-IN");
  }

  function todayStr() {
    return new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }

  // -------------------------------------------------------
  // Hydrate Institute Config (Single Source of Truth)
  // -------------------------------------------------------
  const inst = CFG.institute;
  document.title = `${inst.name} — SSC, Railway & UPSC Coaching in ${inst.city}`;
  $("#brandNameEl").textContent = inst.name;
  $("#brandSubEl").textContent = `Azimabad, ${inst.city} • ଓଡ଼ିଶା`;
  $("#heroRating").textContent = `${inst.rating} / 5`;
  $("#heroReviews").textContent = `${inst.reviewCount}+`;
  $("#heroArea").textContent = `Azimabad, ${inst.city}`;
  $("#heroAddress").textContent = `${inst.landmark}, ${inst.street}`;
  $("#contactAddress").innerHTML = `${escHtml(inst.landmark)}, Azimabad,<br />${escHtml(inst.city)}, ${escHtml(inst.state)} – ${escHtml(inst.pin)}`;
  $("#contactTimings").innerHTML = `${escHtml(inst.timingsLabel)}<br />${escHtml(inst.sundayLabel)}`;
  $("#contactPhone").innerHTML = inst.phoneRaw
    ? `<strong>${escHtml(inst.phoneDisplay)}</strong>`
    : `${escHtml(inst.phoneDisplay)} <em>(update in config.js)</em>`;
  $("#contactEmail").textContent = inst.email;
  $("#mapLandmark").textContent = inst.landmark.replace(/^Near\s+/i, "");
  $("#mapBarText").textContent = `${inst.landmark}, Azimabad`;
  $("#footerName").textContent = inst.name;
  $("#footerSub").textContent = `Azimabad, ${inst.city} • ଓଡ଼ିଶା`;
  $("#footerDesc").textContent = `Focused competitive exam coaching ${inst.landmark.toLowerCase()}, Azimabad, ${inst.city}. Guiding aspirants for SSC, Railway & UPSC exams.`;
  $("#domainChip1").textContent = inst.websiteDomain;
  $("#footerCopy").textContent = `© ${new Date().getFullYear()} ${inst.name}, Azimabad, ${inst.city}. All rights reserved.`;
  $("#footerHours").textContent = `${inst.timingsLabel} • ${inst.sundayLabel}`;
  $("#recBrandName").textContent = inst.name.toUpperCase();
  $("#recBrandAddr").textContent = `${inst.landmark}, ${inst.street}`;
  $("#recBrandPhone").textContent = `Phone: ${inst.phoneDisplay}`;

  // Ticker
  if (CFG.ticker && CFG.ticker.active) {
    $("#tickerBadge").textContent = CFG.ticker.badge;
    $("#tickerText").textContent = CFG.ticker.text;
  } else {
    $("#tickerBar").hidden = true;
  }
  $("#closeTicker").addEventListener("click", () => { $("#tickerBar").hidden = true; });

  // Live Open / Closed Status
  function updateLiveStatus() {
    const now = new Date();
    const day = now.getDay();
    const hr = now.getHours();
    const open = day >= 1 && day <= 6 && hr >= inst.openHour && hr < inst.closeHour;
    const badge = $("#liveStatusBadge");
    const txt = $("#liveStatusText");
    if (open) {
      badge.classList.remove("is-closed");
      txt.textContent = "Open Now • Till 10:00 PM";
    } else if (day === 0) {
      badge.classList.add("is-closed");
      txt.textContent = "Closed Today • Opens Mon 6 AM";
    } else {
      badge.classList.add("is-closed");
      txt.textContent = "Opens at 6:00 AM (Mon–Sat)";
    }
  }
  updateLiveStatus();

  // Header scroll & Mobile Drawer
  window.addEventListener("scroll", () => {
    $("#siteHeader").classList.toggle("is-scrolled", window.scrollY > 12);
  }, { passive: true });

  const menuBtn = $("#menuBtn");
  const mobileDrawer = $("#mobileDrawer");
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("#mobileDrawer a").forEach((a) => a.addEventListener("click", () => {
    mobileDrawer.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }));
  document.addEventListener("click", (e) => {
    if (!mobileDrawer.hidden && !mobileDrawer.contains(e.target) && !menuBtn.contains(e.target)) {
      mobileDrawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // -------------------------------------------------------
  // EN / ଓଡ଼ିଆ Switcher
  // -------------------------------------------------------
  const I18N = {
    en: {
      brandName: inst.name,
      brandSub: `Azimabad, ${inst.city} • ଓଡ଼ିଶା`,
      navNotices: "Notices",
      navCourses: "Courses",
      navBatches: "Batches",
      navNotes: "Notes",
      navMock: "Mock Test",
      navResults: "Faculty",
      navGallery: "Gallery",
      navContact: "Contact",
      ctaDemo: "Book Demo",
      ctaDemoFull: "Book Free Demo Class",
      ctaMock: "Try Free Mock Test",
      eyebrowNotices: "NOTICE BOARD & ALERTS",
      headingNotices: "Exam Notifications & Center Updates",
      eyebrowCourses: "STRUCTURED PROGRAMS",
      headingCourses: "Target-Oriented Courses for Govt. Exams",
      eyebrowWhy: "WHY STUDENTS CHOOSE US",
      headingWhy: "Built Around Concept Clarity & Personal Attention",
      eyebrowBatches: "BATCH TIMETABLE",
      headingBatches: "Offline Batch Schedule",
      eyebrowNotes: "FREE STUDY LIBRARY",
      headingNotes: "Revision Sheets & Study Material",
      eyebrowMock: "FREE MOCK TEST SERIES",
      headingMock: "Practice Real CBT-Style Questions",
      eyebrowFaculty: "MENTORS & ACHIEVERS",
      headingFaculty: "Dedicated Faculty & Student Results",
      eyebrowGallery: "INSIDE THE CENTER",
      headingGallery: "Classrooms, Notes & Practice Sessions",
      eyebrowContact: "VISIT & ENQUIRE",
      headingContact: "Start Your Preparation in Azimabad"
    },
    or: {
      brandName: inst.odiaName,
      brandSub: "ଅଜିମାବାଦ, ବାଲେଶ୍ୱର • ଓଡ଼ିଶା",
      navNotices: "ସୂଚନା",
      navCourses: "କୋର୍ସ",
      navBatches: "ବ୍ୟାଚ୍",
      navNotes: "ନୋଟ୍ସ",
      navMock: "ମକ୍ ଟେଷ୍ଟ",
      navResults: "ଶିକ୍ଷକ",
      navGallery: "ଗ୍ୟାଲେରୀ",
      navContact: "ଯୋଗାଯୋଗ",
      ctaDemo: "ଡେମୋ ବୁକ୍",
      ctaDemoFull: "ମାଗଣା ଡେମୋ କ୍ଲାସ୍ ବୁକ୍ କରନ୍ତୁ",
      ctaMock: "ମାଗଣା ମକ୍ ଟେଷ୍ଟ ଦିଅନ୍ତୁ",
      eyebrowNotices: "ସୂଚନା ପଟ୍ଟ",
      headingNotices: "ପରୀକ୍ଷା ସୂଚନା ଓ କେନ୍ଦ୍ର ଅପଡେଟ୍",
      eyebrowCourses: "ଆମର ପାଠ୍ୟକ୍ରମ",
      headingCourses: "ସରକାରୀ ଚାକିରି ପରୀକ୍ଷା ପାଇଁ କୋର୍ସ",
      eyebrowWhy: "କାହିଁକି ମିଶନ୍ ସକ୍ସେସ୍",
      headingWhy: "ମୌଳିକ ଶିକ୍ଷା ଓ ବ୍ୟକ୍ତିଗତ ଧ୍ୟାନ",
      eyebrowBatches: "ସମୟ ସାରଣୀ",
      headingBatches: "ଅଫଲାଇନ୍ ବ୍ୟାଚ୍ ସମୟ",
      eyebrowNotes: "ମାଗଣା ଅଧ୍ୟୟନ ସାମଗ୍ରୀ",
      headingNotes: "ରିଭିଜନ୍ ସିଟ୍ ଓ ନୋଟ୍ସ",
      eyebrowMock: "ମାଗଣା ମକ୍ ଟେଷ୍ଟ ସିରିଜ୍",
      headingMock: "CBT ଶୈଳୀରେ ପ୍ରଶ୍ନ ଅଭ୍ୟାସ କରନ୍ତୁ",
      eyebrowFaculty: "ଶିକ୍ଷକ ଓ ସଫଳତା",
      headingFaculty: "ଅଭିଜ୍ଞ ଶିକ୍ଷକ ଓ ଛାତ୍ରଛାତ୍ରୀଙ୍କ ଫଳାଫଳ",
      eyebrowGallery: "କେନ୍ଦ୍ର ଭିତରର ଦୃଶ୍ୟ",
      headingGallery: "ଶ୍ରେଣୀଗୃହ, ନୋଟ୍ସ ଓ ଅଭ୍ୟାସ",
      eyebrowContact: "ଯୋଗାଯୋଗ କରନ୍ତୁ",
      headingContact: "ଅଜିମାବାଦରେ ଆପଣଙ୍କ ପ୍ରସ୍ତୁତି ଆରମ୍ଭ କରନ୍ତୁ"
    }
  };
  let curLang = "en";
  $("#langToggle").addEventListener("click", () => {
    curLang = curLang === "en" ? "or" : "en";
    $$(".lang-toggle__opt").forEach((o) => o.classList.toggle("is-active", o.dataset.lang === curLang));
    const dict = I18N[curLang];
    $$("[data-i18n]").forEach((el) => {
      if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
    });
    showToast(curLang === "or" ? "ଓଡ଼ିଆ ଶୀର୍ଷକ ସକ୍ରିୟ ହେଲା" : "Switched to English");
  });

  // -------------------------------------------------------
  // Modals (Generic)
  // -------------------------------------------------------
  function showModal(id) {
    const el = document.getElementById(id);
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    if (!$$(".modal-backdrop").some((b) => !b.hidden)) {
      document.body.style.overflow = "";
      document.body.classList.remove("modal-open");
    }
  }
  $$("[data-close-modal]").forEach((btn) => btn.addEventListener("click", () => closeModal(btn.dataset.closeModal)));
  $$(".modal-backdrop").forEach((bd) => bd.addEventListener("click", (e) => { if (e.target === bd) closeModal(bd.id); }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $$(".modal-backdrop").forEach((b) => { if (!b.hidden) closeModal(b.id); });
      if (!mobileDrawer.hidden) { mobileDrawer.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); }
    }
  });

  // -------------------------------------------------------
  // Hero Roadmap & Animated Counters
  // -------------------------------------------------------
  function renderRoadmap(key) {
    const data = CFG.roadmaps[key];
    $("#roadmapBody").innerHTML = `
      <p class="roadmap-summary">${escHtml(data.summary)}</p>
      <ul class="roadmap-steps">
        ${data.steps.map((s, i) => `
          <li class="roadmap-step">
            <span class="roadmap-num">${i + 1}</span>
            <div><strong>${escHtml(s.title)}</strong><span>${escHtml(s.desc)}</span></div>
          </li>
        `).join("")}
      </ul>
    `;
    $("#roadmapDate").textContent = data.slot;
    $("#roadmapCta").dataset.course = data.course;
  }
  $$(".roadmap-tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".roadmap-tab").forEach((t) => { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    renderRoadmap(tab.dataset.track);
  }));
  renderRoadmap("ssc");

  const counterObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = parseFloat(el.dataset.target);
      const dec = parseInt(el.dataset.decimals || "0", 10);
      const start = performance.now();
      function step(now) {
        const p = Math.min(1, (now - start) / 850);
        el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(dec);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.35 });
  $$(".counter").forEach((c) => counterObs.observe(c));

  // -------------------------------------------------------
  // Notice Board
  // -------------------------------------------------------
  function renderNotices(filter = "All") {
    const sorted = [...CFG.notices].sort((a, b) => Number(b.pinned) - Number(a.pinned));
    const list = filter === "All" ? sorted : sorted.filter((n) => n.category === filter);
    $("#noticesGrid").innerHTML = list.map((n) => `
      <article class="notice-card ${n.pinned ? "is-pinned" : ""}" data-nid="${n.id}" tabindex="0" role="button">
        <div class="notice-top">
          <span class="notice-cat">${escHtml(n.category)}</span>
          ${n.pinned ? `<span class="notice-pin">★ Pinned</span>` : `<span>${escHtml(n.date)}</span>`}
        </div>
        <h3>${escHtml(n.title)}</h3>
        <p>${escHtml(n.summary)}</p>
        <div class="notice-foot">
          <span>${n.pinned ? escHtml(n.date) : "Tap to read"}</span>
          <strong>Read Details →</strong>
        </div>
      </article>
    `).join("");

    $$(".notice-card").forEach((card) => {
      const open = () => openNotice(card.dataset.nid);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }
  function openNotice(id) {
    const n = CFG.notices.find((x) => x.id === id);
    if (!n) return;
    $("#noticeModalCat").textContent = n.category.toUpperCase();
    $("#noticeModalTitle").textContent = n.title;
    $("#noticeModalDate").textContent = n.date + (n.pinned ? " • Pinned Notice" : "");
    $("#noticeModalBody").innerHTML = `<p><strong>${escHtml(n.summary)}</strong></p><p style="margin-top:0.65rem">${escHtml(n.details)}</p>`;
    $("#noticeEnquireBtn").onclick = () => {
      closeModal("noticeModal");
      openDemoModal(n.category === "Railway" ? "RRB NTPC & Group D Batch" : n.category === "UPSC" ? "UPSC Civil Services Foundation" : "SSC CGL & CHSL Foundation");
    };
    showModal("noticeModal");
  }
  $$("#noticeFilters .pill").forEach((p) => p.addEventListener("click", () => {
    $$("#noticeFilters .pill").forEach((x) => x.classList.remove("is-active"));
    p.classList.add("is-active");
    renderNotices(p.dataset.filter);
  }));
  renderNotices("All");

  // -------------------------------------------------------
  // Courses & Syllabus Modal + Populate Course Selects
  // -------------------------------------------------------
  function populateSelects() {
    const opts = CFG.courses.map((c) => `<option value="${escHtml(c.title)}">${escHtml(c.title)}</option>`).join("");
    $("#enqCourse").innerHTML = opts;
    $("#modalCourse").innerHTML = opts;
    $("#mLeadCourse").innerHTML = opts;
    $("#recCourse").innerHTML = CFG.courses.map((c) => `<option value="${escHtml(c.title)}" data-fee="${c.feeNumeric || 6000}">${escHtml(c.title)}</option>`).join("");
    $("#recBatch").innerHTML = CFG.batches.map((b) => `<option value="${escHtml(b.name)} (${escHtml(b.time)})">${escHtml(b.name)} — ${escHtml(b.time)}</option>`).join("");
  }
  populateSelects();

  function renderCourses(filter = "all") {
    const list = filter === "all" ? CFG.courses : CFG.courses.filter((c) => c.category === filter);
    const grid = $("#coursesGrid");
    grid.innerHTML = list.map((c) => `
      <article class="course-card">
        <div class="course-card__top">
          <span class="course-tag ${c.tagClass}">${escHtml(c.tagLabel)}</span>
          <span class="course-mode">${escHtml(c.mode)}</span>
        </div>
        <h3>${escHtml(c.title)}</h3>
        <p>${escHtml(c.desc)}</p>
        <ul class="course-highlights">
          ${c.highlights.map((h) => `<li>${escHtml(h)}</li>`).join("")}
        </ul>
        <div class="course-card__foot">
          <div class="course-meta-row">
            <div class="course-fee"><strong>${escHtml(c.fee)}</strong></div>
            <span class="course-dur">${escHtml(c.duration)}</span>
          </div>
          <div class="course-btns">
            <button type="button" class="btn btn--outline btn--sm js-syl" data-id="${c.id}">View Syllabus</button>
            <button type="button" class="btn btn--navy btn--sm js-enq" data-course="${escHtml(c.title)}">Enquire</button>
          </div>
        </div>
      </article>
    `).join("");

    $$(".js-syl", grid).forEach((b) => b.addEventListener("click", () => openSyllabus(b.dataset.id)));
    $$(".js-enq", grid).forEach((b) => b.addEventListener("click", () => openDemoModal(b.dataset.course)));
  }
  function openSyllabus(id) {
    const c = CFG.courses.find((x) => x.id === id);
    if (!c) return;
    $("#syllabusBadge").textContent = c.tagLabel;
    $("#syllabusTitle").textContent = c.title;
    $("#syllabusDesc").textContent = c.desc;
    $("#syllabusMeta").innerHTML = `<span>${escHtml(c.mode)}</span><span>${escHtml(c.duration)}</span><span>${escHtml(c.fee)}</span>`;
    $("#syllabusList").innerHTML = c.modules.map((m) => `<li>• ${escHtml(m)}</li>`).join("");
    $("#syllabusBookBtn").onclick = () => { closeModal("syllabusModal"); openDemoModal(c.title); };
    showModal("syllabusModal");
  }
  $$("#courseFilters .pill").forEach((p) => p.addEventListener("click", () => {
    $$("#courseFilters .pill").forEach((x) => x.classList.remove("is-active"));
    p.classList.add("is-active");
    renderCourses(p.dataset.filter);
  }));
  renderCourses("all");

  // -------------------------------------------------------
  // Batches Timetable
  // -------------------------------------------------------
  function renderBatches(slot = "all") {
    const list = slot === "all" ? CFG.batches : CFG.batches.filter((b) => b.slot === slot);
    const tbody = $("#batchTableBody");
    tbody.innerHTML = list.map((b) => `
      <tr>
        <td data-label="Batch"><strong>${escHtml(b.name)}</strong></td>
        <td data-label="Timing">${escHtml(b.time)}</td>
        <td data-label="Level">${escHtml(b.level)}</td>
        <td data-label="Focus">${escHtml(b.focus)}</td>
        <td data-label="Status"><span class="seat-badge ${b.statusCls}">● ${escHtml(b.status)}</span></td>
        <td data-label="Action"><button type="button" class="btn btn--amber btn--sm js-b-demo" data-course="${escHtml(b.name)}">Book Demo</button></td>
      </tr>
    `).join("");
    $$(".js-b-demo", tbody).forEach((btn) => btn.addEventListener("click", () => openDemoModal(btn.dataset.course)));
  }
  $$("#batchFilters .pill").forEach((p) => p.addEventListener("click", () => {
    $$("#batchFilters .pill").forEach((x) => x.classList.remove("is-active"));
    p.classList.add("is-active");
    renderBatches(p.dataset.slot);
  }));
  renderBatches("all");

  // -------------------------------------------------------
  // Study Materials Library
  // -------------------------------------------------------
  let activeMaterial = null;
  function renderMaterials(filter = "All") {
    const list = filter === "All" ? CFG.materials : CFG.materials.filter((m) => m.category === filter);
    const grid = $("#materialsGrid");
    grid.innerHTML = list.map((m) => `
      <article class="material-card">
        <div class="material-top">
          <span class="material-type">${escHtml(m.category)} • ${escHtml(m.type)}</span>
          <span class="material-pages">${escHtml(m.pages)}</span>
        </div>
        <h3>${escHtml(m.title)}</h3>
        <p>${escHtml(m.desc)}</p>
        <div class="material-actions">
          <button type="button" class="btn btn--outline btn--sm js-mat-read" data-id="${m.id}">Read Sheet</button>
          <button type="button" class="btn btn--teal btn--sm js-mat-dl" data-id="${m.id}">Download</button>
        </div>
      </article>
    `).join("");
    $$(".js-mat-read", grid).forEach((b) => b.addEventListener("click", () => openMaterial(b.dataset.id)));
    $$(".js-mat-dl", grid).forEach((b) => b.addEventListener("click", () => downloadMaterial(b.dataset.id)));
  }
  function buildSheetText(m) {
    return [
      `${inst.name.toUpperCase()} — ${inst.street}`,
      `STUDY SHEET: ${m.title} (${m.category} • ${m.type})`,
      "=".repeat(56),
      "",
      ...m.content,
      "",
      `For full classroom notes & mock analysis, visit ${inst.landmark}, Azimabad.`
    ].join("\n");
  }
  function openMaterial(id) {
    const m = CFG.materials.find((x) => x.id === id);
    if (!m) return;
    activeMaterial = m;
    $("#matModalCat").textContent = `${m.category} • ${m.type}`;
    $("#matModalTitle").textContent = m.title;
    $("#matModalDesc").textContent = m.desc;
    $("#matModalContent").innerHTML = `<ul>${m.content.map((line) => `<li>${escHtml(line)}</li>`).join("")}</ul>`;
    showModal("materialModal");
  }
  function downloadMaterial(id) {
    const m = CFG.materials.find((x) => x.id === id);
    if (!m) return;
    if (m.pdfUrl) {
      const a = document.createElement("a");
      a.href = m.pdfUrl;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast("Downloading PDF...");
    } else {
      const ok = triggerDownload(`${m.id}.txt`, buildSheetText(m));
      showToast(ok ? "Revision sheet downloaded!" : "Open 'Read Sheet' to copy or print.");
    }
  }
  $("#matDownloadBtn").addEventListener("click", () => activeMaterial && downloadMaterial(activeMaterial.id));
  $("#matCopyBtn").addEventListener("click", () => activeMaterial && copyText(buildSheetText(activeMaterial), "Study notes copied!"));
  $("#matPrintBtn").addEventListener("click", () => {
    if (!activeMaterial) return;
    $("#printSheetArea").innerHTML = `
      <h1 style="margin:0 0 4px;color:#0f2942;">${escHtml(inst.name)}</h1>
      <p style="margin:0 0 14px;color:#526275;font-size:13px;">${escHtml(inst.fullAddress)}</p>
      <hr />
      <h2 style="margin:14px 0 6px;color:#0f2942;">${escHtml(activeMaterial.title)}</h2>
      <p style="margin:0 0 14px;font-size:13px;color:#526275;">${escHtml(activeMaterial.category)} • ${escHtml(activeMaterial.type)}</p>
      <ul style="line-height:1.8;font-size:14px;">${activeMaterial.content.map((l) => `<li>${escHtml(l)}</li>`).join("")}</ul>
    `;
    document.body.classList.add("printing-sheet");
    window.print();
    setTimeout(() => document.body.classList.remove("printing-sheet"), 400);
  });
  $$("#materialFilters .pill").forEach((p) => p.addEventListener("click", () => {
    $$("#materialFilters .pill").forEach((x) => x.classList.remove("is-active"));
    p.classList.add("is-active");
    renderMaterials(p.dataset.filter);
  }));
  renderMaterials("All");

  // -------------------------------------------------------
  // Full 18-Q Mock Test Engine (Palette + Review + Scorecard)
  // -------------------------------------------------------
  let selectedTrack = "full";
  let testQuestions = [];
  let testAnswers = [];
  let testMarked = [];
  let curQ = 0;
  let timeLeft = 0;
  let timerRef = null;

  function getTrackData(key) {
    if (key === "full") {
      return {
        title: "Full Combined Mock (SSC + Railway + Odisha GK)",
        minutes: 18,
        questions: [...Q_BANK.ssc.questions, ...Q_BANK.railway.questions, ...Q_BANK.odisha.questions]
      };
    }
    return Q_BANK[key];
  }
  function fmtTimer(s) {
    const m = Math.floor(s / 60);
    return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }
  function renderQuizLobby() {
    clearInterval(timerRef);
    const data = getTrackData(selectedTrack);
    $("#quizShell").innerHTML = `
      <div class="quiz-lobby">
        <div>
          <span class="eyebrow">READY TO BEGIN</span>
          <h3>${escHtml(data.title)}</h3>
          <p>${data.questions.length} MCQs • ${data.minutes} minutes timer • +2 marks per correct answer, no negative marking. Jump between questions freely using the palette and check the full explanation sheet after submitting.</p>
        </div>
        <button type="button" class="btn btn--amber btn--lg" id="launchTestBtn">Start Test Now →</button>
      </div>
    `;
    $("#launchTestBtn").addEventListener("click", startTest);
  }
  function startTest() {
    const data = getTrackData(selectedTrack);
    testQuestions = data.questions;
    testAnswers = new Array(testQuestions.length).fill(null);
    testMarked = new Array(testQuestions.length).fill(false);
    curQ = 0;
    timeLeft = data.minutes * 60;
    clearInterval(timerRef);
    timerRef = setInterval(() => {
      timeLeft -= 1;
      const tEl = $("#quizTimer");
      if (tEl) {
        tEl.textContent = fmtTimer(Math.max(0, timeLeft));
        tEl.classList.toggle("is-low", timeLeft <= 60);
      }
      if (timeLeft <= 0) submitTest(true);
    }, 1000);
    renderActiveQuestion();
  }
  function renderActiveQuestion() {
    const q = testQuestions[curQ];
    const keys = ["A", "B", "C", "D"];
    const answeredCount = testAnswers.filter((x) => x !== null).length;
    const pct = Math.round(((curQ + 1) / testQuestions.length) * 100);

    $("#quizShell").innerHTML = `
      <div class="quiz-active-grid">
        <div>
          <div class="quiz-top">
            <span class="quiz-progress-meta">Question ${curQ + 1} / ${testQuestions.length} • Answered: ${answeredCount}</span>
            <span class="quiz-timer ${timeLeft <= 60 ? "is-low" : ""}" id="quizTimer">${fmtTimer(timeLeft)}</span>
          </div>
          <div class="quiz-bar"><div class="quiz-bar__fill" style="width:${pct}%"></div></div>
          <span class="quiz-cat">${escHtml(q.cat)}</span>
          <h3 class="quiz-question">${escHtml(q.q)}</h3>
          <div class="quiz-options">
            ${q.options.map((opt, idx) => `
              <button type="button" class="quiz-opt ${testAnswers[curQ] === idx ? "is-selected" : ""}" data-idx="${idx}">
                <span class="quiz-opt-key">${keys[idx]}</span>
                <span>${escHtml(opt)}</span>
              </button>
            `).join("")}
          </div>
          <div class="quiz-controls">
            <div class="quiz-ctrl-group">
              <button type="button" class="btn btn--outline btn--sm" id="prevQBtn" ${curQ === 0 ? "disabled" : ""}>← Prev</button>
              <button type="button" class="btn btn--outline btn--sm" id="markQBtn">${testMarked[curQ] ? "Unmark" : "Mark Review"}</button>
              <button type="button" class="btn btn--outline btn--sm" id="clearQBtn">Clear</button>
            </div>
            <div class="quiz-ctrl-group">
              ${curQ < testQuestions.length - 1
                ? `<button type="button" class="btn btn--navy btn--sm" id="nextQBtn">Next →</button>`
                : `<button type="button" class="btn btn--amber btn--sm" id="submitTopBtn">Submit Test</button>`}
            </div>
          </div>
        </div>

        <aside class="palette-box">
          <h4>Question Palette</h4>
          <div class="palette-grid">
            ${testQuestions.map((_, i) => {
              const cls = [
                "pal-btn",
                i === curQ ? "is-current" : "",
                testMarked[i] ? "is-marked" : (testAnswers[i] !== null ? "is-answered" : "")
              ].filter(Boolean).join(" ");
              return `<button type="button" class="${cls}" data-goto="${i}">${i + 1}</button>`;
            }).join("")}
          </div>
          <div class="palette-legend">
            <span><i class="legend-dot ld-ans"></i>Answered</span>
            <span><i class="legend-dot ld-mark"></i>Marked for Review</span>
            <span><i class="legend-dot ld-un"></i>Not Answered</span>
          </div>
          <button type="button" class="btn btn--amber btn--full btn--sm" id="submitPaletteBtn">Submit &amp; See Review</button>
        </aside>
      </div>
    `;

    $$(".quiz-opt").forEach((btn) => btn.addEventListener("click", () => {
      testAnswers[curQ] = Number(btn.dataset.idx);
      renderActiveQuestion();
    }));
    $$(".pal-btn").forEach((btn) => btn.addEventListener("click", () => {
      curQ = Number(btn.dataset.goto);
      renderActiveQuestion();
    }));
    $("#prevQBtn").addEventListener("click", () => { if (curQ > 0) { curQ -= 1; renderActiveQuestion(); } });
    const nextBtn = $("#nextQBtn");
    if (nextBtn) nextBtn.addEventListener("click", () => { curQ += 1; renderActiveQuestion(); });
    $("#markQBtn").addEventListener("click", () => { testMarked[curQ] = !testMarked[curQ]; renderActiveQuestion(); });
    $("#clearQBtn").addEventListener("click", () => { testAnswers[curQ] = null; renderActiveQuestion(); });
    const subTop = $("#submitTopBtn");
    if (subTop) subTop.addEventListener("click", () => submitTest(false));
    $("#submitPaletteBtn").addEventListener("click", () => submitTest(false));
  }
  function submitTest(timedOut) {
    clearInterval(timerRef);
    let correct = 0, wrong = 0, skipped = 0;
    testQuestions.forEach((q, i) => {
      if (testAnswers[i] === null) skipped += 1;
      else if (testAnswers[i] === q.answer) correct += 1;
      else wrong += 1;
    });
    const totalMarks = testQuestions.length * 2;
    const marks = correct * 2;
    const pct = Math.round((correct / testQuestions.length) * 100);
    const acc = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;

    $("#quizShell").innerHTML = `
      <div class="result-summary">
        <div class="score-ring" style="--pct:${pct}">
          <div class="score-ring__inner">${marks}/${totalMarks}</div>
        </div>
        <div>
          <span class="eyebrow">${timedOut ? "TIME UP • AUTO SUBMITTED" : "TEST COMPLETED"}</span>
          <h3>${pct >= 75 ? "Excellent Exam Readiness!" : pct >= 50 ? "Solid Attempt — Keep Sharpening!" : "Good Warm-Up — Build Basics First"}</h3>
          <div class="res-metrics">
            <span class="res-chip"><strong class="text-teal">✓ ${correct}</strong> Correct</span>
            <span class="res-chip"><strong style="color:#b91c1c;">✕ ${wrong}</strong> Wrong</span>
            <span class="res-chip"><strong>• ${skipped}</strong> Skipped</span>
            <span class="res-chip"><strong>${acc}%</strong> Accuracy</span>
          </div>
          <div class="wa-actions">
            <button type="button" class="btn btn--amber btn--sm" id="resBookBtn">Book Free Counselling</button>
            <button type="button" class="btn btn--outline btn--sm" id="resRetryBtn">Retake / Switch Test</button>
          </div>
        </div>
      </div>
      <h4 style="margin-bottom:0.7rem;color:#0f2942;">Answer Review Sheet &amp; Explanations</h4>
      <div class="review-sheet">
        ${testQuestions.map((q, i) => {
          const ua = testAnswers[i];
          const cls = ua === null ? "is-skip" : (ua === q.answer ? "is-correct" : "is-wrong");
          const status = ua === null ? "Skipped" : (ua === q.answer ? "Correct" : "Incorrect");
          return `
            <div class="rev-item ${cls}">
              <h4>Q${i + 1}. ${escHtml(q.q)}</h4>
              <div class="rev-ans"><strong>${status}</strong>${ua !== null ? ` • Your answer: ${escHtml(q.options[ua])}` : ""} • Correct: <strong>${escHtml(q.options[q.answer])}</strong></div>
              <div class="rev-exp">${escHtml(q.explain)}</div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    $("#resRetryBtn").addEventListener("click", renderQuizLobby);
    $("#resBookBtn").addEventListener("click", () => openDemoModal(selectedTrack === "railway" ? "RRB NTPC & Group D Batch" : selectedTrack === "odisha" ? "UPSC Civil Services Foundation" : "SSC CGL & CHSL Foundation"));
  }
  $$("#mockTrackPicker .track-card").forEach((card) => card.addEventListener("click", () => {
    $$("#mockTrackPicker .track-card").forEach((c) => c.classList.remove("is-active"));
    card.classList.add("is-active");
    selectedTrack = card.dataset.track;
    renderQuizLobby();
  }));
  renderQuizLobby();

  // -------------------------------------------------------
  // Faculty & Results Showcase
  // -------------------------------------------------------
  $("#facultyGrid").innerHTML = CFG.faculty.map((f) => `
    <article class="person-card">
      <div class="avatar">${f.photo ? `<img src="${escHtml(f.photo)}" alt="${escHtml(f.name)}" />` : escHtml(f.initials)}</div>
      <h4>${escHtml(f.name)}</h4>
      <span class="person-role">${escHtml(f.role)}</span>
      <span class="person-meta">${escHtml(f.subjects)}</span>
      <p>${escHtml(f.bio)}</p>
      <div class="person-foot">${escHtml(f.exp)}</div>
    </article>
  `).join("");

  $("#resultsGrid").innerHTML = CFG.results.map((r) => `
    <article class="person-card">
      <div class="avatar avatar--gold">${r.photo ? `<img src="${escHtml(r.photo)}" alt="${escHtml(r.name)}" />` : escHtml(r.initials)}</div>
      <h4>${escHtml(r.name)}</h4>
      <span class="person-meta">${escHtml(r.exam)} • ${escHtml(r.year)}</span>
      <p>${escHtml(r.highlight)}</p>
      <div class="person-foot">Mission Success Achiever Slot</div>
    </article>
  `).join("");

  // -------------------------------------------------------
  // Gallery & Lightbox (Bespoke SVG Fallback Artwork)
  // -------------------------------------------------------
  function galleryArtwork(g) {
    if (g.image) return `<img src="${escHtml(g.image)}" alt="${escHtml(g.title)}" />`;
    const icons = {
      Classrooms: `<svg viewBox="0 0 240 150" width="100%" height="100%" aria-hidden="true"><rect x="30" y="20" width="180" height="72" rx="8" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/><path d="M52 44h76M52 60h116M52 74h58" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/><rect x="46" y="106" width="38" height="22" rx="4" fill="rgba(255,255,255,0.22)"/><rect x="101" y="106" width="38" height="22" rx="4" fill="rgba(255,255,255,0.22)"/><rect x="156" y="106" width="38" height="22" rx="4" fill="rgba(255,255,255,0.22)"/></svg>`,
      Notes: `<svg viewBox="0 0 240 150" width="100%" height="100%" aria-hidden="true"><rect x="52" y="20" width="90" height="110" rx="8" fill="rgba(255,255,255,0.18)" transform="rotate(-6 97 75)"/><rect x="92" y="18" width="96" height="114" rx="8" fill="rgba(255,255,255,0.9)"/><path d="M108 42h64M108 58h52M108 74h64M108 90h44M108 106h56" stroke="#0f766e" stroke-width="4" stroke-linecap="round"/></svg>`,
      "Mock Tests": `<svg viewBox="0 0 240 150" width="100%" height="100%" aria-hidden="true"><circle cx="80" cy="75" r="42" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="10"/><circle cx="80" cy="75" r="42" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="195 264" transform="rotate(-90 80 75)" stroke-linecap="round"/><text x="80" y="81" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="18" font-weight="800">85%</text><rect x="142" y="42" width="68" height="16" rx="5" fill="rgba(255,255,255,0.85)"/><rect x="142" y="68" width="54" height="16" rx="5" fill="rgba(255,255,255,0.45)"/><rect x="142" y="94" width="62" height="16" rx="5" fill="rgba(255,255,255,0.65)"/></svg>`,
      Seminars: `<svg viewBox="0 0 240 150" width="100%" height="100%" aria-hidden="true"><circle cx="120" cy="48" r="20" fill="#fbbf24"/><path d="M84 106c0-20 16-32 36-32s36 12 36 32" fill="rgba(255,255,255,0.85)"/><circle cx="58" cy="72" r="12" fill="rgba(255,255,255,0.45)"/><circle cx="182" cy="72" r="12" fill="rgba(255,255,255,0.45)"/><rect x="30" y="108" width="180" height="14" rx="7" fill="rgba(255,255,255,0.22)"/></svg>`
    };
    return icons[g.category] || icons.Classrooms;
  }

  let visibleGallery = [...CFG.gallery];
  let lbIndex = 0;

  function renderGallery(filter = "All") {
    visibleGallery = filter === "All" ? [...CFG.gallery] : CFG.gallery.filter((g) => g.category === filter);
    $("#galleryGrid").innerHTML = visibleGallery.map((g, i) => `
      <button type="button" class="gallery-card" data-gi="${i}">
        <div class="gallery-thumb thumb-${g.accent}">
          <span class="gallery-tag">${escHtml(g.category)}</span>
          ${galleryArtwork(g)}
        </div>
        <div class="gallery-body">
          <h3>${escHtml(g.title)}</h3>
          <p>${escHtml(g.caption)}</p>
        </div>
      </button>
    `).join("");
    $$(".gallery-card").forEach((card) => card.addEventListener("click", () => openLightbox(Number(card.dataset.gi))));
  }
  function openLightbox(idx) {
    lbIndex = idx;
    const g = visibleGallery[lbIndex];
    if (!g) return;
    $("#lightboxMedia").className = `lightbox-media thumb-${g.accent}`;
    $("#lightboxMedia").innerHTML = galleryArtwork(g);
    $("#lightboxCat").textContent = g.category.toUpperCase();
    $("#lightboxTitle").textContent = g.title;
    $("#lightboxCaption").textContent = g.caption;
    showModal("lightboxModal");
  }
  $("#lbPrevBtn").addEventListener("click", () => openLightbox((lbIndex - 1 + visibleGallery.length) % visibleGallery.length));
  $("#lbNextBtn").addEventListener("click", () => openLightbox((lbIndex + 1) % visibleGallery.length));
  $$("#galleryFilters .pill").forEach((p) => p.addEventListener("click", () => {
    $$("#galleryFilters .pill").forEach((x) => x.classList.remove("is-active"));
    p.classList.add("is-active");
    renderGallery(p.dataset.filter);
  }));
  renderGallery("All");

  // -------------------------------------------------------
  // FAQ Accordion
  // -------------------------------------------------------
  const acc = $("#faqAccordion");
  acc.innerHTML = CFG.faqs.map((f, i) => `
    <div class="acc-item ${i === 0 ? "is-open" : ""}">
      <button type="button" class="acc-trigger" aria-expanded="${i === 0 ? "true" : "false"}">
        <span>${escHtml(f.q)}</span><span class="acc-icon" aria-hidden="true">+</span>
      </button>
      <div class="acc-panel" ${i === 0 ? "" : "hidden"}><p>${escHtml(f.a)}</p></div>
    </div>
  `).join("");
  $$(".acc-trigger", acc).forEach((btn) => btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const wasOpen = item.classList.contains("is-open");
    $$(".acc-item", acc).forEach((o) => {
      o.classList.remove("is-open");
      $(".acc-trigger", o).setAttribute("aria-expanded", "false");
      $(".acc-panel", o).hidden = true;
    });
    if (!wasOpen) {
      item.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      btn.nextElementSibling.hidden = false;
    }
  }));

  // -------------------------------------------------------
  // Leads Storage Helper + Enquiry & Demo Modal Flows
  // -------------------------------------------------------
  function updateLeadBadges() {
    $("#leadCountBadge").textContent = String(leads.length);
    $("#tabLeadCount").textContent = String(leads.length);
  }
  function addLead({ name, phone, course, slot, note = "", source = "Website" }) {
    leads.unshift({
      id: "L" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      date: todayStr(),
      name, phone, course, slot, note, source,
      status: "New"
    });
    saveStore(LS_LEADS, leads);
    updateLeadBadges();
  }
  updateLeadBadges();

  function buildWaMessage({ name, phone, course, slot, note }) {
    return [
      `Namaste ${inst.name} Team,`,
      `Name: ${name}`,
      `Phone: +91 ${phone}`,
      `Exam: ${course}`,
      `Preferred Slot: ${slot}`,
      note ? `Note: ${note}` : "",
      "Please share latest batch timing & fee details."
    ].filter(Boolean).join("\n");
  }

  let lastDemoWa = "";
  function openDemoModal(courseName = "") {
    $("#demoModalForm").hidden = false;
    $("#demoModalSuccess").hidden = true;
    $("#errModalName").textContent = "";
    $("#errModalPhone").textContent = "";
    const sel = $("#modalCourse");
    if (courseName) {
      const lower = courseName.toLowerCase();
      const found = [...sel.options].find((o) =>
        o.value.toLowerCase().includes(lower) ||
        (lower.includes("rrb") && o.value.toLowerCase().includes("rrb")) ||
        (lower.includes("railway") && o.value.toLowerCase().includes("rrb")) ||
        (lower.includes("upsc") && o.value.toLowerCase().includes("upsc")) ||
        (lower.includes("mts") && o.value.toLowerCase().includes("mts")) ||
        (lower.includes("gd") && o.value.toLowerCase().includes("mts")) ||
        (lower.includes("opsc") && o.value.toLowerCase().includes("opsc"))
      );
      if (found) sel.value = found.value;
    }
    showModal("demoModal");
  }
  $$(".open-demo-modal").forEach((b) => b.addEventListener("click", () => {
    mobileDrawer.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    openDemoModal(b.dataset.course || "");
  }));

  $("#demoModalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#modalName").value.trim();
    const phone = $("#modalPhone").value.replace(/\D/g, "");
    $("#errModalName").textContent = "";
    $("#errModalPhone").textContent = "";
    let ok = true;
    if (name.length < 2) { $("#errModalName").textContent = "Please enter your name."; ok = false; }
    if (!/^[6-9]\d{9}$/.test(phone)) { $("#errModalPhone").textContent = "Enter a valid 10-digit Indian mobile number."; ok = false; }
    if (!ok) return;

    const course = $("#modalCourse").value;
    const slot = $("#modalDay").value;
    addLead({ name, phone, course, slot, source: "Demo Modal" });
    lastDemoWa = buildWaMessage({ name, phone, course, slot, note: "Requesting Free Demo Class" });

    $("#demoModalForm").hidden = true;
    $("#demoModalSuccess").hidden = false;
    $("#demoModalSuccessText").textContent = `Thanks, ${name}! Saved in Staff Desk for "${course}" (${slot}). Copy the WhatsApp message below to send it directly to the center.`;
    showToast("Demo slot saved in Staff Desk!");
  });
  $("#copyDemoWaBtn").addEventListener("click", () => copyText(lastDemoWa, "WhatsApp message copied!"));

  $("#copyAddressBtn").addEventListener("click", () => copyText(inst.fullAddress, "Address copied!"));

  let lastEnqWa = "";
  $("#enquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#enqName").value.trim();
    const phone = $("#enqPhone").value.replace(/\D/g, "");
    const course = $("#enqCourse").value;
    const slot = $("#enqSlot").value;
    const note = $("#enqNote").value.trim();

    $("#errName").textContent = "";
    $("#errPhone").textContent = "";
    let ok = true;
    if (name.length < 2) { $("#errName").textContent = "Please enter your full name."; ok = false; }
    if (!/^[6-9]\d{9}$/.test(phone)) { $("#errPhone").textContent = "Enter a valid 10-digit mobile number."; ok = false; }
    if (!ok) return;

    addLead({ name, phone, course, slot, note, source: "Enquiry Form" });
    lastEnqWa = buildWaMessage({ name, phone, course, slot, note });
    $("#successSummary").textContent = `Saved ${name}'s enquiry in Staff Desk. Copy the message below to message on WhatsApp.`;
    $("#waMessageText").textContent = lastEnqWa;
    $("#enquiryForm").hidden = true;
    $("#enquirySuccess").hidden = false;
    showToast("Enquiry saved in Staff Desk!");
  });
  $("#copyWaBtn").addEventListener("click", () => copyText(lastEnqWa, "WhatsApp message copied!"));
  $("#viewSavedLeadBtn").addEventListener("click", () => openStaffDesk("leads"));
  $("#resetFormBtn").addEventListener("click", () => {
    $("#enquiryForm").reset();
    $("#enquiryForm").hidden = false;
    $("#enquirySuccess").hidden = true;
  });

  ["#enqPhone", "#modalPhone", "#mLeadPhone", "#recPhone"].forEach((sel) => {
    $(sel).addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
    });
  });

  // -------------------------------------------------------
  // Staff Desk (Leads CRUD + CSV Export + Receipt Generator)
  // -------------------------------------------------------
  function openStaffDesk(tab = "leads") {
    mobileDrawer.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    switchStaffTab(tab);
    renderLeadsTable();
    renderReceiptHistory();
    syncReceiptPreview();
    showModal("staffModal");
  }
  function switchStaffTab(tab) {
    $$(".staff-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.tab === tab));
    $("#panelLeads").hidden = tab !== "leads";
    $("#panelReceipt").hidden = tab !== "receipt";
  }
  $$(".staff-tab").forEach((t) => t.addEventListener("click", () => switchStaffTab(t.dataset.tab)));
  ["#openStaffBtn", "#openStaffMobile", "#openStaffFooter", "#openStaffBottom"].forEach((sel) => {
    $(sel).addEventListener("click", () => openStaffDesk("leads"));
  });

  function renderLeadsTable() {
    const q = ($("#leadSearch").value || "").toLowerCase().trim();
    const st = $("#leadStatusFilter").value;
    const filtered = leads.filter((l) => {
      const okSt = st === "All" || l.status === st;
      const okQ = !q || l.name.toLowerCase().includes(q) || l.phone.includes(q) || l.course.toLowerCase().includes(q);
      return okSt && okQ;
    });
    const tbody = $("#leadsTableBody");
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#526275;padding:1.4rem;">No leads saved yet. Submit an enquiry, book a demo, or click <strong>+ Add Lead</strong>.</td></tr>`;
      return;
    }
    tbody.innerHTML = filtered.map((l) => `
      <tr>
        <td data-label="Date">${escHtml(l.date)}</td>
        <td data-label="Student"><div><strong>${escHtml(l.name)}</strong><br /><small style="color:#526275;">+91 ${escHtml(l.phone)}</small></div></td>
        <td data-label="Course"><div>${escHtml(l.course)}<br /><small style="color:#526275;">${escHtml(l.slot)}</small></div></td>
        <td data-label="Source">${escHtml(l.source)}</td>
        <td data-label="Status">
          <select class="status-sel js-lead-status" data-id="${l.id}">
            ${["New", "Contacted", "Demo Done", "Admitted"].map((s) => `<option value="${s}" ${l.status === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </td>
        <td data-label="Actions" style="white-space:nowrap;">
          <button type="button" class="btn btn--outline btn--sm js-lead-rec" data-id="${l.id}">Receipt</button>
          <button type="button" class="btn btn--danger btn--sm js-lead-del" data-id="${l.id}">Del</button>
        </td>
      </tr>
    `).join("");

    $$(".js-lead-status", tbody).forEach((s) => s.addEventListener("change", () => {
      const item = leads.find((x) => x.id === s.dataset.id);
      if (item) { item.status = s.value; saveStore(LS_LEADS, leads); showToast(`Status updated → ${s.value}`); }
    }));
    $$(".js-lead-del", tbody).forEach((b) => b.addEventListener("click", () => {
      leads = leads.filter((x) => x.id !== b.dataset.id);
      saveStore(LS_LEADS, leads);
      updateLeadBadges();
      renderLeadsTable();
      showToast("Lead removed");
    }));
    $$(".js-lead-rec", tbody).forEach((b) => b.addEventListener("click", () => {
      const item = leads.find((x) => x.id === b.dataset.id);
      if (!item) return;
      $("#recName").value = item.name;
      $("#recPhone").value = item.phone;
      const opt = [...$("#recCourse").options].find((o) => o.value === item.course);
      if (opt) { $("#recCourse").value = opt.value; $("#recTotal").value = opt.dataset.fee || "8000"; }
      switchStaffTab("receipt");
      syncReceiptPreview();
    }));
  }
  $("#leadSearch").addEventListener("input", renderLeadsTable);
  $("#leadStatusFilter").addEventListener("change", renderLeadsTable);
  $("#toggleAddLeadBtn").addEventListener("click", () => { $("#manualLeadForm").hidden = !$("#manualLeadForm").hidden; });
  $("#cancelAddLeadBtn").addEventListener("click", () => { $("#manualLeadForm").hidden = true; });
  $("#manualLeadForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#mLeadName").value.trim();
    const phone = $("#mLeadPhone").value.replace(/\D/g, "");
    if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
      showToast("Enter valid name and 10-digit phone number.");
      return;
    }
    addLead({ name, phone, course: $("#mLeadCourse").value, slot: $("#mLeadSlot").value, source: "Walk-in / Call" });
    $("#manualLeadForm").reset();
    $("#manualLeadForm").hidden = true;
    renderLeadsTable();
    showToast("Lead added!");
  });

  function buildLeadsCsv() {
    const header = ["Date", "Name", "Phone", "Course", "Slot", "Status", "Source", "Note"];
    const esc = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
    const rows = leads.map((l) => [l.date, l.name, l.phone, l.course, l.slot, l.status, l.source, l.note].map(esc).join(","));
    return [header.join(","), ...rows].join("\n");
  }
  $("#exportCsvBtn").addEventListener("click", () => {
    if (!leads.length) { showToast("No leads to export yet."); return; }
    const csv = buildLeadsCsv();
    triggerDownload(`mission-success-leads-${Date.now()}.csv`, csv, "text/csv;charset=utf-8");
    $("#csvTextArea").value = csv;
    showModal("csvModal");
  });
  $("#copyCsvBtn").addEventListener("click", () => copyText($("#csvTextArea").value, "CSV copied!"));

  // Receipt Generator
  function nextReceiptNo() {
    const yr = new Date().getFullYear();
    return `MS-${yr}-${String(receipts.length + 1).padStart(4, "0")}`;
  }
  let activeRecNo = nextReceiptNo();
  let activeRecDate = todayStr();

  function syncReceiptPreview() {
    const total = Math.max(0, Number($("#recTotal").value) || 0);
    const paid = Math.max(0, Number($("#recPaid").value) || 0);
    const due = Math.max(0, total - paid);
    $("#prevRecNo").textContent = activeRecNo;
    $("#prevRecDate").textContent = activeRecDate;
    $("#prevRecName").textContent = $("#recName").value.trim() || "—";
    $("#prevRecPhone").textContent = $("#recPhone").value ? `+91 ${$("#recPhone").value}` : "—";
    $("#prevRecCourse").textContent = $("#recCourse").value;
    $("#prevRecBatch").textContent = $("#recBatch").value;
    $("#prevRecMode").textContent = $("#recMode").value;
    $("#prevRecTotal").textContent = formatINR(total);
    $("#prevRecPaid").textContent = formatINR(paid);
    $("#prevRecDue").textContent = formatINR(due);
    $("#prevRecNote").textContent = $("#recNote").value.trim() || "Admission / Tuition Fee";
  }
  $("#recCourse").addEventListener("change", (e) => {
    const fee = e.target.selectedOptions[0]?.dataset.fee;
    if (fee) $("#recTotal").value = fee;
    syncReceiptPreview();
  });
  ["#recName", "#recPhone", "#recBatch", "#recTotal", "#recPaid", "#recMode", "#recNote"].forEach((sel) => {
    $(sel).addEventListener("input", syncReceiptPreview);
    $(sel).addEventListener("change", syncReceiptPreview);
  });
  $("#receiptForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#recName").value.trim();
    const phone = $("#recPhone").value.replace(/\D/g, "");
    if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
      showToast("Enter valid student name & 10-digit phone.");
      return;
    }
    const total = Math.max(0, Number($("#recTotal").value) || 0);
    const paid = Math.max(0, Number($("#recPaid").value) || 0);
    const rec = {
      no: nextReceiptNo(),
      date: todayStr(),
      name, phone,
      course: $("#recCourse").value,
      batch: $("#recBatch").value,
      total, paid, due: Math.max(0, total - paid),
      mode: $("#recMode").value,
      note: $("#recNote").value.trim() || "Admission / Tuition Fee"
    };
    receipts.unshift(rec);
    saveStore(LS_RECEIPTS, receipts);
    activeRecNo = rec.no;
    activeRecDate = rec.date;
    syncReceiptPreview();
    renderReceiptHistory();
    showToast(`Receipt ${rec.no} saved!`);
  });
  function renderReceiptHistory() {
    $("#receiptCount").textContent = String(receipts.length);
    const wrap = $("#receiptHistoryList");
    if (!receipts.length) {
      wrap.innerHTML = `<span style="font-size:0.78rem;color:#526275;">No receipts generated yet.</span>`;
      return;
    }
    wrap.innerHTML = receipts.slice(0, 12).map((r, i) => `
      <div class="rec-hist-item" data-ri="${i}">
        <span><strong>${escHtml(r.no)}</strong> • ${escHtml(r.name)}</span>
        <strong class="text-teal">${formatINR(r.paid)}</strong>
      </div>
    `).join("");
    $$(".rec-hist-item", wrap).forEach((el) => el.addEventListener("click", () => {
      const r = receipts[Number(el.dataset.ri)];
      activeRecNo = r.no;
      activeRecDate = r.date;
      $("#recName").value = r.name;
      $("#recPhone").value = r.phone;
      $("#recCourse").value = r.course;
      $("#recBatch").value = r.batch;
      $("#recTotal").value = r.total;
      $("#recPaid").value = r.paid;
      $("#recMode").value = r.mode;
      $("#recNote").value = r.note;
      syncReceiptPreview();
      showToast(`Loaded ${r.no}`);
    }));
  }
  $("#printReceiptBtn").addEventListener("click", () => {
    document.body.classList.add("printing-receipt");
    window.print();
    setTimeout(() => document.body.classList.remove("printing-receipt"), 400);
  });
  $("#copyReceiptBtn").addEventListener("click", () => {
    const txt = [
      `${inst.name.toUpperCase()} — FEE RECEIPT`,
      `Receipt No: ${$("#prevRecNo").textContent} | Date: ${$("#prevRecDate").textContent}`,
      `Student: ${$("#prevRecName").textContent} (${$("#prevRecPhone").textContent})`,
      `Course: ${$("#prevRecCourse").textContent}`,
      `Batch: ${$("#prevRecBatch").textContent}`,
      `Total Fee: ${$("#prevRecTotal").textContent} | Paid: ${$("#prevRecPaid").textContent} | Due: ${$("#prevRecDue").textContent}`,
      `Mode: ${$("#prevRecMode").textContent} | Note: ${$("#prevRecNote").textContent}`,
      `${inst.landmark}, Azimabad, ${inst.city}`
    ].join("\n");
    copyText(txt, "Receipt summary copied!");
  });

  syncReceiptPreview();
})();
