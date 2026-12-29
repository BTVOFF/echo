// Page d'accueil : le récit qui défile, la carte de la région, les pièces, le jour et la nuit
const $ = id => document.getElementById(id);

// Le récit : l'image suit le texte
const scene = document.querySelector(".recit .scene");
const scenes = [...scene.querySelectorAll("img")].map(i => { i.classList.add("net"); const f = i.cloneNode(); f.className = i.className.replace("net", "flou"); scene.prepend(f); return [i, f]; });
const etapes = [...document.querySelectorAll(".recit .pas > div")];
let encours = -1, prevu = false;
function suivre() {
  prevu = false;
  const milieu = innerHeight * .55, i = Math.max(0, etapes.filter(e => e.getBoundingClientRect().top < milieu).length - 1);
  if (i !== encours) { encours = i; scenes.forEach((s, j) => s.forEach(x => x.classList.toggle("vu", i === j))); }
}
addEventListener("scroll", () => { if (!prevu) { prevu = true; requestAnimationFrame(suivre); } }, { passive: true }); suivre();

// La carte de Valdoré
let k = 0;
$("reperes").innerHTML = REGION.map((l, i) => `<button class="rep${l.prevu ? " prevu" : ""}" data-i="${i}" style="left:${l.x / .32}%;top:${l.y / .21}%" aria-label="${l.nom}">${l.prevu ? "" : ++k}</button>`).join("");
$("puces").innerHTML = REGION.map((l, i) => `<button data-i="${i}"${l.prevu ? ' class="prevu"' : ""}>${l.nom}</button>`).join("");
function choisir(i) {
  const l = REGION[i];
  $("fiche").innerHTML = `<div class="t">${l.nom}</div>${l.img ? `<img src="images/${l.img}" alt="">` : ""}<div class="c"><span class="etat ${l.prevu ? "prevu" : "fait"}">${l.prevu ? "Prévu" : "Déjà jouable"}</span><p>${l.texte}</p>${l.lien ? `<p><a class="bouton petit bleu" href="wiki.html#${l.lien}">Voir dans le wiki</a></p>` : ""}</div>`;
  document.querySelectorAll("#reperes button, #puces button").forEach(b => { const c = +b.dataset.i === i; b.classList.toggle("choisi", c); b.setAttribute("aria-pressed", c); });
}
document.querySelector(".region").addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (b) choisir(+b.dataset.i); });
choisir(0);

// Vingt-quatre pièces parmi toutes celles du jeu
const PIECES = [["l_chapelle", "La Chapelle des Absents"], ["l_bains", "Les Bains de la Braise"], ["l_forge", "La forge d'Ulrich"], ["l_salon_the", "Le salon de thé"], ["bourg_phare", "Le phare d'Hélène"], ["l_tour_haut", "La Tour des Murmures"], ["l_maison_conteuse", "Chez Mamm Enora"], ["l_dojo", "Le dojo"], ["silex_cantine", "La cantine de Rosa"], ["l_seuil", "Le Seuil des Géants"], ["corail_theatre", "Le théâtre de la Coquille"], ["corail_aquarium", "L'aquarium de Port-Corail"], ["corail_hotel", "L'Hôtel des Embruns"], ["marais_auberge", "La Grenouille Muette"], ["marais_lanternier", "L'atelier d'Oriel"], ["marais_objets_cave", "La cave des Objets Oubliés"], ["marais_veillee", "La Veillée"], ["lumen_planetarium", "Le Planétarium"], ["stade_loge", "La loge d'honneur"], ["givre_chocolaterie", "La chocolaterie"], ["givre_musee", "Le musée du Glacier"], ["haut_ecoute", "La Salle d'Écoute"], ["haut_boulangerie", "La boulangerie de Haut-Écho"], ["cite_galerie", "La Galerie de la Ligue"]];
$("mosaique").innerHTML = PIECES.map(([f, n]) => `<figure><img src="images/lieux/i_${f}.png" alt="" loading="lazy"><figcaption>${n}</figcaption></figure>`).join("");

// Le jour et la nuit
const VUES = [["forge", "La forge du Hameau de Silex"], ["tour", "La Tour des Murmures"], ["seuil", "Le Seuil des Géants"], ["chapelle", "La Chapelle des Absents"], ["semaphore", "Le sémaphore de la Corniche"], ["plage", "La plage de Port-Corail"], ["relais", "Le Relais de la Digue"], ["conteuses", "Le cercle des Conteuses"], ["marais", "L'Arbre aux Lanternes"]];
$("jn-choix").innerHTML = VUES.map(([f, n], i) => `<button data-f="${f}"${i ? "" : ' class="choisi"'}>${n}</button>`).join("");
$("jn-choix").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const [jour, nuit] = $("jn").querySelectorAll("img");
  jour.src = `images/vues/jour_${b.dataset.f}.png`; jour.alt = b.textContent + ", le jour"; nuit.src = `images/vues/nuit_${b.dataset.f}.png`; nuit.alt = b.textContent + ", la nuit";
  $("jn-choix").querySelectorAll("button").forEach(x => x.classList.toggle("choisi", x === b));
});
$("jn-r").addEventListener("input", e => $("jn").style.setProperty("--p", e.target.value + "%"));

// Les combats et les badges
const COMBATS = [["c_flammes", "Lance-Flammes"], ["c_surf", "Surf"], ["c_eclair", "Tonnerre"], ["c_feuilles", "Tranch'Herbe"], ["c_rival", "Noa te défie"], ["c_attaques", "Choisir une attaque"]];
$("combats").innerHTML = COMBATS.map(([f, n], i) => `<button data-f="${f}"${i ? "" : ' class="choisi"'}>${n}</button>`).join("");
$("combats").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $("combat").src = `images/vues/${b.dataset.f}.png`; $("combat").alt = b.textContent + ", en combat";
  $("combats").querySelectorAll("button").forEach(x => x.classList.toggle("choisi", x === b));
});
Object.keys(BADGES).forEach(b => { const e = document.querySelector(".badge-" + b); if (e) e.innerHTML = BADGES[b]; });

// Les Pokémon
const especes = JEU.regions[0].especes;
[722, 653, 728].forEach(n => { $("s" + n).innerHTML = especes.find(e => e.n === n).types.map(type).join(""); });
const vus = new Map([...Object.keys(JEU).filter(c => c.startsWith("sauv")).flatMap(c => JEU[c]), ...JEU.peche.flatMap(p => [...p.especes, ...p.grosses])].map(s => [s.n, s.nom]));
$("nuee").innerHTML = [...vus].map(([n, nom]) => `<span>${icone(n, true)}${nom}</span>`).join("");
