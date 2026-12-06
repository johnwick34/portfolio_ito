/* ======================================================
   CENTRALIZED CONTENT CONFIG
   Edit everything about the site's content here.
   Placeholders are marked clearly — fill them in whenever ready.
   ====================================================== */

// Drop your photo into the assets/ folder with this exact filename (or edit the path below to match yours)
const PROFILE_IMAGE = "assets/profile.jpeg";

// Research section is accepted-but-unpublished work, so it is hidden from visitors.
// Flip to true (and fill in the titles in index.html) once the papers are public.
const SHOW_RESEARCH = false;

// Resume: put your PDF in assets/ and set the path (e.g. "assets/resume.pdf"). While empty, the Download Resume button stays hidden.
const RESUME_URL = "";

// Adds https:// to links typed without a protocol (a bare "www.…" link would otherwise be treated as a relative path)
function normalizeUrl(u) {
  if (!u || u === "#" || /^(https?:|mailto:|tel:)/i.test(u)) return u;
  return "https://" + u.replace(/^\/+/, "");
}

// Add your real profile URLs here — icons render in the hero and contact section
const SOCIALS = [
  { name: "Facebook", url: "https://www.facebook.com/ef.ty.330/", icon: "facebook" },
  { name: "Instagram", url: "https://www.instagram.com/just_being_ifty/", icon: "instagram" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/razaul-bari-939243402", icon: "linkedin" },
  { name: "GitHub", url: "https://github.com/johnwick34", icon: "github" },
  { name: "YouTube", url: "https://www.youtube.com/@Cyber_samurai-1", icon: "youtube" }
];

SOCIALS.forEach((s) => { s.url = normalizeUrl(s.url); });

// Real vector icons (currentColor, so they pick up CSS color) — used by renderSocials() in main.js
const ICONS = {
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-.9 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4V9Z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.5c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2s-.23-1.62-.94-2.34c-.9-.94-1.9-.95-2.36-1C16.4 3.6 12 3.6 12 3.6h-.01s-4.4 0-7.7.26c-.46.05-1.46.06-2.36 1C1.23 5.58 1 7.2 1 7.2S.76 9.1.76 11v1.8c0 1.9.24 3.8.24 3.8s.23 1.62.93 2.34c.9.95 2.08.92 2.6 1.02 1.9.18 8.07.25 8.07.25s4.4 0 7.7-.27c.46-.05 1.46-.06 2.36-1 .7-.72.94-2.34.94-2.34s.24-1.9.24-3.8V11c0-1.9-.24-3.8-.24-3.8ZM9.7 14.9V8.9l6.1 3-6.1 3Z"/></svg>'
};

// Gallery — each photo + its caption. Drop images in assets/gallery/ and add a line per photo.
// A photo only appears once its file actually loads, so unfinished entries never show as broken boxes.
// focus (optional) = CSS object-position for the thumbnail crop, e.g. "center 20%".
const GALLERY = [
  { src: "assets/profile.jpeg", caption: "Razaul Ibna Bari (Ifty) — IT In-Charge & Software Engineer", focus: "center 20%" }
  // { src: "assets/gallery/photo-2.jpg", caption: "Your caption here" },
  // { src: "assets/gallery/photo-3.jpg", caption: "Your caption here" },
];

// Theme colours for the Three.js scenes (hex for materials, CSS strings for the canvas icon badges).
// The page colours themselves live in css/styles.css (:root and :root[data-theme="neon"]).
const THEME_COLORS = {
  default: { primary: 0xff6b00, secondary: 0xff8c32, deep: 0xe95400, css1: "#FF8C32", css2: "#E95400" },
  neon:    { primary: 0x00c8ff, secondary: 0x5fd8ff, deep: 0x4d8dff, css1: "#5FD8FF", css2: "#2D6BFF" }
};
function themeName() { return document.documentElement.getAttribute("data-theme") === "neon" ? "neon" : "default"; }
function themeColors() { return THEME_COLORS[themeName()]; }

const GITHUB_URL = (SOCIALS.find((s) => s.icon === "github") || {}).url || "#";

// Set this to receive contact-form submissions (e.g. a Formspree or your own backend endpoint)
const SUBMIT_ENDPOINT = "";

const DATA = {
  skills: {
    Frontend: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    Backend: ["Node.js", "Express.js", "REST APIs", "JSON"],
    Programming: ["C", "C++", "JavaScript", "Python"],
    Database: ["MongoDB", "MySQL"],
    "Mobile Development": ["Flutter"],
    "Tools & Technologies": ["Git", "GitHub", "VS Code", "Linux", "UI/UX Design", "AI/ML Fundamentals"]
  },

  // How I actually work in the real world — my day-to-day responsibilities at the hospital
  contributions: [
    { icon: "🌐", tag: "Ongoing", cls: "status-ongoing", title: "Network Engineering",
      items: ["LAN network design & management", "IP address allocation & control", "Switch configuration", "Connectivity troubleshooting"] },
    { icon: "🖥", tag: "Ongoing", cls: "status-ongoing", title: "Server Administration",
      items: ["Server setup & maintenance", "Storage & hardware configuration", "Uptime & reliability management"] },
    { icon: "🛡", tag: "Ongoing", cls: "status-ongoing", title: "Security Management",
      items: ["CCTV system control & monitoring", "Access & physical security coordination"] },
    { icon: "👥", tag: "Ongoing", cls: "status-ongoing", title: "Human Resource Management (HRM)",
      items: ["Staff coordination & documentation", "Personnel support & records"] },
    { icon: "🛠", tag: "Ongoing", cls: "status-ongoing", title: "Technical Support",
      items: ["Hardware & software troubleshooting", "Department-level IT assistance"] },
    { icon: "💬", tag: "Ongoing", cls: "status-ongoing", title: "Social Media Moderation",
      items: ["Managing official social channels", "Content moderation & response"] },
    { icon: "📈", tag: "Ongoing", cls: "status-ongoing", title: "Digital Presence Improvement",
      items: ["Improving the organization's online presence", "Digital workflow upgrades"] },
    { icon: "➕", tag: "Ongoing", cls: "status-ongoing", title: "Other Responsibilities",
      items: ["Additional IT & operational duties as they arise"] }
  ],

  capabilities: [
    { icon: "</>", title: "Software Engineering & Web Development", desc: "Full-stack apps, REST APIs, dashboards and responsive business/institutional sites." },
    { icon: "◈", title: "Network Engineering", desc: "LAN architecture, switch configuration, connectivity management and troubleshooting." },
    { icon: "▣", title: "Server Engineering & SysAdmin", desc: "Server hardware planning, storage architecture and infrastructure reliability." },
    { icon: "⚙", title: "IT Infrastructure & Operations", desc: "Hardware deployment, procurement planning and enterprise technical support." },
    { icon: "✺", title: "AI & Research", desc: "Machine learning, computer vision, intrusion detection and energy-efficient AI." },
    { icon: "↗", title: "Product & Entrepreneurship", desc: "MVP development, business websites and technology startup initiatives." }
  ],

  researchTags: ["Computer Vision", "Image Recognition", "Machine Learning", "Cybersecurity", "Intrusion Detection Systems", "Network Anomaly Detection", "Energy-Efficient AI", "Wireless Sensor Networks", "Continual Learning"],

  // Each project card shows its stack + status chips and link buttons.
  //   github: repo URL   |  demo: live-demo URL  (leave "" to hide that button)
  //   private: true      -> no public links; shows a "private / internal" note instead
  // Projects without a repo URL yet link to the GitHub profile (see GITHUB_URL).
  projects: [
    { title: "Hospital Management System", desc: "An internally hosted hospital software initiative designed to support hospital operations and improve system availability.",
      tech: ["HTML", "CSS", "JavaScript", "PostgreSQL"], status: "In development · internal", private: true },
    { title: "Anti-Kuddus Protocol", desc: "A student authentication and access management project built with Express.js and MongoDB Atlas.",
      tech: ["Express.js", "MongoDB Atlas"], status: "Built", github: "https://github.com/johnwick34/Anti-kuddus-protocol", demo: "" },
    { title: "Islamic Friend", desc: "An AI-powered chatbot concept designed to provide an interactive digital experience.",
      tech: ["AI", "Chatbot"], status: "Concept", github: "", demo: "" },
    { title: "Arduino Chess Robotic Arm", desc: "An experimental robotics project combining Arduino hardware, computer vision, and a Flask-based camera interface.",
      tech: ["Arduino", "Computer Vision", "Flask"], status: "Experimental", github: "", demo: "" },
    { title: "Local AI Web Application", desc: "An open-source concept allowing users to connect their own AI provider API keys and switch between providers.",
      tech: ["Web App", "AI APIs"], status: "Open-source concept", github: "", demo: "" }
  ]
};