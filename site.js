// Menu et pied de page communs, version et notes (notes.js est écrit par publier.ps1)
const PAGES = [["index.html", "Le jeu"], ["personnages.html", "Personnages"], ["wiki.html", "Wiki"], ["notes.html", "Notes de mise à jour"]];
const ici = document.body.dataset.page;
document.body.insertAdjacentHTML("afterbegin", `<nav aria-label="Menu principal"><span class="marque">ÉCHO</span>${PAGES.map(([u, t]) => `<a href="${u}"${u === ici ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`);
document.querySelector("main").insertAdjacentHTML("afterend", `<footer><p><strong>Créé par BTV.</strong> Écho est un jeu de fans gratuit et non officiel. Il n'est ni approuvé ni soutenu par Nintendo, Game Freak, Creatures ou The Pokémon Company, à qui appartient la marque Pokémon.</p><p>Moteur : PSDK et Pokémon Studio, par Pokémon Workshop. Les auteurs des ressources graphiques sont cités dans les crédits du jeu.</p></footer>`);
const echappe = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const v = document.getElementById("version");
if (v && typeof VERSION !== "undefined") v.textContent = "Version " + VERSION + ", gratuite";
// Ouvert depuis le dossier du launcher, le jeu est déjà installé
if (location.protocol === "file:") document.getElementById("telecharger")?.remove();
const n = document.getElementById("notes");
if (n && typeof NOTES !== "undefined") {
  let liste = false, h = "";
  for (const l of NOTES.split(/\r?\n/)) {
    const puce = l.startsWith("- ");
    if (puce !== liste) { h += puce ? "<ul>" : "</ul>"; liste = puce; }
    if (puce) h += `<li>${echappe(l.slice(2))}</li>`;
    else if (l.startsWith("## ")) h += `<h3>${echappe(l.slice(3))}</h3>`;
    else if (l.startsWith("# ")) h += `<h2 style="margin-top:44px">${echappe(l.slice(2))}</h2>`;
    else if (l.trim()) h += `<p>${echappe(l)}</p>`;
  }
  n.innerHTML = h + (liste ? "</ul>" : "");
}
