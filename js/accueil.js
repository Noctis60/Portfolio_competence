//  trouve la grille dans la page
const grid = document.querySelector("#projects-grid");

// La fonction qui fabrique le HTML d'une carte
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

// Étape C : afficher les 3 premiers projets dans la grille
grid.innerHTML = projects.slice(0, 3).map(projectCard).join("");

const familiesGrid = document.querySelector("#families-grid");

function familyCard(f) {
  const list = skills.filter((s) => s.family === f.name);
  const color = list[0]?.color ?? "#7C6EF6";
  return `
    <a class="card" style="--c:${color}" href="competences.html">
      <small>${f.code}</small>
      <h3>${f.description}</h3>
      <p>${list.length} compétences documentées</p>
    </a>
  `;
}


familiesGrid.innerHTML = families.map(familyCard).join("");


