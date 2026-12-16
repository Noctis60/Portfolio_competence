function projectCard(p) {
  return `
    <a class="card" style="--c:${p.accent}" href="projet.html?id=${p.id}">
      <small>${p.index} · ${p.category}</small>
      <h3>${p.name}</h3>
      <p>${p.short}</p>
      <div class="tags">
        ${p.technologies.map((t) => `<span>${t}</span>`).join("")}
      </div>
    </a>
  `;
}

const page = document.body.dataset.page;

const links = [
  ["home", "index.html", "Accueil"],
  ["projets", "projets.html", "Projets"],
  ["competences", "competences.html", "Compétences"],
  ["cartographie", "cartographie.html", "Cartographie"],
];

document.body.insertAdjacentHTML("afterbegin", `
  <header class="topbar">
    <div class="nav-wrap">
      <a class="brand" href="index.html" aria-label="Retour à l’accueil">
        <span class="brand-mark">&lt;/&gt;</span>
        <span>portfolio<span class="brand-dot">.</span></span>
      </a>
      <nav class="main-nav" id="nav" aria-label="Navigation principale">
        ${links.map(([key, href, label]) =>
          `<a href="${href}" class="${key === page ? "active" : ""}">${label}</a>`
        ).join("")}
        <a href="index.html#about">À propos</a>
      </nav>
      <a class="contact-link" href="index.html#contact">Me contacter</a>
      <button class="menu-button" id="burger" aria-label="Ouvrir le menu">☰</button>
    </div>
  </header>
`);

document.body.insertAdjacentHTML("beforeend", `
  <footer>
    <div class="section-wrap footer-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark">&lt;/&gt;</span>portfolio<span class="brand-dot">.</span>
      </a>
      <p>Portfolio étudiant · BUT Informatique · 2025</p>
      <a class="back-top" href="#top">Retour en haut ↑</a>
    </div>
  </footer>
`);

const burger = document.querySelector("#burger");
const nav = document.querySelector("#nav");

burger.addEventListener("click", () => nav.classList.toggle("open"));

const skillById = (id) => skills.find((s) => s.id === id);

const projectsOf = (skillId) =>
  projects.filter((p) => p.associations.some((a) => a.skill === skillId));

const familyColor = (name) =>
  skills.find((s) => s.family === name)?.color ?? "#7C6EF6";

function skillCard(s) {
  return `
    <a class="card" style="--c:${s.color}" href="competence.html?id=${s.id}">
      <small>${s.id} · ${s.family}</small>
      <h3>${s.title}</h3>
      <p>${projectsOf(s.id).length} projet(s) lié(s)</p>
    </a>
  `;
}

document.querySelectorAll("#nav a").forEach((a) =>
  a.addEventListener("click", () => nav.classList.remove("open"))
);