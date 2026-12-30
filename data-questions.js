/**
 * ============================================================
 *  MISSION SUCCESS — VERIFIED MOCK TEST QUESTION BANK (18 Qs)
 * ============================================================
 *  Add or edit questions easily inside window.MS_QUESTIONS.
 *  Tracks: "ssc" (6 Qs), "railway" (6 Qs), "odisha" (6 Qs)
 *  Plus "full" mode combines all 18 questions automatically!
 */

window.MS_QUESTIONS = {
  ssc: {
    title: "SSC Aptitude & Reasoning",
    minutes: 6,
    questions: [
      {
        cat: "Quantitative Aptitude • SSC",
        q: "If a student walks at 6 km/h instead of 4 km/h, they cover 10 km more in the same time. What is the time taken?",
        options: ["3 hours", "4 hours", "5 hours", "6 hours"],
        answer: 2,
        explain: "Extra speed = 6 − 4 = 2 km/h. Extra distance = 10 km. Time = 10 ÷ 2 = 5 hours."
      },
      {
        cat: "Percentage • SSC",
        q: "If 20% of a number is 45, what is 60% of that same number?",
        options: ["90", "135", "150", "225"],
        answer: 1,
        explain: "60% is 3 times 20%. So 45 × 3 = 135 (full number = 225)."
      },
      {
        cat: "Time & Distance • SSC",
        q: "A train 150 m long crosses an electric pole in 15 seconds. What is its speed in km/h?",
        options: ["24 km/h", "30 km/h", "36 km/h", "45 km/h"],
        answer: 2,
        explain: "Speed = 150 ÷ 15 = 10 m/s. Multiply by 18/5 to convert to km/h → 10 × 18/5 = 36 km/h."
      },
      {
        cat: "Number Series • Reasoning",
        q: "Find the next number in the series: 3, 7, 15, 31, ?",
        options: ["47", "55", "63", "65"],
        answer: 2,
        explain: "Pattern: (previous × 2) + 1. So 31 × 2 + 1 = 63."
      },
      {
        cat: "Coding-Decoding • Reasoning",
        q: "If BOOK is coded as CPPL, how is EXAM coded in the same pattern?",
        options: ["FYBN", "FYBM", "DXZM", "FZBN"],
        answer: 0,
        explain: "Each letter shifts forward by +1: E→F, X→Y, A→B, M→N ⇒ FYBN."
      },
      {
        cat: "Vocabulary • English",
        q: "Choose the closest synonym of the word CONCISE:",
        options: ["Wordy", "Brief", "Delayed", "Fragile"],
        answer: 1,
        explain: "Concise means giving a lot of information clearly and in a few words — i.e., Brief."
      }
    ]
  },

  railway: {
    title: "Railway Science & CBT Core",
    minutes: 6,
    questions: [
      {
        cat: "Physics • RRB",
        q: "What is the SI unit of electrical resistance?",
        options: ["Watt", "Volt", "Ampere", "Ohm"],
        answer: 3,
        explain: "Electrical resistance is measured in Ohms (Ω). Volt = potential difference, Ampere = current, Watt = power."
      },
      {
        cat: "Optics • RRB",
        q: "Which type of mirror is used as a rear-view mirror in vehicles?",
        options: ["Concave mirror", "Convex mirror", "Plane mirror", "Cylindrical mirror"],
        answer: 1,
        explain: "Convex mirrors always form erect, diminished images and provide a much wider field of view."
      },
      {
        cat: "Chemistry • RRB",
        q: "What is the chemical symbol of Gold?",
        options: ["Gd", "Ag", "Au", "Go"],
        answer: 2,
        explain: "Au comes from the Latin word 'aurum' (shining dawn). Ag is Silver ('argentum')."
      },
      {
        cat: "Biology • RRB",
        q: "Which organ produces the hormone insulin in the human body?",
        options: ["Pancreas", "Liver", "Kidney", "Thyroid"],
        answer: 0,
        explain: "Beta cells inside the pancreas secrete insulin to regulate blood glucose levels."
      },
      {
        cat: "Railway GK • RRB",
        q: "Where is the headquarters of the East Coast Railway (ECoR) zone located?",
        options: ["Visakhapatnam", "Bhubaneswar", "Kolkata", "Secunderabad"],
        answer: 1,
        explain: "East Coast Railway zone has its headquarters in Bhubaneswar, Odisha (operational since 2003)."
      },
      {
        cat: "Basic Maths • RRB",
        q: "What is the average of the first five prime numbers (2, 3, 5, 7, 11)?",
        options: ["5.0", "5.2", "5.6", "6.0"],
        answer: 2,
        explain: "Sum = 2 + 3 + 5 + 7 + 11 = 28. Average = 28 ÷ 5 = 5.6."
      }
    ]
  },

  odisha: {
    title: "Odisha & India GK / UPSC",
    minutes: 6,
    questions: [
      {
        cat: "Odisha Geography • Balasore",
        q: "Chandipur Beach, famous for its receding sea water near Balasore, lies along which water body?",
        options: ["Arabian Sea", "Bay of Bengal", "Indian Ocean (Lakshadweep)", "Andaman Sea"],
        answer: 1,
        explain: "Chandipur Beach in Balasore district sits on the Bay of Bengal coast and recedes up to ~5 km at low tide."
      },
      {
        cat: "Odisha Environment",
        q: "Similipal National Park and Tiger Reserve is located in which district of Odisha?",
        options: ["Mayurbhanj", "Cuttack", "Ganjam", "Sambalpur"],
        answer: 0,
        explain: "Similipal lies in Mayurbhanj district, neighboring Balasore, and is a UNESCO Biosphere Reserve."
      },
      {
        cat: "Indian Polity • UPSC / SSC",
        q: "Which Article of the Indian Constitution guarantees Equality before the Law?",
        options: ["Article 14", "Article 19", "Article 21", "Article 32"],
        answer: 0,
        explain: "Article 14 guarantees equality before the law and equal protection of the laws within India."
      },
      {
        cat: "Modern History • UPSC",
        q: "Who founded the Satyashodhak Samaj in 1873?",
        options: ["Raja Ram Mohan Roy", "Swami Vivekananda", "Jyotirao Phule", "Dayananda Saraswati"],
        answer: 2,
        explain: "Jyotirao Phule founded Satyashodhak Samaj in Pune (1873) to promote social equality and education."
      },
      {
        cat: "India Geography",
        q: "Which is the largest brackish water lagoon in Asia, situated in Odisha?",
        options: ["Pulicat Lake", "Loktak Lake", "Vembanad Lake", "Chilika Lake"],
        answer: 3,
        explain: "Chilika Lake (spanning Puri, Khordha & Ganjam) is Asia's largest brackish water lagoon."
      },
      {
        cat: "Indian Polity • UPSC / SSC",
        q: "What is the minimum age required to become a member of the Lok Sabha?",
        options: ["21 years", "25 years", "30 years", "35 years"],
        answer: 1,
        explain: "Lok Sabha = 25 years, Rajya Sabha = 30 years, President / Vice-President / Governor = 35 years."
      }
    ]
  }
};
