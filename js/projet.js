const root = document.querySelector("#project");

// Lire l'identifiant dans l'adresse : ?id=budgetetu
const id = new URLSearchParams(location.search).get("id");
const p = projects.find((x) => x.id === id);

function associationCard(a) {
  const skill = skillById(a.skill);
  return `
    <a class="card row ${a.status === "à confirmer" ? "pending" : ""}"
       href="competence.html?id=${skill.id}">
      <small>${skill.id} · ${a.status}</small>
      <h3>${skill.title}</h3>
      <p>${a.note}</p>
    </a>
  `;
}

if (!p) {
  root.innerHTML = `<p>Projet introuvable. <a href="projets.html">← Retour aux projets</a></p>`;
} else {
  document.title = `${p.name} — Portfolio`;
  root.innerHTML = `
    <a href="projets.html">← Retour aux projets</a>
    <p class="kicker" style="color:${p.accent}">${p.index} · ${p.category}</p>
    <h1>${p.name}</h1>
    <p class="lead">${p.description}</p>
    <div class="tags">${p.technologies.map((t) => `<span>${t}</span>`).join("")}</div>
    ${
      p.features.length
        ? `<h2>Fonctionnalités</h2><ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>`
        : ""
    }
    <h2>Compétences associées</h2>
    ${
      p.associations.length
        ? p.associations.map(associationCard).join("")
        : "<p>Aucune association documentée pour le moment.</p>"
    }
  `;
}