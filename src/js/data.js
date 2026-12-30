/**
 * YUGMA 2027 — Version 3.0
 * Centralised Content & Data Layer
 *
 * Single source of truth for About highlights, Memories gallery slots,
 * Domains, Hackathon details, Awards & Winners placeholders, Team directory
 * (including EXACTLY 8 blank Technical Advisory Committee slots), Timeline,
 * FAQs, and Contacts.
 *
 * Edit this file to update the entire website without touching HTML/CSS.
 */

export const HERO_METRICS = [
  {
    value: "V3.0",
    label: "Festival Edition",
    note: "Next chapter of JNNCE YUGMA",
  },
  {
    value: "2027",
    label: "Upcoming Year",
    note: "Dates to be announced",
  },
  {
    value: "TBA",
    label: "Prize Pool",
    note: "Awaiting official announcement",
  },
  {
    value: "24 HR",
    label: "Hackathon Format",
    note: "Reference edition cadence",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "About YUGMA 2027",
  headline: "Where collegiate curiosity meets frontier engineering.",
  lead: "YUGMA is the flagship national-level technology festival organized by the Department of Information Science & Engineering in association with the IEEE Computer Society Student Chapter at Jawaharlal Nehru New College of Engineering (JNNCE), Shivamogga.",
  paragraphs: [
    "Entering its 2027 edition as Version 3.0, YUGMA brings together builders, researchers, designers, and technologists from institutions across India to prototype meaningful solutions, share ideas, and push the boundaries of applied computing.",
    "Building upon the foundation of YUGMA 2.0, Version 3.0 reimagines the festival experience with sharper focus tracks, deeper mentorship opportunities, and a unified digital hub designed for transparency as official announcements go live.",
  ],
  pillars: [
    {
      index: "01",
      icon: "cpu",
      title: "Applied Innovation",
      description: "Focused problem-solving grounded in real-world engineering, AI systems, and human-centered impact.",
    },
    {
      index: "02",
      icon: "users",
      title: "National Collaboration",
      description: "Student innovators connecting across colleges, disciplines, and technical communities in Shivamogga.",
    },
    {
      index: "03",
      icon: "layers",
      title: "IEEE CS Backed",
      description: "Hosted by JNNCE's Department of Information Science & Engineering with the IEEE Computer Society Student Chapter.",
    },
  ],
};

/**
 * MEMORIES GALLERY — Replaceable Photo Slots
 * Set `src` to a relative path (e.g., "./assets/images/photo-01.jpg") or full URL.
 * While `src` is empty, the gallery renders a sleek architectural placeholder slot
 * and lets organizers preview local images directly in the browser via click/upload.
 */
export const GALLERY_ITEMS = [
  {
    id: "mem-01",
    slot: "01",
    title: "Inauguration & Keynote Stage",
    category: "Opening Ceremony",
    caption: "Highlights from the opening ceremony and keynote stage.",
    edition: "YUGMA Archive",
    aspect: "wide",
    src: "./assets/images/memories/mem-01.jpeg",
    alt: "YUGMA inauguration and keynote stage",
  },
  {
    id: "mem-02",
    slot: "02",
    title: "Overnight Coding Arena",
    category: "Hackathon",
    caption: "Teams collaborating on live prototypes during the hackathon.",
    edition: "YUGMA Archive",
    aspect: "tall",
    src: "./assets/images/memories/mem-02.jpg",
    alt: "YUGMA overnight coding arena",
  },
  {
    id: "mem-03",
    slot: "03",
    title: "Mentorship & Jury Reviews",
    category: "Mentorship",
    caption: "Technical checkpoints with faculty and industry mentors.",
    edition: "YUGMA Archive",
    aspect: "square",
    src: "./assets/images/memories/mem-03.jpg",
    alt: "YUGMA mentorship and jury review",
  },
  {
    id: "mem-04",
    slot: "04",
    title: "Prototype Demos & Pitches",
    category: "Showcase",
    caption: "Finalists presenting working systems on demo day.",
    edition: "YUGMA Archive",
    aspect: "square",
    src: "./assets/images/memories/mem-04.jpg",
    alt: "YUGMA prototype demos and pitches",
  },
  {
    id: "mem-05",
    slot: "05",
    title: "Community & Campus Moments",
    category: "Campus",
    caption: "Energy across JNNCE campus corridors and breakout zones.",
    edition: "YUGMA Archive",
    aspect: "wide",
    src: "./assets/images/memories/mem-05.jpeg",
    alt: "YUGMA campus community moments",
  },
  {
    id: "mem-06",
    slot: "06",
    title: "Valedictory & Award Ceremony",
    category: "Awards",
    caption: "Celebrating winners and participating teams on stage.",
    edition: "YUGMA Archive",
    aspect: "standard",
    src: "./assets/images/memories/mem-06.jpeg",
    alt: "YUGMA valedictory and award ceremony",
  },
];

/**
 * DOMAINS / TRACKS
 * Domains 01 & 02 preserve the verified core focus areas from JNNCE YUGMA 2.0 reference.
 * Domains 03 & 04 are configurable slots awaiting official YUGMA 2027 track announcements.
 */
export const DOMAINS = [
  {
    id: "dom-01",
    code: "TRACK 01",
    icon: "scan-eye",
    status: "Reference Track",
    accent: "violet",
    title: "AI for Medical Imaging",
    subtitle: "Medical Image Enhancement & Diagnostics",
    description: "Exploring computer vision and deep learning workflows that assist image enhancement, clarity, and diagnostic research.",
    highlights: ["Configurable for 2027", "Prize Pool: TBA"],
    isPlaceholder: false,
  },
  {
    id: "dom-02",
    code: "TRACK 02",
    icon: "focus",
    status: "Reference Track",
    accent: "cyan",
    title: "AI-Based Object Detection",
    subtitle: "Real-Time Recognition & Spatial Vision",
    description: "Building robust perception systems for automated object detection, tracking, and visual scene understanding.",
    highlights: ["Configurable for 2027", "Prize Pool: TBA"],
    isPlaceholder: false,
  },
  {
    id: "dom-03",
    code: "TRACK 03",
    icon: "sparkles",
    status: "To Be Announced",
    accent: "indigo",
    title: "Domain Slot — TBA",
    subtitle: "Official YUGMA 2027 Track Pending",
    description: "Reserved slot for an upcoming YUGMA 3.0 problem statement domain. Official details will be announced soon.",
    highlights: ["Awaiting Announcement", "Prize Pool: TBA"],
    isPlaceholder: true,
  },
  {
    id: "dom-04",
    code: "TRACK 04",
    icon: "network",
    status: "To Be Announced",
    accent: "teal",
    title: "Domain Slot — TBA",
    subtitle: "Official YUGMA 2027 Track Pending",
    description: "Reserved slot for an additional YUGMA 3.0 innovation track. Official details will be announced soon.",
    highlights: ["Awaiting Announcement", "Prize Pool: TBA"],
    isPlaceholder: true,
  },
];

/**
 * HACKATHON DETAILS & PRIZE PLACEHOLDERS
 * Never invent prize amounts, dates, or registration fees.
 */
export const HACKATHON_FEATURES = [
  {
    icon: "clock",
    label: "Format",
    value: "24-Hour Build Sprint",
    note: "Subject to 2027 confirmation",
  },
  {
    icon: "users-round",
    label: "Team Size",
    value: "TBA",
    note: "Guidelines coming soon",
  },
  {
    icon: "trophy",
    label: "Total Prize Pool",
    value: "TBA",
    note: "Official pool pending",
  },
  {
    icon: "ticket",
    label: "Registration Fee",
    value: "TBA",
    note: "Details announced with portal",
  },
];

export const HACKATHON_PRIZE_SLOTS = [
  {
    tier: "Grand Winner",
    rank: "01",
    amount: "Prize TBA",
    trackLabel: "Per Track / Overall — To Be Announced",
    accent: "violet",
  },
  {
    tier: "First Runner-Up",
    rank: "02",
    amount: "Prize TBA",
    trackLabel: "Official Breakdown Pending",
    accent: "cyan",
  },
  {
    tier: "Second Runner-Up",
    rank: "03",
    amount: "Prize TBA",
    trackLabel: "Official Breakdown Pending",
    accent: "indigo",
  },
];

/**
 * AWARDS & WINNERS PLACEHOLDERS
 * All winner names, institutions, projects, and prize amounts remain blank placeholders
 * until official results are announced.
 */
export const AWARDS_PLACEHOLDERS = [
  {
    id: "award-01",
    badge: "CHAMPION",
    category: "First Place — Overall / Track A",
    winnerName: "To Be Announced",
    teamName: "Winner slot awaiting results",
    institution: "Institution TBA",
    projectTitle: "Project title will be published after finale",
    prize: "Prize TBA",
    accent: "violet",
  },
  {
    id: "award-02",
    badge: "RUNNER-UP",
    category: "First Runner-Up — Overall / Track A",
    winnerName: "To Be Announced",
    teamName: "Winner slot awaiting results",
    institution: "Institution TBA",
    projectTitle: "Project title will be published after finale",
    prize: "Prize TBA",
    accent: "cyan",
  },
  {
    id: "award-03",
    badge: "SPECIAL HONOUR",
    category: "Second Runner-Up / Jury Choice",
    winnerName: "To Be Announced",
    teamName: "Winner slot awaiting results",
    institution: "Institution TBA",
    projectTitle: "Project title will be published after finale",
    prize: "Prize TBA",
    accent: "indigo",
  },
  {
    id: "award-04",
    badge: "TRACK HONOUR",
    category: "Best Innovation / Track B",
    winnerName: "To Be Announced",
    teamName: "Winner slot awaiting results",
    institution: "Institution TBA",
    projectTitle: "Project title will be published after finale",
    prize: "Prize TBA",
    accent: "teal",
  },
];

/**
 * TEAM DIRECTORY
 * Categories: Patrons, Program Chairs, Organizers, Technical Advisory Committee.
 *
 * Leadership names below are carried over strictly from the verified JNNCE YUGMA 2.0
 * official reference page (jnnce.ac.in/techfest/yugma2.0.html) and marked editable
 * for 2027 confirmation.
 *
 * Technical Advisory Committee: EXACTLY 8 BLANK PROFILE SLOTS as requested.
 */
export const TEAM_CATEGORIES = [
  {
    id: "patrons",
    label: "Patrons",
    title: "Patrons",
    subtitle: "Institutional leadership supporting YUGMA.",
    members: [
      {
        id: "patron-01",
        name: "Dr. Y Vijaya Kumar",
        role: "Principal",
        department: "JNNCE, Shivamogga",
        editionNote: "YUGMA 2.0 Reference",
        photoUrl: "./assets/images/team/vijaya-kumar.jpg",
        initials: "YV",
        isBlank: false,
      },
    ],
  },
  {
    id: "chairs",
    label: "Program Chairs",
    title: "Program Chairs",
    subtitle: "Departmental & event chairs guiding academic and technical direction.",
    members: [
      {
        id: "chair-01",
        name: "Dr. Raghavendra R. J.",
        role: "Associate Professor & HoD",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Program Chair (Ref.)",
        photoUrl: "./assets/images/team/raghavendra-rj.jpg",
        initials: "RR",
        isBlank: false,
      },
      {
        id: "chair-02",
        name: "Dr. Pawan Kumar M. P.",
        role: "Associate Professor",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Organizing Chair (Ref.)",
        photoUrl: "./assets/images/team/pawan-kumar.jpg",
        initials: "PK",
        isBlank: false,
      },
    ],
  },
  {
    id: "organizers",
    label: "Organizers",
    title: "Organizers",
    subtitle: "Student coordinators and organizing committee (synced from JNNCE YUGMA 2.0 reference).",
    members: [
      {
        id: "org-01",
        name: "Viresha H T",
        role: "Event Coordinator",
        department: "ISE • IEEE CS Chapter",
        phone: "+91 6361217163",
        editionNote: "Reference Roster",
        photoUrl: "./assets/images/team/viresha-ht.jpg",
        initials: "VH",
        isBlank: false,
      },
      {
        id: "org-02",
        name: "Yuvaraj M R",
        role: "Event Coordinator",
        department: "ISE • IEEE CS Chapter",
        phone: "+91 9353370948",
        editionNote: "Reference Roster",
        photoUrl: "",
        initials: "YM",
        isBlank: false,
      },
      {
        id: "org-03",
        name: "Shruthi Hiremath",
        role: "Event Coordinator",
        department: "ISE • IEEE CS Chapter",
        phone: "+91 8310808916",
        editionNote: "Reference Roster",
        photoUrl: "./assets/images/team/shruthi-hiremath.jpeg",
        initials: "SH",
        isBlank: false,
      },
      {
        id: "org-04",
        name: "Vijay Anand H D",
        role: "Event Coordinator",
        department: "ISE • IEEE CS Chapter",
        phone: "+91 8147456523",
        editionNote: "Reference Roster",
        photoUrl: "./assets/images/team/vijay-anand.jpg",
        initials: "VA",
        isBlank: false,
      },
      {
        id: "org-05",
        name: "Keerthi M S",
        role: "Event Coordinator",
        department: "ISE • IEEE CS Chapter",
        phone: "+91 7892072461",
        editionNote: "Reference Roster",
        photoUrl: "./assets/images/team/keerthi-ms.jpg",
        initials: "KM",
        isBlank: false,
      },
      {
        id: "org-06",
        name: "Kavana G",
        role: "Event Coordinator",
        department: "ISE • IEEE CS Chapter",
        phone: "+91 7892918367",
        editionNote: "Reference Roster",
        photoUrl: "",
        initials: "KG",
        isBlank: false,
      },
      {
        id: "org-07",
        name: "Vinay G P",
        role: "Event Coordinator",
        department: "ISE • IEEE CS Chapter",
        phone: "+91 9353068837",
        editionNote: "Reference Roster",
        photoUrl: "./assets/images/team/vinay-gp.jpg",
        initials: "VG",
        isBlank: false,
      },
    ],
  },
  {
    id: "advisory",
    label: "Technical Advisory Committee",
    title: "Technical Advisory Committee",
    subtitle: "8 reserved slots awaiting official YUGMA 2027 committee announcements.",
    members: Array.from({ length: 8 }, (_, index) => {
      const slotNum = String(index + 1).padStart(2, "0");
      return {
        id: `advisory-slot-${slotNum}`,
        slotNumber: slotNum,
        name: "",
        role: "",
        department: "",
        editionNote: "Open Advisory Slot",
        photoUrl: "",
        initials: slotNum,
        isBlank: true,
      };
    }),
  },
  {
    id: "webdev",
    label: "Web Team",
    title: "Website Design & Development Team",
    subtitle: "Designed and engineered for YUGMA 2027 — Version 3.0.",
    members: [
      {
        id: "web-01",
        name: "Arhaan Khan",
        role: "Web Developer & Designer",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Platform Creator • V3.0",
        photoUrl: "./assets/images/team/arhaan-khan.jpg",
        initials: "AK",
        isBlank: false,
      },
      {
        id: "web-02",
        name: "Charan Kumar L",
        role: "Web Developer & Designer",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Platform Creator • V3.0",
        photoUrl: "./assets/images/team/charan-kumar.jpg",
        initials: "CL",
        isBlank: false,
      },
      {
        id: "web-03",
        name: "Amrutha D",
        role: "Web Developer & Designer",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Platform Creator • V3.0",
        photoUrl: "./assets/images/team/amrutha-d.jpg",
        initials: "AD",
        isBlank: false,
      },
      {
        id: "web-04",
        name: "Deeksha D Masarur",
        role: "Web Developer & Designer",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Platform Creator • V3.0",
        photoUrl: "./assets/images/team/deeksha-dm.jpg",
        initials: "DM",
        isBlank: false,
      },
      {
        id: "web-05",
        name: "Chethana K M",
        role: "Web Developer & Designer",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Platform Creator • V3.0",
        photoUrl: "./assets/images/team/chethana-km.jpg",
        initials: "CK",
        isBlank: false,
      },
      {
        id: "web-06",
        name: "Charanya S T",
        role: "Web Developer & Designer",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Platform Creator • V3.0",
        photoUrl: "./assets/images/team/charanya-st.jpg",
        initials: "CS",
        isBlank: false,
      },
      {
        id: "web-07",
        name: "Ganavi M Patil",
        role: "Web Developer & Designer",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Platform Creator • V3.0",
        photoUrl: "./assets/images/team/ganavi-mp.jpg",
        initials: "GP",
        isBlank: false,
      },
      {
        id: "web-08",
        name: "Bhoomika H K",
        role: "Web Developer & Designer",
        department: "Dept. of ISE, JNNCE",
        editionNote: "Platform Creator • V3.0",
        photoUrl: "./assets/images/team/bhoomika-hk.jpg",
        initials: "BH",
        isBlank: false,
      },
    ],
  },
];

/**
 * TIMELINE / SCHEDULE
 * All dates and times are intentionally TBA placeholders until YUGMA 2027 schedule is finalized.
 */
export const TIMELINE_PHASES = [
  {
    phase: "01",
    tag: "Pre-Event",
    time: "Date TBA",
    title: "Official Theme & Domain Reveal",
    description: "Announcement of YUGMA 2027 Version 3.0 problem statements, eligibility criteria, and official dates.",
    status: "upcoming",
  },
  {
    phase: "02",
    tag: "Registration",
    time: "Date TBA",
    title: "Team Registrations Open",
    description: "Configurable online registration portal opens for participating student teams across institutions.",
    status: "upcoming",
  },
  {
    phase: "03",
    tag: "Day 1 • Morning",
    time: "Time TBA",
    title: "Check-In & Inauguration",
    description: "On-campus registration verification, welcome kit distribution, opening ceremony, and keynote session.",
    status: "pending",
  },
  {
    phase: "04",
    tag: "Day 1 • Afternoon",
    time: "Time TBA",
    title: "Hackathon Kickoff & Ideation",
    description: "Sprint begins across announced domains with workspace setup, architecture planning, and initial builds.",
    status: "pending",
  },
  {
    phase: "05",
    tag: "Day 1 • Night",
    time: "Time TBA",
    title: "Mentorship Checkpoints & Overnight Sprint",
    description: "Iterative prototype reviews, faculty/industry guidance, and scheduled refreshment breaks.",
    status: "pending",
  },
  {
    phase: "06",
    tag: "Day 2 • Finale",
    time: "Time TBA",
    title: "Final Demos, Evaluation & Awards",
    description: "Code freeze, jury presentations, valedictory ceremony, and official award distribution.",
    status: "pending",
  },
];

/**
 * FAQ ACCORDION
 */
export const FAQ_ITEMS = [
  {
    question: "When will YUGMA 2027 — Version 3.0 take place?",
    answer: "Official event dates for YUGMA 2027 have not yet been announced. This page will be updated immediately through our centralised configuration once dates are confirmed by JNNCE.",
  },
  {
    question: "Who can participate in YUGMA 2027?",
    answer: "YUGMA is designed as a national-level student technology festival hosted at JNNCE, Shivamogga. Detailed eligibility criteria, team size limits, and cross-college rules will be published with the official rulebook.",
  },
  {
    question: "How do we register for the hackathon?",
    answer: "Registration will open via our official portal link once announced. Until then, the Register buttons display an announcement modal with official contact details.",
  },
  {
    question: "Are the hackathon domains and prize pool finalized?",
    answer: "Domains shown include verified focus areas from the YUGMA 2.0 reference edition alongside configurable placeholder slots for Version 3.0. All official tracks and prize pools are marked TBA until formally published.",
  },
  {
    question: "How are official photos, team profiles, and advisory members updated?",
    answer: "All official content—including gallery photos, team rosters, Technical Advisory Committee slots, awards, timeline, and registration links—is managed privately by the YUGMA 2027 organizing committee.",
  },
  {
    question: "Where is the venue located?",
    answer: "Jawaharlal Nehru New College of Engineering (JNNCE), Navule, Shivamogga, Karnataka – 577204, India. Organized by the Department of Information Science & Engineering in association with the IEEE Computer Society Student Chapter.",
  },
];
