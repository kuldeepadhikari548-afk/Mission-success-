/**
 * ============================================================
 *  MISSION SUCCESS — SINGLE SOURCE OF TRUTH CONFIG FILE
 * ============================================================
 *  Real details milne ke baad SIRF IS FILE ko edit karein.
 *  Phone, WhatsApp, Email, Fees, Batches, Notices, Faculty,
 *  Toppers, Gallery & FAQs poore website pe automatically
 *  update ho jaayenge!
 *
 *  Photo lagane ke liye:
 *  1. `assets/` folder me photo save karein (e.g. assets/faculty-1.jpg)
 *  2. Neeche `photo: ""` ki jagah `photo: "assets/faculty-1.jpg"` likhein.
 *     Khali rehne par clean monogram / vector artwork dikhega.
 */

window.MS_CONFIG = {
  institute: {
    name: "Mission Success",
    odiaName: "ମିଶନ୍ ସକ୍ସେସ୍",
    tagline: "Competitive Exam Coaching • SSC, Railway & UPSC",
    city: "Balasore",
    state: "Odisha",
    pin: "756001",
    landmark: "Near Sarpmind College",
    street: "Azimabad, Balasore, Odisha – 756001",
    fullAddress: "Mission Success, Near Sarpmind College, Azimabad, Balasore, Odisha – 756001",
    // Official contact details (replace once confirmed by the owner)
    phoneDisplay: "+91 XXXXX XXXXX",
    phoneRaw: "",        // e.g. "919876543210" (without + or spaces)
    whatsappRaw: "",     // e.g. "919876543210"
    email: "info@missionsuccessbalasore.in",
    websiteDomain: "missionsuccessbalasore.in",
    altDomain: "missionsuccessbls.com",
    // Verified public hours & rating
    timingsLabel: "Mon – Sat: 6:00 AM – 10:00 PM",
    sundayLabel: "Sunday: Closed",
    openHour: 6,         // 24h format
    closeHour: 22,       // 24h format
    rating: 4.8,
    reviewCount: 140,
    ratingSource: "Justdial Public Reviews",
    // Optional Google Maps link (paste real link later)
    mapsLink: "",
    social: {
      facebook: "",
      instagram: "",
      youtube: "",
      telegram: ""
    }
  },

  // Top notice ticker (set active: false to hide)
  ticker: {
    active: true,
    badge: "LATEST",
    text: "New SSC CGL/CHSL & RRB NTPC Foundation batches open in Azimabad • Free 3-min online mock test & syllabus PDFs live now!"
  },

  // Hero exam roadmap tracks
  roadmaps: {
    ssc: {
      course: "SSC CGL & CHSL Foundation",
      summary: "Structured for SSC CGL, CHSL, MTS & GD — starting from arithmetic basics to timed mock speed.",
      slot: "Mon–Sat • 6:30 AM & 4:30 PM",
      steps: [
        { title: "Stage 1: Grassroot Basics", desc: "Number system, grammar rules & core reasoning logic" },
        { title: "Stage 2: Tier-1 Speed Drills", desc: "Topic-wise practice sheets & shortcut techniques" },
        { title: "Stage 3: Full Mock Analysis", desc: "Weekly paper discussion & accuracy improvement" }
      ]
    },
    railway: {
      course: "RRB NTPC & Group D Batch",
      summary: "Built for RRB NTPC, Group D & ALP aspirants focusing on Science, Maths & rapid reasoning.",
      slot: "Mon–Sat • 8:30 AM & 6:45 PM",
      steps: [
        { title: "Stage 1: Maths & Reasoning Core", desc: "Concept classes with NCERT-based practice sets" },
        { title: "Stage 2: General Science Focus", desc: "Physics, Chemistry & Biology key exam concepts" },
        { title: "Stage 3: CBT-Pattern Practice", desc: "Time-bound question sets & current affairs revision" }
      ]
    },
    upsc: {
      course: "UPSC Civil Services Foundation",
      summary: "Strong conceptual groundwork for Civil Services & general administrative competitive exams.",
      slot: "Mon–Sat • 10:30 AM Slot",
      steps: [
        { title: "Stage 1: NCERT Pillar Building", desc: "Polity, History, Geography & Economy fundamentals" },
        { title: "Stage 2: Current Affairs Mapping", desc: "Linking daily news directly to GS syllabus themes" },
        { title: "Stage 3: Prelims & Answer Skills", desc: "MCQ elimination logic & structured writing basics" }
      ]
    }
  },

  // Courses & fee structure (replace fee strings with official fees)
  courses: [
    {
      id: "ssc-foundation",
      category: "ssc",
      tagLabel: "SSC Track",
      tagClass: "tag-ssc",
      mode: "Offline • Small Batch",
      title: "SSC CGL & CHSL Foundation",
      desc: "Complete Tier-1 & Tier-2 foundation built for college students and first-time aspirants.",
      duration: "8–10 Months",
      fee: "Fee at Center",
      feeNumeric: 8000, // default used in receipt generator (edit anytime)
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
      duration: "4–6 Months",
      fee: "Fee at Center",
      feeNumeric: 5500,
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
      duration: "6 Months",
      fee: "Fee at Center",
      feeNumeric: 6500,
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
      duration: "5–6 Months",
      fee: "Fee at Center",
      feeNumeric: 6500,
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
      duration: "12 Months",
      fee: "Fee at Center",
      feeNumeric: 15000,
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
      duration: "Custom Track",
      fee: "Confirm at Center",
      feeNumeric: 6000,
      highlights: ["Check current batch intake", "School & college foundations", "Personal counselling slot"],
      modules: [
        "Quantitative Aptitude & Data Interpretation Foundations",
        "General Studies & Odisha Regional Awareness",
        "Reasoning Ability & Verbal Basics",
        "Guidance on Exam Calendar & Syllabus Planning"
      ]
    }
  ],

  // Offline Batch Timetable (edit timings & seat status here)
  batches: [
    { name: "SSC CGL / CHSL Foundation", slot: "morning", time: "6:30 AM – 8:30 AM", level: "Beginners", focus: "Maths + Reasoning", status: "Open", statusCls: "seat-open" },
    { name: "RRB NTPC & Group D", slot: "morning", time: "8:30 AM – 10:15 AM", level: "All Levels", focus: "Science + Maths", status: "Few Seats", statusCls: "seat-few" },
    { name: "UPSC GS Foundation", slot: "day", time: "10:30 AM – 12:45 PM", level: "Foundation", focus: "Polity + History", status: "Open", statusCls: "seat-open" },
    { name: "SSC MTS / GD Target", slot: "day", time: "1:00 PM – 2:45 PM", level: "Target Batch", focus: "PYQ Practice", status: "Starting Soon", statusCls: "seat-soon" },
    { name: "SSC Combined Evening", slot: "evening", time: "4:30 PM – 6:30 PM", level: "College Students", focus: "English + Quant", status: "Few Seats", statusCls: "seat-few" },
    { name: "Railway ALP / Tech CBT", slot: "evening", time: "6:45 PM – 8:30 PM", level: "All Levels", focus: "Reasoning + GS", status: "Open", statusCls: "seat-open" }
  ],

  // Exam Notifications & Notice Board (pinned shows first)
  notices: [
    {
      id: "n1",
      category: "Institute",
      pinned: true,
      date: "Update in config.js",
      title: "New Morning & Evening Orientation Batches Open",
      summary: "Visit the Azimabad center between 6 AM – 10 PM (Mon–Sat) to attend a free demo session for SSC, Railway or UPSC.",
      details: "Bring a notebook and your latest qualification details. Students starting from scratch will receive a personalized 6-month roadmap during counselling."
    },
    {
      id: "n2",
      category: "SSC",
      pinned: true,
      date: "Exam Alert",
      title: "SSC CGL / CHSL / MTS Calendar Check",
      summary: "Keep track of official SSC notifications at ssc.gov.in — start arithmetic & reasoning basics early.",
      details: "Edit this notice in config.js with exact application start/end dates, exam dates, and link to your official classroom announcement."
    },
    {
      id: "n3",
      category: "Railway",
      pinned: false,
      date: "Exam Alert",
      title: "RRB NTPC, Group D & ALP Science Revision Drive",
      summary: "Focused Physics, Chemistry & Biology practice modules designed for CBT-1 & CBT-2 speed.",
      details: "Ideal for aspirants targeting East Coast Railway and national zones. Confirm exact weekly test dates at the reception desk."
    },
    {
      id: "n4",
      category: "UPSC",
      pinned: false,
      date: "Academic",
      title: "NCERT Foundation Reading Plan for Civil Services",
      summary: "Structured chapter sequence covering Polity (Class 9–12), Geography, History & basic Economy.",
      details: "Ask faculty during the day batch (10:30 AM) for the printed reading checklist and weekly current-affairs discussion guide."
    },
    {
      id: "n5",
      category: "Institute",
      pinned: false,
      date: "Schedule",
      title: "Weekly Sunday Self-Revision Advisory",
      summary: "Center remains closed on Sundays. Use Sundays for full-length practice sets and error-log revision.",
      details: "Bring your toughest unsolved questions every Monday morning for quick faculty doubt resolution."
    }
  ],

  // Free Study Material & Downloadable Revision Sheets
  // Add real `pdfUrl: "assets/notes/file.pdf"` anytime; when blank, built-in preview + download works!
  materials: [
    {
      id: "mat-ssc-quant",
      category: "SSC",
      type: "Formula Sheet",
      title: "SSC Quant Core Formulas & Shortcuts",
      pages: "Quick Sheet",
      desc: "Percentage, Profit & Loss, SI/CI, Ratio, Time & Work, and Train speed conversions.",
      pdfUrl: "",
      content: [
        "1. SPEED CONVERSION: km/h → m/s multiply by 5/18 | m/s → km/h multiply by 18/5.",
        "2. PERCENTAGE CHANGE: Net % = a + b + (a×b)/100.",
        "3. PROFIT & LOSS: Profit % = (Profit / CP) × 100 | SP = CP × (100 + P%)/100.",
        "4. SIMPLE INTEREST: SI = (P × R × T) / 100.",
        "5. COMPOUND INTEREST (2 yrs): Difference CI − SI = P × (R/100)².",
        "6. TIME & WORK: Combined 1-day work = 1/A + 1/B | Average Speed = 2xy/(x+y) for equal distances.",
        "7. RATIO TRICK: If A:B and B:C given, equalize B to combine A:B:C."
      ]
    },
    {
      id: "mat-rail-sci",
      category: "Railway",
      type: "One-Liner Notes",
      title: "Railway General Science High-Yield Facts",
      pages: "Quick Sheet",
      desc: "SI units, mirrors, chemical symbols, human body organs & vitamins asked repeatedly in RRB.",
      pdfUrl: "",
      content: [
        "• SI Units: Force = Newton | Power = Watt | Resistance = Ohm | Current = Ampere | Pressure = Pascal.",
        "• Mirrors: Rear-view = Convex | Headlight / Shaving / Dentist = Concave.",
        "• Chemical Symbols: Gold = Au | Silver = Ag | Iron = Fe | Sodium = Na | Potassium = K | Mercury = Hg.",
        "• Human Body: Insulin → Pancreas | Bile → Liver | Largest organ → Skin | Master gland → Pituitary.",
        "• Acids: Lemon = Citric | Vinegar = Acetic | Tamarind = Tartaric | Curd = Lactic."
      ]
    },
    {
      id: "mat-odisha-gk",
      category: "Odisha GK",
      type: "Revision Pack",
      title: "Odisha & Balasore Essential Static GK",
      pages: "Quick Sheet",
      desc: "Must-know geography, parks, rivers, heritage & East Coast Railway facts for Odisha aspirants.",
      pdfUrl: "",
      content: [
        "• Balasore Highlights: Chandipur Beach (Bay of Bengal), Panchalingeswar, Khirachora Gopinath Temple.",
        "• National Parks: Similipal (Mayurbhanj) & Bhitarkanika (Kendrapara).",
        "• Chilika Lake: Asia's largest brackish water lagoon (Puri, Khordha, Ganjam districts).",
        "• East Coast Railway (ECoR): Headquarters at Bhubaneswar (formed 2003).",
        "• Major Dams: Hirakud Dam on Mahanadi River (Sambalpur)."
      ]
    },
    {
      id: "mat-polity",
      category: "UPSC",
      type: "Mind Map",
      title: "Indian Constitution Key Articles Checklist",
      pages: "Quick Sheet",
      desc: "Fundamental Rights, DPSP, President, Parliament & Amendments quick revision list.",
      pdfUrl: "",
      content: [
        "• Art. 14: Equality before Law | Art. 17: Abolition of Untouchability.",
        "• Art. 19: Six Freedoms | Art. 21: Protection of Life & Personal Liberty.",
        "• Art. 32: Right to Constitutional Remedies ('Heart & Soul' — Dr. B.R. Ambedkar).",
        "• Art. 40: Village Panchayats | Art. 44: Uniform Civil Code | Art. 51A: Fundamental Duties.",
        "• Minimum Age: Lok Sabha = 25 | Rajya Sabha = 30 | President/Governor = 35."
      ]
    },
    {
      id: "mat-reasoning",
      category: "SSC",
      type: "Practice Guide",
      title: "Reasoning Series & Coding-Decoding Tips",
      pages: "Quick Sheet",
      desc: "Alphabet position trick (EJOTY), opposite letters & common number-series patterns.",
      pdfUrl: "",
      content: [
        "• EJOTY Rule: E=5, J=10, O=15, T=20, Y=25 (speed up coding-decoding).",
        "• Opposite Pairs: A-Z, B-Y, C-X, D-W, E-V, F-U, G-T, H-S, I-R, J-Q, K-P, L-O, M-N (sum = 27).",
        "• Check Series in Order: 1) Difference  2) Double Difference  3) ×2±1  4) Squares/Cubes  5) Alternating.",
        "• Syllogism Tip: Always draw minimum-overlapping Venn diagrams first before ruling out conclusions."
      ]
    },
    {
      id: "mat-vocab",
      category: "SSC",
      type: "Daily Sheet",
      title: "High-Frequency Exam Vocabulary Roots",
      pages: "Quick Sheet",
      desc: "Root-word approach to master synonyms, antonyms & one-word substitutions fast.",
      pdfUrl: "",
      content: [
        "• BENE (good): Benevolent, Benefit, Benediction | MAL (bad): Malevolent, Malice, Malfunction.",
        "• OMNI (all): Omnipresent, Omnipotent, Omniscient.",
        "• PHIL (love): Philanthropist, Bibliophile | MIS (hate): Misanthrope, Misogynist.",
        "• Key Pairs: Concise ↔ Verbose | Lucid ↔ Obscure | Candid ↔ Deceptive | Pragmatic ↔ Idealistic."
      ]
    }
  ],

  // Faculty Profiles (update real names, qualifications & photos in config.js)
  faculty: [
    {
      initials: "QM",
      name: "Quant & Arithmetic Faculty",
      role: "Lead Mathematics Mentor",
      subjects: "SSC Quant • Railway Maths",
      bio: "Known for grassroot-level problem breakdown so beginners build speed without memorizing blind tricks.",
      exp: "Add Years in config.js",
      photo: ""
    },
    {
      initials: "GS",
      name: "General Science Faculty",
      role: "Railway & Science Mentor",
      subjects: "Physics • Chemistry • Biology",
      bio: "NCERT-aligned visual concepts tailored specifically for RRB NTPC, Group D, and SSC GS questions.",
      exp: "Add Years in config.js",
      photo: ""
    },
    {
      initials: "UP",
      name: "Polity & GS Faculty",
      role: "UPSC & Static GK Mentor",
      subjects: "Polity • History • Geography",
      bio: "Connects static constitutional concepts with daily current affairs for long-term memory retention.",
      exp: "Add Years in config.js",
      photo: ""
    },
    {
      initials: "RE",
      name: "Reasoning & English Faculty",
      role: "Aptitude & Language Mentor",
      subjects: "Logical Reasoning • Grammar",
      bio: "Focuses on accuracy drills, PYQ pattern recognition, and error-free grammar fundamentals.",
      exp: "Add Years in config.js",
      photo: ""
    }
  ],

  // Toppers / Results showcase (replace placeholders with VERIFIED student selections only!)
  results: [
    {
      initials: "01",
      name: "Add Verified Achiever",
      exam: "SSC CGL",
      year: "Year",
      highlight: "Update real name, rank & photo in config.js",
      photo: ""
    },
    {
      initials: "02",
      name: "Add Verified Achiever",
      exam: "RRB NTPC",
      year: "Year",
      highlight: "Update real name, zone & photo in config.js",
      photo: ""
    },
    {
      initials: "03",
      name: "Add Verified Achiever",
      exam: "SSC CHSL / MTS",
      year: "Year",
      highlight: "Update real name, post & photo in config.js",
      photo: ""
    },
    {
      initials: "04",
      name: "Add Verified Achiever",
      exam: "UPSC / State Exam",
      year: "Year",
      highlight: "Update real milestone & photo in config.js",
      photo: ""
    }
  ],

  // Campus / Classroom Gallery (drop real photos into assets/ and update `image`)
  gallery: [
    {
      id: "g1",
      category: "Classrooms",
      title: "Focused Small-Batch Classroom",
      caption: "Structured seating so every student can clearly view the board and ask doubts.",
      accent: "navy",
      image: ""
    },
    {
      id: "g2",
      category: "Notes",
      title: "Printed Study Material & Sheets",
      caption: "Organized topic-wise booklets and previous-year question sets.",
      accent: "teal",
      image: ""
    },
    {
      id: "g3",
      category: "Mock Tests",
      title: "Timed Practice & Test Discussions",
      caption: "Regular practice sessions to improve speed, accuracy and exam temperament.",
      accent: "amber",
      image: ""
    },
    {
      id: "g4",
      category: "Classrooms",
      title: "Morning & Evening Study Slots",
      caption: "Open Monday to Saturday from 6:00 AM to 10:00 PM near Sarpmind College.",
      accent: "slate",
      image: ""
    },
    {
      id: "g5",
      category: "Seminars",
      title: "One-on-One Doubt & Strategy Desk",
      caption: "Personal roadmap guidance for freshers, college students & repeat aspirants.",
      accent: "navy",
      image: ""
    },
    {
      id: "g6",
      category: "Notes",
      title: "Current Affairs & GK Capsules",
      caption: "Concise monthly notes covering national, railway, and Odisha updates.",
      accent: "teal",
      image: ""
    }
  ],

  // Frequently Asked Questions
  faqs: [
    {
      q: "Where exactly is Mission Success located in Balasore?",
      a: "Near Sarpmind College, Azimabad, Balasore, Odisha – 756001. You can copy the address directly from the Contact section."
    },
    {
      q: "What are the daily opening timings?",
      a: "Mission Success operates Monday to Saturday from 6:00 AM to 10:00 PM. The center remains closed on Sundays."
    },
    {
      q: "Which competitive exams are covered here?",
      a: "Core focus areas include SSC (CGL, CHSL, MTS, GD), Railway (RRB NTPC, Group D, ALP), and UPSC foundation guidance, alongside general tutorials. For OPSC or Banking batches, please confirm live intake at the center."
    },
    {
      q: "I am a beginner — can I join without prior coaching?",
      a: "Yes. Public student feedback specifically highlights grassroot-level conceptual teaching designed to build fundamentals from scratch."
    },
    {
      q: "Are online mock tests and revision notes included?",
      a: "Yes! Try the 18-question mock test series (SSC, Railway, Odisha GK) and quick-revision study sheets directly on this website — no sign-up needed."
    },
    {
      q: "How can I check fees or confirm a seat?",
      a: "Use the 'Book Free Demo' button or the Enquiry form to generate an instant WhatsApp message with your preferred batch slot. Staff can also generate printed fee receipts from the Staff Desk."
    }
  ]
};
