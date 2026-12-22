// Tableaux du wiki, remplis avec les données du jeu (donnees.js, écrit par donnees_site.rb)
const $ = id => document.getElementById(id);
const table = (id, tetes, lignes) => { $(id).innerHTML = `<tr>${tetes.map(t => `<th>${t}</th>`).join("")}</tr>` + lignes.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join("")}</tr>`).join(""); };
const equipe = e => e.map(p => `${p.nom} ${p.niveau}`).join(", ");
const val = JEU.regions[0];
table("plafonds", ["Badges de Valdoré", "Niveau maximum"], [...val.plafonds.map((n, i) => [i, n]), ["Ligue gagnée", val.final]]);
table("sauvages", ["Pokémon", "Types", "Niveaux", "Fréquence"], JEU.sauvages.map(s => [s.nom, s.types.join(", "), `${s.min} à ${s.max}`, s.rare ? "Rare" : "Courant"]));
table("r1", ["Dresseur", "Équipe et niveaux"], JEU.route1.map(d => [`${d.nom}, ${d.classe}`, equipe(d.equipe)]));
table("arene-t", ["Dresseur", "Équipe et niveaux"], JEU.arene.map(d => [`${d.nom}, ${d.classe}`, equipe(d.equipe)]));
table("lise", ["Pokémon", "Niveau"], JEU.lise.map(p => [p.nom, p.niveau]));
table("ct-t", ["CT", "Capacité", "Où la trouver"], JEU.ct.map(c => [c.objet, c.capacite, c.lieu]));
$("d-region").innerHTML = JEU.regions.map((r, i) => `<option value="${i}">${r.nom}</option>`).join("");
$("d-type").innerHTML = "<option value=''>Tous</option>" + [...new Set(JEU.regions.flatMap(r => r.especes.flatMap(e => e.types)))].sort((a, b) => a.localeCompare(b, "fr")).map(t => `<option>${t}</option>`).join("");
const simple = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function dex() {
  const l = JEU.regions[$("d-region").value].especes.filter(e => (!$("d-type").value || e.types.includes($("d-type").value)) && simple(e.nom).includes(simple($("d-nom").value)));
  $("d-nb").textContent = l.length ? `${l.length} espèce${l.length > 1 ? "s" : ""}` : "Aucune espèce ne correspond. Essaie un autre nom, un autre type ou une autre région.";
  $("d-liste").innerHTML = l.map(e => `<li>${e.nom}<small>${e.types.join(", ")}</small></li>`).join("");
}
["d-region", "d-type", "d-nom"].forEach(i => $(i).addEventListener("input", dex)); dex();
