const root = document.querySelector("#skill");

const id = new URLSearchParams(location.search).get("id");
const s = skillById(id);

if (!s) {
  root.innerHTML = `<p>Compétence introuvable. <a href="competences.html">← Retour aux compétences</a></p>`;
} else {
  document.title = `${s.id} — Portfolio`;
  root.innerHTML = `
    <a href="competences.html">← Retour aux compétences</a>
    <p class="kicker" style="color:${s.color}">${s.id} · ${s.family}</p>
    <h1>${s.title}</h1>
    <p class="lead">${s.explanation}</p>
    <h2>Projets liés</h2>
    <div class="grid">
      ${projectsOf(s.id).map(projectCard).join("") || "<p>Aucun projet associé pour le moment.</p>"}
    </div>
  `;
}