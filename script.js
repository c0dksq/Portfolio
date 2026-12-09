/* ================================================================
   EDIT ME — your name, bio and links live here.
   Projects live in the _projects/ folder (one file per project).
   ================================================================ */

const SITE = {
  name: "c0d Design",
  role: "Graphic Designer",
  tagline: "Graphic design, photography & print",

  about: "I'm a 17-year-old graphic designer based in England. I currently study Graphic Design Level 3 at my local College, and I am hoping to take further and study at a university. I've already worked on live briefs for real clients, including Isle of Wight Gin and Red Squirrel Property Shop, and my Red Squirrel poster won 1st place in the Ad-Mazing competition.",

  facts: [
    { label: "Based in", value: "England, UK" },
    { label: "Experience", value: "3 years" },
    { label: "Focus", value: "Graphic Design" },
    { label: "Clients", value: "Isle of Wight Gin, Red Squirrel" },
    { label: "Award", value: "1st place, Ad-Mazing competition" }
  ],

  email: "contact@c0ddesign.co.uk",

  social: [
    { label: "Instagram", url: "https://www.instagram.com/c0dgd/" },
    { label: "TikTok", url: "https://www.tiktok.com/@c0dgd" }
  ]
};

/* PROJECTS now comes from projects.js, which is built automatically
   from the files in the _projects/ folder.
   To add a project, see HOW-TO-ADD-A-PROJECT.md */

/* ================================================================
   RENDERING — you shouldn't need to edit below this line.
   ================================================================ */

function pad(n) { return String(n).padStart(2, "0"); }

function renderHeroMarquee() {
  const track = document.getElementById("heroMarqueeTrack");
  if (!track) return;

  const logoSolid = `<img src="image/logo/longlogosolid.svg" alt="${SITE.name}" class="hero__marquee-logo">`;
  const logoStroke = `<img src="image/logo/longlogostroke.svg" alt="${SITE.name}" class="hero__marquee-logo">`;

  const pair = logoSolid + logoStroke;
  const repeated = Array(8).fill(pair).join("");
  track.innerHTML = repeated + repeated;

  const roleEl = document.getElementById("heroRole");
  const taglineEl = document.getElementById("heroTagline");
  if (roleEl) roleEl.textContent = SITE.role;
  if (taglineEl) taglineEl.textContent = SITE.tagline;
}

function renderFooter() {
  const footerEl = document.getElementById("footerName");
  if (footerEl) footerEl.textContent = `© ${new Date().getFullYear()} ${SITE.name}`;
}

function renderTicker() {
  const tickerTrack = document.getElementById("tickerTrack");
  if (!tickerTrack) return;

  const categories = [...new Set(PROJECTS.map(p => p.category))];
  const tickerText = categories.length ? categories.join(" ✺ ") : "Selected Work";
  const tickerRepeated = Array(6).fill(`<span>${tickerText} ✺</span>`).join("");
  tickerTrack.innerHTML = tickerRepeated + tickerRepeated;
}

function renderAbout() {
  const textEl = document.getElementById("aboutText");
  if (!textEl) return; // only present on index.html

  textEl.textContent = SITE.about;
  const list = document.getElementById("aboutFacts");
  list.innerHTML = SITE.facts.map(f => `
    <li><span>${f.label}</span><span>${f.value}</span></li>
  `).join("");
}

function renderContact() {
  const emailEl = document.getElementById("contactEmail");
  if (!emailEl) return; // only present on index.html

  emailEl.textContent = SITE.email;
  emailEl.href = `mailto:${SITE.email}`;

  const socialEl = document.getElementById("contactSocial");
  socialEl.innerHTML = SITE.social.map(s => `
    <a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>
  `).join("");
}

function renderGrid() {
  const stack = document.getElementById("projectStack");
  if (!stack) return; // only present on work.html

  stack.innerHTML = PROJECTS.map((p, i) => `
    <div class="project" data-index="${i}">
      <div class="project__meta">
        <span class="project__index">${pad(i + 1)}</span>
        <h3 class="project__title">${p.title}</h3>
        <span class="project__tag">${p.category} — ${p.year}</span>
      </div>
      <div class="project__frame">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
      </div>
    </div>
  `).join("");

  stack.querySelectorAll(".project").forEach(el => {
    el.addEventListener("click", () => openModal(Number(el.dataset.index)));
  });

  const countEl = document.getElementById("workCount");
  if (countEl) countEl.textContent = `${pad(PROJECTS.length)} Projects`;
}

/* Modal — only present on work.html */
const modal = document.getElementById("modal");

function openModal(index) {
  const p = PROJECTS[index];
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalImage").alt = p.title;
  document.getElementById("modalCategory").textContent = `${p.category} — ${p.year}`;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDescription").textContent = p.description;

  // If a real URL hasn't been set yet, hide the link instead of
  // pointing it at "#" (which just jumps to the top of the page).
  const linkEl = document.getElementById("modalLink");
  const hasRealLink = p.link && p.link !== "#";
  if (hasRealLink) {
    linkEl.href = p.link;
    linkEl.style.display = "";
    linkEl.textContent = "View project →";
  } else {
    linkEl.style.display = "none";
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

if (modal) {
  // Close the preview when opening the full project, so "back" lands on a clean Work page
  document.getElementById("modalLink").addEventListener("click", closeModal);

  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
}

/* "Back to all work" links: if you came from a page on this site, go
   back to it (keeps your scroll position). Otherwise open the Work page. */
document.querySelectorAll(".js-back").forEach(a => {
  a.addEventListener("click", (e) => {
    let fromHere = false;
    try { fromHere = new URL(document.referrer).origin === location.origin; } catch (err) {}
    if (fromHere && history.length > 1) {
      e.preventDefault();
      history.back();
    }
  });
});

/* Mobile nav toggle */
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav__links");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("is-open"));
});

/* Init — each function checks for its own elements,
   so this same file works on both index.html and work.html */
renderHeroMarquee();
renderFooter();
renderTicker();
renderAbout();
renderContact();
renderGrid();
