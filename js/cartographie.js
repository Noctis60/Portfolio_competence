const map = document.querySelector("#map");
const panelBox = document.querySelector("#panel");

let selected = null; // identifiant du nœud sélectionné, ou null
let query = ""; // texte tapé dans le champ de recherche

const Y = (i) => 44 + i * 80; // Taille des colones
const cut = (t, n) => (t.length > n ? t.slice(0, n - 1) + "…" : t);

// Les identifiants reliés au nœud n°id : des compétences si c'est un projet, des projets sinon
function related(id) {
  const p = projects.find((x) => x.id === id);
  if (p) return p.associations.map((a) => a.skill);
  return projectsOf(id).map((x) => x.id);
}

// Un nœud est "estompé" s'il y a une sélection et qu'il n'est ni elle-même ni relié à elle
const isDim = (id, text = "") =>
  (selected && selected !== id && !related(selected).includes(id)) ||
  (query && !(id + " " + text).toLowerCase().includes(query));

function node(id, title, sub, x, y, color) {
  const cls = [
    "node",
    isDim(id, title + " " + sub) ? "dim" : "",
    selected === id ? "selected" : "",
  ].join(" ");
  return `
    <g class="${cls}" data-id="${id}">
      <rect x="${x}" y="${y}" width="220" height="50" rx="10" />
      <circle cx="${x + 18}" cy="${y + 25}" r="5" fill="${color}" />
      <text class="title" x="${x + 34}" y="${y + 22}">${cut(title, 22)}</text>
      <text class="sub" x="${x + 34}" y="${y + 39}">${cut(sub, 26)}</text>
    </g>
  `;
}

function lines() {
  return projects
    .flatMap((p, i) =>
      p.associations.map((a) => {
        const j = skills.findIndex((s) => s.id === a.skill);
        const active = selected === p.id || selected === a.skill;
        const state = !selected ? "" : active ? "on" : "off";
        return `<path class="line ${state} ${a.status === "à confirmer" ? "pending" : ""}"
          d="M240 ${Y(i) + 25} C450 ${Y(i) + 25}, 450 ${Y(j) + 25}, 660 ${Y(j) + 25}" />`;
      }),
    )
    .join("");
}

function panel() {
  const p = projects.find((x) => x.id === selected);
  const s = skillById(selected);

  if (p) {
    return `
      <small>Projet sélectionné</small>
      <h3>${p.name}</h3>
      <p>${p.short}</p>
      <p>${p.associations.length} relation(s)</p>
      <a class="button primary" href="projet.html?id=${p.id}">Ouvrir la fiche →</a>
    `;
  }
  if (s) {
    return `
      <small>Apprentissage sélectionné</small>
      <h3>${s.id}</h3>
      <p>${s.title}</p>
      <p>${projectsOf(s.id).length} projet(s)</p>
      <a class="button primary" href="competence.html?id=${s.id}">Ouvrir la fiche →</a>
    `;
  }
  return `<h3>Sélectionnez un nœud</h3><p>Ses connexions seront mises en évidence ici.</p>`;
}

const legend = `
  <div class="legend">
    <small>Légende</small>
    <p><span class="dot" style="background:#4B8DFF"></span>Projet</p>
    ${families
      .map(
        (f) =>
          `<p><span class="dot" style="background:${familyColor(f.name)}"></span>${f.name}</p>`,
      )
      .join("")}
    <p>- - - Relation à confirmer</p>
  </div>
`;
function draw() {
  const height = Math.max(projects.length, skills.length) * 80 + 44;
  map.setAttribute("viewBox", `0 0 900 ${height}`);

  map.innerHTML =
    lines() +
    `<text class="col" x="20" y="24">PROJETS · ${projects.length}</text>
     <text class="col" x="660" y="24">APPRENTISSAGES · ${skills.length}</text>` +
    projects
      .map((p, i) =>
        node(
          p.id,
          p.name,
          `${p.associations.length} connexion(s)`,
          20,
          Y(i),
          p.accent,
        ),
      )
      .join("") +
    skills
      .map((s, i) => node(s.id, s.id, s.title, 660, Y(i), s.color))
      .join("");

  panelBox.innerHTML = legend + panel();
}

map.addEventListener("click", (e) => {
  const g = e.target.closest(".node");
  if (!g) return;
  selected = selected === g.dataset.id ? null : g.dataset.id;
  draw();
});

const searchBox = document.querySelector("#search");

searchBox.addEventListener("input", (e) => {
  query = e.target.value.toLowerCase();
  draw();
});

document.querySelector("#reset").addEventListener("click", () => {
  selected = null;
  query = "";
  searchBox.value = "";
  draw();
});

draw();
