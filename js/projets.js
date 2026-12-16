const list = document.querySelector("#projects-list");
const search = document.querySelector("#search");

function show() {
  const q = search.value.toLowerCase();

  const found = projects.filter((p) =>
    (p.name + " " + p.category + " " + p.technologies.join(" "))
      .toLowerCase()
      .includes(q)
  );

  list.innerHTML = found.length
    ? found.map(projectCard).join("")
    : "<p>Aucun projet trouvé.</p>";
}

search.addEventListener("input", show);
show();