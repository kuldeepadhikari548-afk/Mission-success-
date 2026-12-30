(() => {
  "use strict";

  // -------------------------------------------------------
  // Data (real public facts + clearly marked demo samples)
  // -------------------------------------------------------
  const ROADMAPS = {
    ssc: {
      course: "SSC Foundation",
      summary: "Structured for SSC CGL, CHSL, MTS & GD — starting from arithmetic basics to timed mock speed.",
      slot: "Monday • 7:00 AM & 4:30 PM",
      steps: [
        { title: "Stage 1: Grassroot Basics", desc: "Number system, grammar rules & core reasoning logic" },
        { title: "Stage 2: Tier-1 Speed Drills", desc: "Topic-wise practice sheets & shortcut techniques" },
        { title: "Stage 3: Full Mock Analysis", desc: "Weekly paper discussion & accuracy improvement" }
      ]
    },
    railway: {
      course: "Railway Express",
      summary: "Built for RRB NTPC, Group D & ALP aspirants focusing on Science, Maths & rapid reasoning.",
      slot: "Tuesday • 8:00 AM & 5:30 PM",
      steps: [
        { title: "Stage 1: Maths & Reasoning Core", desc: "Concept classes with NCERT-based practice sets" },
        { title: "Stage 2: General Science Focus", desc: "Physics, Chemistry & Biology key exam concepts" },
        { title: "Stage 3: CBT-Pattern Practice", desc: "Time-bound question sets & current affairs revision" }
      ]
    },
    upsc: {
      course: "UPSC Foundation",
      summary: "Strong conceptual groundwork for Civil Services & general administrative competitive exams.",
      slot: "Wednesday • 10:30 AM & 6:00 PM",
      steps: [
        { title: "Stage 1: NCERT Pillar Building", desc: "Polity, History, Geography & Economy fundamentals" },
        { title: "Stage 2: Current Affairs Mapping", desc: "Linking daily news directly to GS syllabus themes" },
        { title: "Stage 3: Prelims & Answer Skills", desc: "MCQ elimination logic & structured writing basics" }
      ]
    }
  };

  const COURSES = [
    {
      id: "ssc-foundation",
      category: "ssc",
      tagLabel: "SSC Track",
      tagClass: "tag-ssc",
      mode: "Offline • Small Batch",
      title: "SSC CGL & CHSL Foundation",
      desc: "Complete Tier-1 & Tier-2 foundation built for college students and first-time aspirants.",
      duration: "8–10 Months (Sample)",
      fee: "Ask at Center",
      highlights: ["Quant, Reasoning, English & GS", "Structured printed notes", "Weekly revision quizzes"],
      modules: [
        "Quantitative Aptitude (Arithmetic + Advance Maths)",
        "General Intelligence & Reasoning (Verbal + Non-verbal)",
        "English Comprehension, Grammar & Vocabulary",
        "General Awareness (History, Polity, Science, Current Affairs)",
        "Previous Year Question (PYQ) Strategy Sessions"
      ]
    },
    {
      id: "ssc-gd-mts",
      category: "ssc",
      tagLabel: "SSC Track",
      tagClass: "tag-ssc",
      mode: "Offline • Focused Drill",
      title: "SSC MTS & GD Target Batch",
      desc: "Fast-paced, exam-specific preparation focused on accuracy and scoring high in core sections.",
      duration: "4–6 Months (Sample)",
      fee: "Ask at Center",
      highlights: ["Beginner-friendly explanations", "PYQ-based practice sheets", "Regular doubt-clearing"],
      modules: [
        "Core Elementary Mathematics & Fast Calculation",
        "Scoring Reasoning & Pattern Practice",
        "Static GK, Indian Constitution & Geography",
        "Language Section Practice (English / Grammar Basics)",
        "Timed Full-Length Mock Test Discussions"
      ]
    },
    {
      id: "rrb-ntpc",
      category: "railway",
      tagLabel: "Railway Track",
      tagClass: "tag-railway",
      mode: "Offline • Small Batch",
      title: "RRB NTPC & Group D Batch",
      desc: "Dedicated coaching for Railway recruitment exams with strong emphasis on Science and Maths.",
      duration: "6 Months (Sample)",
      fee: "Ask at Center",
      highlights: ["Special General Science classes", "CBT-style practice sets", "Current affairs capsules"],
      modules: [
        "Mathematics (Percentage, Profit/Loss, Time & Work, DI)",
        "General Science (Physics, Chemistry & Life Science)",
        "Logical Reasoning, Puzzles & Syllogism",
        "Railways GK, Static Facts & Current Events",
        "Accuracy & Speed Building Drills"
      ]
    },
    {
      id: "rrb-alp",
      category: "railway",
      tagLabel: "Railway Track",
      tagClass: "tag-railway",
      mode: "Offline • Evening Slot",
      title: "RRB ALP / Tech Foundation",
      desc: "Structured non-technical CBT prep covering maths, reasoning, and basic science fundamentals.",
      duration: "5–6 Months (Sample)",
      fee: "Ask at Center",
      highlights: ["Evening-friendly schedule", "Concept-first teaching", "Chapter-wise test review"],
      modules: [
        "Number System, Simplification & Geometry Basics",
        "Basic Science & Engineering Reasoning Concepts",
        "Analytical Reasoning & Data Interpretation",
        "Current Affairs & General Awareness Revision"
      ]
    },
    {
      id: "upsc-foundation",
      category: "upsc",
      tagLabel: "UPSC Track",
      tagClass: "tag-upsc",
      mode: "Offline • Guided Batch",
      title: "UPSC Civil Services Foundation",
      desc: "Step-by-step mentorship building solid conceptual foundations across General Studies subjects.",
      duration: "12 Months (Sample)",
      fee: "Ask at Center",
      highlights: ["Polity, Economy & Geography core", "Small-group mentorship", "Current affairs integration"],
      modules: [
        "Indian Polity, Governance & Constitutional Framework",
        "Modern, Medieval & Ancient Indian History",
        "Physical, Indian & World Geography",
        "Indian Economy & Environment Essentials",
        "CSAT Aptitude & Prelims Practice Workshops"
      ]
    },
    {
      id: "state-banking",
      category: "other",
      tagLabel: "Enquiry",
      tagClass: "tag-other",
      mode: "Confirm at Center",
      title: "OPSC, Banking & General Tutorials",
      desc: "Interested in Odisha state exams, Banking (IBPS/SBI), or foundational tutorials? Enquire for live batches.",
      duration: "Custom (Sample)",
      fee: "Confirm Availability",
      highlights: ["Check current batch intake", "School & college foundations", "Personal counselling slot"],
      modules: [
        "Quantitative Aptitude & Data Interpretation Foundations",
        "General Studies & Odisha Regional Awareness",
        "Reasoning Ability & Verbal Basics",
        "Guidance on Exam Calendar & Syllabus Planning"
      ]
    }
  ];

  const BATCHES = [
    { name: "SSC CGL / CHSL Foundation", slot: "morning", time: "6:30 AM – 8:30 AM", level: "Beginners", focus: "Maths + Reasoning", status: "Open", statusCls: "seat-open" },
    { name: "RRB NTPC & Group D", slot: "morning", time: "8:30 AM – 10:15 AM", level: "All Levels", focus: "Science + Maths", status: "Few Seats", statusCls: "seat-few" },
    { name: "UPSC GS Foundation", slot: "day", time: "10:30 AM – 12:45 PM", level: "Foundation", focus: "Polity + History", status: "Open", statusCls: "seat-open" },
    { name: "SSC MTS / GD Target", slot: "day", time: "1:00 PM – 2:45 PM", level: "Crash / Regular", focus: "PYQ Practice", status: "Starting Soon", statusCls: "seat-soon" },
    { name: "SSC Combined Evening", slot: "evening", time: "4:30 PM – 6:30 PM", level: "College Students", focus: "English + Quant", status: "Few Seats", statusCls: "seat-few" },
    { name: "Railway ALP / Tech CBT", slot: "evening", time: "6:45 PM – 8:30 PM", level: "All Levels", focus: "Reasoning + GS", status: "Open", statusCls: "seat-open" }
  ];

  const QUIZ_QUESTIONS = [
    {
      cat: "Odisha GK • SSC / Railway",
      q: "Chandipur Beach, famous for its receding sea water near Balasore, lies on the coast of which water body?",
      options: ["Arabian Sea", "Bay of Bengal", "Indian Ocean (Lakshadweep)", "Chilika Lagoon"],
      answer: 1,
      explain: "Chandipur Beach in Balasore district is situated along the Bay of Bengal and is known for its unique receding tide phenomenon."
    },
    {
      cat: "Quantitative Aptitude • SSC",
      q: "If a student walks at 6 km/h instead of 4 km/h, they cover 10 km more in the same time. What is the time taken?",
      options: ["3 hours", "4 hours", "5 hours", "6 hours"],
      answer: 2,
      explain: "Difference in speed = 6 − 4 = 2 km/h. Extra distance = 10 km. Time = 10 / 2 = 5 hours."
    },
    {
      cat: "Indian Polity • UPSC / SSC",
      q: "Which Article of the Indian Constitution deals with the Right to Equality before the law?",
      options: ["Article 14", "Article 19", "Article 21", "Article 32"],
      answer: 0,
      explain: "Article 14 guarantees equality before the law and equal protection of the laws within the territory of India."
    },
    {
      cat: "General Science • Railway",
      q: "What is the SI unit of electrical resistance?",
      options: ["Watt", "Volt", "Ampere", "Ohm"],
      answer: 3,
      explain: "The SI unit of electrical resistance is the Ohm (Ω). Volt is potential difference, Ampere is current, and Watt is power."
    },
    {
      cat: "Reasoning • SSC / Railway",
      q: "Find the next number in the series: 3, 7, 15, 31, ?",
      options: ["47", "55", "63", "65"],
      answer: 2,
      explain: "Each term follows (previous × 2) + 1: 3→7, 7→15, 15→31, 31×2+1 = 63."
    }
  ];

  const FAQS = [
    {
      q: "Where exactly is Mission Success located in Balasore?",
      a: "The center is located near Sarpmind College, Azimabad, Balasore, Odisha – 756001. You can copy the address from the Contact section above."
    },
    {
      q: "What are the daily opening timings?",
      a: "Public listings show Mission Success operates Monday to Saturday from 6:00 AM to 10:00 PM. It remains closed on Sundays."
    },
    {
      q: "Which competitive exams are covered here?",
      a: "Core focus areas include SSC (CGL, CHSL, MTS, GD), Railway (RRB NTPC, Group D, ALP), and UPSC foundation guidance, alongside general tutorials. For OPSC or Banking batches, please confirm live availability at the center."
    },
    {
      q: "I am a beginner — can I join without prior coaching?",
      a: "Yes. Public student feedback specifically highlights grassroot-level conceptual teaching designed to build fundamentals for beginners."
    },
    {
      q: "How do I check exact fees and attend a demo class?",
      a: "This preview uses placeholder fee/contact details. On the live website, students can tap 'Book Free Demo' or message directly on WhatsApp to confirm current fees and seat availability."
    }
  ];

  // Lightweight EN / ଓଡ଼ିଆ switcher for primary chrome labels
  const I18N = {
    en: {
      brandName: "Mission Success",
      brandSub: "Azimabad, Balasore • ଓଡ଼ିଶା",
      navCourses: "Courses",
      navWhy: "Why Us",
      navBatches: "Batches",
      navMock: "Mock Test",
      navFaq: "FAQ",
      navContact: "Contact",
      ctaDemo: "Book Free Demo",
      ctaDemoFull: "Book Free Demo Class",
      ctaMock: "Try 3-Min Mock Test",
      eyebrowCourses: "STRUCTURED PROGRAMS",
      headingCourses: "Target-Oriented Courses for Govt. Exams",
      eyebrowWhy: "WHY STUDENTS CHOOSE US",
      headingWhy: "Built Around Concept Clarity & Personal Attention",
      eyebrowBatches: "TIMETABLE (SAMPLE)",
      headingBatches: "Upcoming Offline Batch Slots",
      eyebrowMock: "INTERACTIVE FEATURE DEMO",
      headingMock: "Test Your Exam Readiness in 3 Minutes",
      eyebrowContact: "VISIT & ENQUIRE",
      headingContact: "Start Your Preparation in Azimabad"
    },
    or: {
      brandName: "ମିଶନ୍ ସକ୍ସେସ୍",
      brandSub: "ଅଜିମାବାଦ, ବାଲେଶ୍ୱର • ଓଡ଼ିଶା",
      navCourses: "କୋର୍ସଗୁଡ଼ିକ",
      navWhy: "ଆମ ବିଷୟରେ",
      navBatches: "ବ୍ୟାଚ୍ ସମୟ",
      navMock: "ମକ୍ ଟେଷ୍ଟ",
      navFaq: "ପ୍ରଶ୍ନୋତ୍ତର",
      navContact: "ଯୋଗାଯୋଗ",
      ctaDemo: "ମାଗଣା ଡେମୋ",
      ctaDemoFull: "ମାଗଣା ଡେମୋ କ୍ଲାସ୍ ବୁକ୍ କରନ୍ତୁ",
      ctaMock: "୩-ମିନିଟ୍ ମକ୍ ଟେଷ୍ଟ",
      eyebrowCourses: "ଆମର ପାଠ୍ୟକ୍ରମ",
      headingCourses: "ସରକାରୀ ଚାକିରି ପରୀକ୍ଷା ପାଇଁ କୋର୍ସ",
      eyebrowWhy: "କାହିଁକି ମିଶନ୍ ସକ୍ସେସ୍",
      headingWhy: "ମୌଳିକ ଶିକ୍ଷା ଓ ବ୍ୟକ୍ତିଗତ ଧ୍ୟାନ",
      eyebrowBatches: "ସମୟ ସାରଣୀ (ନମୁନା)",
      headingBatches: "ଆଗାମୀ ଅଫଲାଇନ୍ ବ୍ୟାଚ୍",
      eyebrowMock: "ଇଣ୍ଟରାକ୍ଟିଭ୍ ଫିଚର୍",
      headingMock: "୩ ମିନିଟରେ ନିଜ ପ୍ରସ୍ତୁତି ଯାଞ୍ଚ କରନ୍ତୁ",
      eyebrowContact: "ଯୋଗାଯୋଗ କରନ୍ତୁ",
      headingContact: "ଅଜିମାବାଦରେ ଆପଣଙ୍କ ପ୍ରସ୍ତୁତି ଆରମ୍ଭ କରନ୍ତୁ"
    }
  };

  // -------------------------------------------------------
  // Helpers
  // -------------------------------------------------------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2900);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("Copy unavailable — please select text manually.");
    }
    ta.remove();
  }

  // -------------------------------------------------------
  // Header, Demo Ribbon, Mobile Nav & Live Open Status
  // -------------------------------------------------------
  $("#closeRibbon").addEventListener("click", () => {
    $("#demoRibbon").hidden = true;
  });

  window.addEventListener("scroll", () => {
    $("#siteHeader").classList.toggle("is-scrolled", window.scrollY > 12);
  }, { passive: true });

  const menuBtn = $("#menuBtn");
  const mobileDrawer = $("#mobileDrawer");
  menuBtn.addEventListener("click", () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  $$("#mobileDrawer a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  function updateLiveStatus() {
    const badge = $("#liveStatusBadge");
    const text = $("#liveStatusText");
    const now = new Date();
    const day = now.getDay(); // 0 = Sun
    const hour = now.getHours();
    const isOpen = day >= 1 && day <= 6 && hour >= 6 && hour < 22;
    if (isOpen) {
      badge.classList.remove("is-closed");
      text.textContent = "Open Now • Till 10:00 PM";
    } else if (day === 0) {
      badge.classList.add("is-closed");
      text.textContent = "Closed Today • Opens Mon 6 AM";
    } else {
      badge.classList.add("is-closed");
      text.textContent = "Opens at 6:00 AM (Mon–Sat)";
    }
  }
  updateLiveStatus();

  // Language switcher
  let currentLang = "en";
  $("#langToggle").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "or" : "en";
    $$(".lang-toggle__opt").forEach((opt) => {
      opt.classList.toggle("is-active", opt.dataset.lang === currentLang);
    });
    const dict = I18N[currentLang];
    $$("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (dict[key]) node.textContent = dict[key];
    });
    showToast(currentLang === "or" ? "ଓଡ଼ିଆ ଶୀର୍ଷକ ସକ୍ରିୟ ହେଲା" : "Switched to English labels");
  });

  // -------------------------------------------------------
  // Hero Roadmap Tabs
  // -------------------------------------------------------
  function renderRoadmap(trackKey) {
    const data = ROADMAPS[trackKey];
    const body = $("#roadmapBody");
    body.innerHTML = `
      <p class="roadmap-summary">${data.summary}</p>
      <ul class="roadmap-steps">
        ${data.steps.map((s, i) => `
          <li class="roadmap-step">
            <span class="roadmap-num">${i + 1}</span>
            <div><strong>${s.title}</strong><span>${s.desc}</span></div>
          </li>
        `).join("")}
      </ul>
    `;
    $("#roadmapDate").textContent = data.slot;
    $("#roadmapCta").dataset.course = data.course;
  }

  $$(".roadmap-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".roadmap-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderRoadmap(tab.dataset.track);
    });
  });
  renderRoadmap("ssc");

  // -------------------------------------------------------
  // Animated Counters
  // -------------------------------------------------------
  const counters = $$(".counter");
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach((c) => counterObserver.observe(c));

  // -------------------------------------------------------
  // Courses Grid & Syllabus Modal
  // -------------------------------------------------------
  function renderCourses(filter = "all") {
    const list = filter === "all" ? COURSES : COURSES.filter((c) => c.category === filter);
    const grid = $("#coursesGrid");
    grid.innerHTML = list.map((c) => `
      <article class="course-card">
        <div class="course-card__top">
          <span class="course-tag ${c.tagClass}">${c.tagLabel}</span>
          <span class="course-mode">${c.mode}</span>
        </div>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <ul class="course-highlights">
          ${c.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="course-card__foot">
          <div class="course-meta-row">
            <div class="course-fee">
              <strong>${c.fee}</strong>
              <small> • Offline</small>
            </div>
            <span class="course-dur">${c.duration}</span>
          </div>
          <div class="course-btns">
            <button type="button" class="btn btn--outline btn--sm js-view-syllabus" data-id="${c.id}">View Syllabus</button>
            <button type="button" class="btn btn--navy btn--sm open-demo-modal" data-course="${c.title}">Enquire</button>
          </div>
        </div>
      </article>
    `).join("");

    // Bind syllabus buttons & demo modal buttons inside re-rendered grid
    $$(".js-view-syllabus", grid).forEach((btn) => {
      btn.addEventListener("click", () => openSyllabus(btn.dataset.id));
    });
    $$(".open-demo-modal", grid).forEach((btn) => {
      btn.addEventListener("click", () => openDemoModal(btn.dataset.course));
    });
  }

  $$(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $$(".filter-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      renderCourses(pill.dataset.filter);
    });
  });
  renderCourses("all");

  // -------------------------------------------------------
  // Batch Timetable
  // -------------------------------------------------------
  function renderBatches(slot = "all") {
    const list = slot === "all" ? BATCHES : BATCHES.filter((b) => b.slot === slot);
    const tbody = $("#batchTableBody");
    tbody.innerHTML = list.map((b) => `
      <tr>
        <td><strong>${b.name}</strong></td>
        <td>${b.time}</td>
        <td>${b.level}</td>
        <td>${b.focus}</td>
        <td><span class="seat-badge ${b.statusCls}">● ${b.status}</span></td>
        <td>
          <button type="button" class="btn btn--amber btn--sm open-demo-modal" data-course="${b.name}">
            Book Demo
          </button>
        </td>
      </tr>
    `).join("");

    $$(".open-demo-modal", tbody).forEach((btn) => {
      btn.addEventListener("click", () => openDemoModal(btn.dataset.course));
    });
  }

  $$(".batch-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $$(".batch-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      renderBatches(pill.dataset.slot);
    });
  });
  renderBatches("all");

  // -------------------------------------------------------
  // Interactive 5-Question Mock Test
  // -------------------------------------------------------
  const quizCard = $("#quizCard");
  let qIndex = 0;
  let score = 0;
  let timeLeft = 180;
  let quizInterval = null;
  let answered = false;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderQuizStart() {
    clearInterval(quizInterval);
    quizCard.innerHTML = `
      <div class="quiz-start">
        <div class="quiz-start-ico" aria-hidden="true">🎯</div>
        <h3>Quick SSC / Railway / Odisha GK Quiz</h3>
        <p>5 handpicked questions with instant explanations. Check your readiness right now — no sign-up required.</p>
        <button type="button" class="btn btn--amber btn--lg" id="startQuizBtn">Start 3-Min Mock Test</button>
      </div>
    `;
    $("#startQuizBtn").addEventListener("click", () => {
      qIndex = 0;
      score = 0;
      timeLeft = 180;
      answered = false;
      startQuizTimer();
      renderQuestion();
    });
  }

  function startQuizTimer() {
    clearInterval(quizInterval);
    quizInterval = setInterval(() => {
      timeLeft -= 1;
      const timerEl = $("#quizTimer");
      if (timerEl) {
        timerEl.textContent = formatTime(Math.max(0, timeLeft));
        timerEl.classList.toggle("is-low", timeLeft <= 30);
      }
      if (timeLeft <= 0) {
        clearInterval(quizInterval);
        renderQuizResult(true);
      }
    }, 1000);
  }

  function renderQuestion() {
    const item = QUIZ_QUESTIONS[qIndex];
    const pct = ((qIndex + 1) / QUIZ_QUESTIONS.length) * 100;
    const keys = ["A", "B", "C", "D"];
    answered = false;

    quizCard.innerHTML = `
      <div class="quiz-top">
        <span class="quiz-progress-meta">Question ${qIndex + 1} of ${QUIZ_QUESTIONS.length}</span>
        <span class="quiz-timer ${timeLeft <= 30 ? "is-low" : ""}" id="quizTimer">${formatTime(timeLeft)}</span>
      </div>
      <div class="quiz-bar"><div class="quiz-bar__fill" style="width:${pct}%"></div></div>
      <span class="quiz-cat">${item.cat}</span>
      <h3 class="quiz-question">${item.q}</h3>
      <div class="quiz-options">
        ${item.options.map((opt, idx) => `
          <button type="button" class="quiz-opt" data-idx="${idx}">
            <span class="quiz-opt-key">${keys[idx]}</span>
            <span>${opt}</span>
          </button>
        `).join("")}
      </div>
      <div id="quizFeedback"></div>
      <div class="quiz-actions">
        <button type="button" class="btn btn--outline btn--sm" id="quitQuizBtn">Restart</button>
        <button type="button" class="btn btn--navy btn--sm" id="nextQuizBtn" hidden>
          ${qIndex === QUIZ_QUESTIONS.length - 1 ? "See Score" : "Next Question →"}
        </button>
      </div>
    `;

    $$(".quiz-opt", quizCard).forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.idx);
        const correct = item.answer;
        if (chosen === correct) score += 1;

        $$(".quiz-opt", quizCard).forEach((o, i) => {
          o.disabled = true;
          if (i === correct) o.classList.add("is-correct");
          if (i === chosen && chosen !== correct) o.classList.add("is-wrong");
        });

        $("#quizFeedback").innerHTML = `
          <div class="quiz-explain">
            <strong>${chosen === correct ? "Correct!" : "Not quite."}</strong> ${item.explain}
          </div>
        `;
        $("#nextQuizBtn").hidden = false;
      });
    });

    $("#quitQuizBtn").addEventListener("click", renderQuizStart);
    $("#nextQuizBtn").addEventListener("click", () => {
      if (qIndex < QUIZ_QUESTIONS.length - 1) {
        qIndex += 1;
        renderQuestion();
      } else {
        clearInterval(quizInterval);
        renderQuizResult(false);
      }
    });
  }

  function renderQuizResult(timedOut) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    let title = "Solid Start — Keep Building!";
    let msg = "Join a foundation demo class at Mission Success to sharpen fundamentals and speed.";
    if (score >= 4) {
      title = "Strong Exam Readiness!";
      msg = "Great accuracy! Regular full-length mock analysis can push you comfortably above cutoff.";
    } else if (score === 3) {
      title = "Good Effort — Almost There!";
      msg = "Structured notes and weekly revision practice can turn your 60% into 85%+ consistency.";
    }
    if (timedOut) title = "Time's Up! Here's Your Score";

    quizCard.innerHTML = `
      <div class="quiz-result">
        <div class="score-ring" style="--pct:${pct}">
          <div class="score-ring__inner">${score}/${QUIZ_QUESTIONS.length}</div>
        </div>
        <h3>${title}</h3>
        <p>${msg}</p>
        <div class="quiz-result-btns">
          <button type="button" class="btn btn--amber" id="resultBookBtn">Book Free Demo Class</button>
          <button type="button" class="btn btn--outline" id="retakeQuizBtn">Retake Quiz</button>
        </div>
      </div>
    `;
    $("#retakeQuizBtn").addEventListener("click", renderQuizStart);
    $("#resultBookBtn").addEventListener("click", () => openDemoModal("SSC Foundation"));
  }
  renderQuizStart();

  // -------------------------------------------------------
  // FAQ Accordion
  // -------------------------------------------------------
  const acc = $("#faqAccordion");
  acc.innerHTML = FAQS.map((f, i) => `
    <div class="acc-item ${i === 0 ? "is-open" : ""}">
      <button type="button" class="acc-trigger" aria-expanded="${i === 0 ? "true" : "false"}">
        <span>${f.q}</span>
        <span class="acc-icon" aria-hidden="true">+</span>
      </button>
      <div class="acc-panel" ${i === 0 ? "" : "hidden"}>
        <p>${f.a}</p>
      </div>
    </div>
  `).join("");

  $$(".acc-trigger", acc).forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const panel = btn.nextElementSibling;
      const isOpen = item.classList.contains("is-open");

      $$(".acc-item", acc).forEach((other) => {
        other.classList.remove("is-open");
        $(".acc-trigger", other).setAttribute("aria-expanded", "false");
        $(".acc-panel", other).hidden = true;
      });

      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });

  // -------------------------------------------------------
  // Modals (Syllabus & Free Demo)
  // -------------------------------------------------------
  function showModal(id) {
    const el = document.getElementById(id);
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  $$("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  $$(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $$(".modal-backdrop").forEach((b) => {
        if (!b.hidden) closeModal(b.id);
      });
    }
  });

  function openSyllabus(courseId) {
    const c = COURSES.find((item) => item.id === courseId);
    if (!c) return;
    $("#syllabusBadge").textContent = c.tagLabel;
    $("#syllabusTitle").textContent = c.title;
    $("#syllabusDesc").textContent = c.desc;
    $("#syllabusMeta").innerHTML = `
      <span>${c.mode}</span>
      <span>${c.duration}</span>
      <span>Fees: ${c.fee}</span>
    `;
    $("#syllabusList").innerHTML = c.modules.map((m) => `<li>${m}</li>`).join("");
    $("#syllabusBookBtn").onclick = () => {
      closeModal("syllabusModal");
      openDemoModal(c.title);
    };
    showModal("syllabusModal");
  }

  function openDemoModal(courseName = "SSC Foundation") {
    $("#demoModalForm").hidden = false;
    $("#demoModalSuccess").hidden = true;
    $("#errModalName").textContent = "";
    $("#errModalPhone").textContent = "";

    const select = $("#modalCourse");
    const lower = courseName.toLowerCase();
    if (lower.includes("rrb") || lower.includes("railway")) {
      select.value = "Railway Express";
    } else if (lower.includes("upsc")) {
      select.value = "UPSC Foundation";
    } else if (lower.includes("opsc") || lower.includes("banking") || lower.includes("tutorial")) {
      select.value = "OPSC / Banking";
    } else {
      select.value = "SSC Foundation";
    }
    showModal("demoModal");
  }

  $$(".open-demo-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      openDemoModal(btn.dataset.course);
    });
  });

  $("#demoModalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#modalName").value.trim();
    const phone = $("#modalPhone").value.replace(/\D/g, "");
    let ok = true;

    $("#errModalName").textContent = "";
    $("#errModalPhone").textContent = "";

    if (name.length < 2) {
      $("#errModalName").textContent = "Please enter your name.";
      ok = false;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      $("#errModalPhone").textContent = "Enter a valid 10-digit Indian mobile number.";
      ok = false;
    }
    if (!ok) return;

    const course = $("#modalCourse").value;
    const day = $("#modalDay").value;
    $("#demoModalForm").hidden = true;
    $("#demoModalSuccess").hidden = false;
    $("#demoModalSuccessText").textContent =
      `Thanks, ${name}! Your demo preview request for "${course}" (${day}) is ready. On the live site, this directly notifies the institute on WhatsApp/SMS.`;
    showToast("Demo class request previewed!");
  });

  // -------------------------------------------------------
  // Contact Address Copy & Enquiry Form
  // -------------------------------------------------------
  $("#copyAddressBtn").addEventListener("click", () => {
    copyText(
      "Mission Success, Near Sarpmind College, Azimabad, Balasore, Odisha 756001",
      "Address copied!"
    );
  });

  let lastWaMsg = "";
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

    if (name.length < 2) {
      $("#errName").textContent = "Please enter your full name.";
      ok = false;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      $("#errPhone").textContent = "Enter a valid 10-digit mobile number.";
      ok = false;
    }
    if (!ok) return;

    lastWaMsg = [
      "Namaste Mission Success Team,",
      `Name: ${name}`,
      `Phone: +91 ${phone}`,
      `Exam: ${course}`,
      `Preferred Batch: ${slot}`,
      note ? `Note: ${note}` : "",
      "Please share latest batch timing & fee details."
    ].filter(Boolean).join("\n");

    $("#successSummary").textContent =
      `Thank you, ${name}. Here is the instant WhatsApp enquiry message generated for "${course}".`;
    $("#waMessageText").textContent = lastWaMsg;
    $("#enquiryForm").hidden = true;
    $("#enquirySuccess").hidden = false;
    showToast("Enquiry preview ready!");
  });

  $("#copyWaBtn").addEventListener("click", () => {
    copyText(lastWaMsg, "WhatsApp message copied!");
  });

  $("#resetFormBtn").addEventListener("click", () => {
    $("#enquiryForm").reset();
    $("#enquiryForm").hidden = false;
    $("#enquirySuccess").hidden = true;
  });

  // Only numeric input in phone fields
  ["#enqPhone", "#modalPhone"].forEach((sel) => {
    $(sel).addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
    });
  });
})();
