const root = document.querySelector("#skills");
const search = document.querySelector("#search");

function show() {
  const q = search.value.toLowerCase();

  const html = families
    .map((f) => {
      const found = skills.filter(
        (s) =>
          s.family === f.name &&
          (s.id + " " + s.title + " " + s.explanation)
            .toLowerCase()
            .includes(q),
      );

      if (found.length === 0) return "";

      return `
        <h2 style="color:${familyColor(f.name)}">${f.code} · ${f.description}</h2>
        <div class="grid">${found.map(skillCard).join("")}</div>
      `;
    })
    .join("");

  root.innerHTML = html || "<p>Aucune compétence trouvée.</p>";
}

search.addEventListener("input", show);
show();