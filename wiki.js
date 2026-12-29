// Le wiki : les textes sont dans wiki.html, les tableaux viennent des données du jeu (donnees.js, lieux.js)
const $ = id => document.getElementById(id);
const tous = (s, f) => document.querySelectorAll(s).forEach(f);
const simple = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/œ/g, "oe").replace(/[’']/g, " ");
const val = JEU.regions[0];
JEU.grottes.forEach(d => { if (d.nom === "Lumen") { d.nom = "Garde Lumen"; d.classe = "Consortium Lumen"; } });

// --- les objets : l'icône du jeu devant le nom (donnees_site.rb cherche ici les noms écrits entre guillemets)
const CACHES = ["Potion", "Poké Ball", "Antidote", "Super Potion", "Super Ball", "Huile", "Rappel", "Pierre Plante", "Fer", "Perle", "Guérison", "Morceau d’Étoile", "Corde Sortie", "Super Bonbon", "Baie Oran", "Filet Ball", "Encens Fleur", "Encens Vague", "Miel", "Poudre Claire", "Pierre Eau", "Super Repousse", "Repousse Max", "Hyper Potion", "Hyper Ball", "Perle", "Grande Perle", "Pierrallégée", "Élixir", "Huile Max", "Pépite", "Total Soin", "Pierre Nuit", "Pierre Glace", "Pierre Feu", "Rune Sort", "Poussière Étoile"];
const image = nom => { const k = JEU.icones[nom] || JEU.icones[nom.replace("'", "’")]; return k ? `<img class="obj" src="images/objets/${k}.png" alt="">` : ""; };
tous("[data-objet]", e => e.insertAdjacentHTML("afterbegin", image(e.dataset.objet)));
tous("[data-badge]", e => { e.innerHTML = BADGES[e.dataset.badge]; });
const objet = t => image(/^C[ST]\d+/.test(t) ? t.slice(0, 4) : t.split(",")[0].replace(/^\d+ /, "").replace(/(Ball|Potion|Rappel)s$/, "$1"));

// --- les cartes annotées (une case = 16 pixels)
const repere = (c, x, y, sorte, texte, titre, lien) => `<${lien ? "a" : "span"} class="rep ${sorte}"${lien ? ` href="#${lien}"` : ""} title="${echappe(titre)}" style="left:${(x + .5 - c[0]) / c[2] * 100}%;top:${(y + .5 - c[1]) / c[3] * 100}%">${texte}</${lien ? "a" : "span"}>`;
const placer = { route1: d => JEU.plans.route1.dresseurs[simple(d.nom)], route2: (d, i) => Object.values(JEU.plans.route2.dresseurs)[i], grottes: (d, i) => Object.values(JEU.plans.grottes.dresseurs)[i] };
["vergers", "cascades", "route3", "salines", "arene3", "digue", "tourbieres", "arene4", ...Object.keys(SUITE_CARTES).filter(k => JEU[k] && JEU.plans[k])].forEach(k => { placer[k] = (d, i) => Object.values(JEU.plans[k].dresseurs)[i]; });
tous("[data-carte]", e => {
  const k = e.dataset.carte, c = CARTES[k], plan = JEU.plans[k] || {}, bats = BATIMENTS[k], dr = placer[k] && JEU[k], caches = k === "saule" ? JEU.plans.piquets.map(p => [p, "Un piquet du jardinier"]) : Object.entries(c.tresors || {}).filter(([o]) => plan.objets && plan.objets[o]).map(([o, t]) => [plan.objets[o], t]);
  let h = "";
  if (bats) bats.forEach(([cle, nom], i) => { h += repere(c.cadre, ...(plan.portes || plan)[cle], "", i + 1, nom, `${k}-${cle}`); });
  if (dr) dr.forEach((d, i) => { h += repere(c.cadre, ...placer[k](d, i).slice(0, 2), "dre", i + 1, `${d.nom}, ${d.classe}`, `${k}-d${i + 1}`); });
  (c.lieux || []).forEach(([x, y, t], i) => { h += repere(c.cadre, x, y, "lie", String.fromCharCode(65 + i), t); });
  caches.forEach(([p, t]) => { h += repere(c.cadre, p[0], p[1], "tre", "!", t); });
  const legende = [bats && `<li><span class="rep">1</span>Bâtiments</li>`, dr && `<li><span class="rep dre">1</span>Dresseurs</li>`, ...(c.lieux || []).map(([, , t], i) => `<li><span class="rep lie">${String.fromCharCode(65 + i)}</span>${t}</li>`)].filter(Boolean).join("");
  e.classList.add("carte"); e.style.setProperty("--w", c.cadre[2] * 32 + "px");
  e.innerHTML = `<div class="outils"><button class="bouton petit" type="button" aria-pressed="false">Agrandir la carte</button>${caches.length ? `<label><input type="checkbox">${k === "saule" ? "Montrer les piquets du jardinier" : "Montrer les objets cachés"}</label>` : ""}</div><div class="vue"><div class="plan"><img src="images/cartes/${k}.png" width="${c.cadre[2] * 16}" height="${c.cadre[3] * 16}" alt="Plan du lieu" loading="lazy">${h}</div></div><ul class="legende">${legende}</ul>`;
  const b = e.querySelector("button"), v = e.querySelector(".vue");
  b.addEventListener("click", () => { const g = e.classList.toggle("grand"); b.textContent = g ? "Réduire la carte" : "Agrandir la carte"; b.setAttribute("aria-pressed", g); if (g) { v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2; v.scrollTop = (v.scrollHeight - v.clientHeight) / 2; } });
  e.querySelector("input")?.addEventListener("change", x => e.classList.toggle("tresors", x.target.checked));
  // la carte agrandie se déplace à la souris
  let d = null;
  v.addEventListener("pointerdown", x => { if (e.classList.contains("grand") && x.pointerType === "mouse" && !x.target.closest("a")) { d = [x.clientX + v.scrollLeft, x.clientY + v.scrollTop]; v.setPointerCapture(x.pointerId); x.preventDefault(); } });
  v.addEventListener("pointermove", x => { if (d) { v.scrollLeft = d[0] - x.clientX; v.scrollTop = d[1] - x.clientY; } });
  v.addEventListener("pointerup", () => { d = null; });
});
tous("[data-tresors]", e => { e.innerHTML = `<ul class="gains">${Object.values(CARTES[e.dataset.tresors].tresors).map(t => `<li>${objet(t)}${t}</li>`).join("")}</ul><p class="note">Coche « Montrer les objets cachés » au-dessus de la carte pour les situer.</p>`; });
// un morceau de carte, à la taille du jeu réduite de moitié
tous("[data-lieu]", e => { const [k, x, y] = e.dataset.lieu.split(","), c = CARTES[k].cadre; e.style.cssText = `background-image:url(images/cartes/${k}.png);background-position:${150 - (+x - c[0]) * 16}px ${-Math.max(0, (+y - c[1]) * 16 - 112)}px`; });

// --- la région
$("region").innerHTML = `<img src="images/cartes/valdore.png" alt="Carte de Valdoré" width="256" height="168">` + (() => { let k = 0; return REGION.map(l => `<${l.lien ? `a href="#${l.lien}"` : "span"} class="rep${l.prevu ? " prevu" : ""}" style="left:${l.x / .32}%;top:${l.y / .21}%" title="${echappe(l.nom)}">${l.prevu ? "" : ++k}</${l.lien ? "a" : "span"}>`).join(""); })();
$("region").insertAdjacentHTML("afterend", `<div class="lots lieux">${REGION.filter(l => l.lien).map((l, i) => `<a class="lot" href="#${l.lien}"><span class="rep">${i + 1}</span><h4>${l.nom}</h4><p>${l.texte}</p></a>`).join("")}</div>`);

// --- les bâtiments, les Pokémon, les dresseurs
const etages = img => { const l = [["_haut", "À l'étage"], ["_cave", "À la cave"]].filter(([s]) => ETAGES.includes(img + s)); return l.length ? `<div class="niv"><button type="button" data-i="${img}" aria-pressed="true">En bas</button>${l.map(([s, n]) => `<button type="button" data-i="${img + s}" aria-pressed="false">${n}</button>`).join("")}</div>` : ""; };
document.addEventListener("click", e => { const b = e.target.closest(".niv button"); if (!b) return; b.closest(".bat").querySelector(".im img").src = `images/lieux/${b.dataset.i}.png`; b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); });
tous("[data-bats]", e => { const k = e.dataset.bats; e.innerHTML = BATIMENTS[k].map(([cle, nom, texte, img], i) => `<article class="bat" id="${k}-${cle}"><div class="im"><img src="images/lieux/${img}.png" alt="L'intérieur : ${echappe(nom)}" loading="lazy"><img class="fac" src="images/lieux/${k}_${cle}.png" alt="" loading="lazy"></div>${etages(img)}<h4><span>${i + 1}</span>${nom}</h4><p>${texte}</p></article>`).join(""); });
const carteSauvage = fond => s => `<article class="pk ${fond || ""}"><div class="f"><img src="images/pokemon/${s.n}.png" alt="" loading="lazy"></div><h4>${s.nom}</h4>${s.types ? s.types.map(type).join(" ") : ""}<p>Niveaux ${s.min} à ${s.max}</p>${s.rare === undefined ? "" : s.rare ? `<p class="rare">Rare</p>` : `<p>Courant</p>`}</article>`;
tous("[data-sauv]", e => { e.innerHTML = JEU[e.dataset.sauv].map(carteSauvage(e.dataset.fond)).join(""); });
tous("[data-dress]", e => { const k = e.dataset.dress; e.innerHTML = JEU[k].map((d, i) => `<article class="dr" id="${k}-d${i + 1}"><img src="images/persos/${d.image}.png" alt="" loading="lazy"><div><h4>${placer[k] ? `<span class="n">${i + 1}</span>` : ""}${d.nom}<small>${d.classe}</small></h4><ul>${d.equipe.map(p => `<li>${icone(p.n)}${p.nom}<b>N. ${p.niveau}</b></li>`).join("")}</ul></div></article>`).join(""); });
const types = new Map(JEU.regions.flatMap(r => r.especes.map(e => [e.n, e.types])));
$("peche-t").innerHTML = JEU.peche.map(p => `<h3>${p.lieu}</h3><div class="sauv">${p.especes.map(s => carteSauvage("eau")({ ...s, types: types.get(s.n) })).join("")}</div><details class="sol"><summary>Avec la Méga Canne</summary><div class="sauv">${p.grosses.map(s => carteSauvage("eau")({ ...s, types: types.get(s.n) })).join("")}</div></details>`).join("");
const CHAMPIONS = {
  lise: { nom: "Lise", c: "--c1:#2f7a3c;--c2:#174a2a", texte: "Elle endort, paralyse et draine. Garde de quoi soigner les statuts, et viens avec plusieurs Pokémon proches du niveau 18 : un seul ne suffira pas." },
  bastien: { nom: "Bastien", c: "--c1:#8a6a45;--c2:#46352a", texte: "Une équipe lente et très solide. Viens avec plusieurs Pokémon proches du niveau 24." },
  marine: { nom: "Marine", c: "--c1:#2f7fb8;--c2:#173a6b", texte: "Elle endort, fait tomber la pluie et finit avec un Aquali de niveau 30. Garde de quoi réveiller ton équipe, et viens avec plusieurs Pokémon proches du niveau 29." },
  ysee: { nom: "Ysée", c: "--c1:#7a4fa8;--c2:#33205a", texte: "Elle embrouille, brûle et prend son temps, comme dans ses contes. Son Lugulabre frappe très fort. Viens avec plusieurs Pokémon proches du niveau 35, et de quoi soigner les brûlures." },
  volta: { nom: "Volta", c: "--c1:#c99a1c;--c2:#4d3a0c", texte: "Elle frappe vite et change souvent de Pokémon. Un Pokémon Sol fait presque tout le travail, mais garde une réponse contre Emolga. Viens avec plusieurs Pokémon proches du niveau 42." },
  kenzo: { nom: "Kenzo", c: "--c1:#b5532f;--c2:#4a1e12", texte: "Le troisième combat d'affilée, sans soin entre les trois. Économise tes meilleurs Pokémon pour lui. Viens avec une équipe complète, proche du niveau 47." },
  nell: { nom: "Nell", c: "--c1:#4a9ccf;--c2:#1b3f6b", texte: "Une équipe rapide, puis un Mammochon qui encaisse. Viens avec plusieurs Pokémon proches du niveau 52, et garde le Feu ou l'Acier pour la fin." },
  corentin: { nom: "Corentin", image: "marek", c: "--c1:#40549c;--c2:#161f47", texte: "L'équipe la plus forte de Valdoré avant la Ligue. Son Drattak finit souvent le combat seul. Viens avec plusieurs Pokémon proches du niveau 56, et des attaques Glace." }
};
tous("[data-champ]", e => { const k = e.dataset.champ, c = CHAMPIONS[k]; e.innerHTML = `<article class="champ" style="${c.c}"><div class="po"><img src="images/persos/${c.image || k}.png" alt="${c.nom}"></div><div class="in"><h4>${c.nom}</h4><p>${c.texte}</p><div class="eq">${JEU[k].map(p => `<div><img src="images/pokemon/${p.n}.png" alt="">${p.nom}<b>N. ${p.niveau}</b></div>`).join("")}</div></div></article>`; });
$("lys").innerHTML = [1, 0, 1, 0, 1, 0, 1, 0, 1].map(o => `<span${o ? ' class="oui"' : ""}>${o ? `<svg viewBox="0 0 44 44"><g fill="#fff" stroke="#b46a9a" stroke-width="2"><path d="M22 22C14 14 16 5 22 3 28 5 30 14 22 22Z"/><path d="M22 22C11 23 4 17 4 11 11 9 19 13 22 22Z"/><path d="M22 22C33 23 40 17 40 11 33 9 25 13 22 22Z"/><path d="M22 22C16 32 19 39 22 41 25 39 28 32 22 22Z"/></g><circle cx="22" cy="22" r="4" fill="#f2c832"/></svg>` : ""}</span>`).join("");
$("plafonds").innerHTML = [...val.plafonds.map((n, i) => [n, i ? `${i} badge${i > 1 ? "s" : ""}` : "Au départ", true]), [val.final, "Ligue gagnée", true]].map(([n, t, ici]) => `<div${ici ? ' class="ici"' : ""} style="--k:${(n / val.final).toFixed(3)}"><i></i><b>${n}</b><span>${t}</span></div>`).join("");
$("ct-t").innerHTML = JEU.ct.map(c => `<article class="lot"><i>${image(c.objet)}</i><h4>${c.objet} ${c.capacite}</h4><small>${c.lieu}</small></article>`).join("");

// --- le Pokédex
const vus = new Set([...JEU.sauvages, ...JEU.sauvages2, ...JEU.sauvages3, ...Object.keys(JEU).filter(k => k.startsWith("sauv_")).flatMap(k => JEU[k]), ...JEU.peche.flatMap(p => [...p.especes, ...p.grosses])].map(s => s.n));
$("d-region").innerHTML = JEU.regions.map((r, i) => `<option value="${i}">${r.nom}</option>`).join("");
$("d-type").innerHTML = "<option value=''>Tous</option>" + [...new Set([...types.values()].flat())].sort((a, b) => a.localeCompare(b, "fr")).map(t => `<option>${t}</option>`).join("");
function dex() {
  const l = JEU.regions[$("d-region").value].especes.filter(e => (!$("d-type").value || e.types.includes($("d-type").value)) && simple(e.nom).includes(simple($("d-nom").value)));
  $("d-nb").textContent = l.length ? `${l.length} espèce${l.length > 1 ? "s" : ""}` : "Aucune espèce ne correspond. Essaie un autre nom, un autre type ou une autre région.";
  $("d-liste").innerHTML = l.map(e => `<li${vus.has(e.n) ? ' class="vu"' : ""}>${icone(e.n, true)}<div>${e.nom}<br>${e.types.map(type).join(" ")}</div></li>`).join("");
}
["d-region", "d-type", "d-nom"].forEach(i => $(i).addEventListener("input", dex)); dex();

// --- le sommaire, le portail et les chapitres
const chaps = [...document.querySelectorAll(".chap")], titre = c => c.querySelector("h2").textContent, groupes = [...new Set(chaps.map(c => c.dataset.g))];
$("liens").innerHTML = `<a href="#sommet-du-wiki">Accueil du wiki</a>` + groupes.map(g => `<div class="g">${g}</div>` + chaps.filter(c => c.dataset.g === g).map(c => `<a href="#${c.id}">${titre(c)}</a>`).join("")).join("");
$("portail").innerHTML = groupes.map(g => `<h2>${g}</h2><div>${chaps.filter(c => c.dataset.g === g).map(c => `<a class="tuile" href="#${c.id}"><i style="background-image:${c.querySelector(".ban").style.getPropertyValue("--img")}"></i><b>${titre(c)}</b><span>${c.querySelector(".ban p").textContent}</span></a>`).join("")}</div>`).join("");
chaps.forEach((c, i) => { const a = chaps[i - 1], b = chaps[i + 1]; c.insertAdjacentHTML("beforeend", `<div class="suite">${a ? `<a class="bouton bleu petit" href="#${a.id}">← ${titre(a)}</a>` : "<span></span>"}${b ? `<a class="bouton bleu petit" href="#${b.id}">${titre(b)} →</a>` : ""}</div>`); });
const titrePage = document.title;
function montrer(defile) {
  const cible = $(decodeURIComponent(location.hash.slice(1))), c = cible && cible.closest(".chap");
  chaps.forEach(x => { x.hidden = x !== c; });
  $("portail").hidden = !!c; $("sommet-du-wiki").hidden = !!c;
  document.title = c ? `${titre(c)} | ${titrePage}` : titrePage;
  tous("#liens a", a => { if (a.hash === (c ? "#" + c.id : "#sommet-du-wiki")) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  if (matchMedia("(max-width: 960px)").matches) $("sommaire").open = false;
  tous(".choisi", x => x.classList.remove("choisi"));
  if (c && cible !== c) { cible.classList.add("choisi"); cible.scrollIntoView({ block: "center" }); } else if (defile) scrollTo(0, 0);
}
addEventListener("hashchange", () => montrer(true)); montrer(!!location.hash);

// --- la recherche : chaque titre de fiche, chaque espèce et chaque pièce d'une équipe
const index = [];
chaps.forEach(c => {
  index.push([titre(c), "Chapitre", "#" + c.id, 0]);
  c.querySelectorAll("h4").forEach(h => { const f = h.closest("[id]"), t = [...h.childNodes].filter(x => x.nodeType === 3 || x.nodeName === "BR").map(x => x.textContent).join("").trim(); if (t) index.push([t, titre(c), "#" + (f ? f.id : c.id), 1]); });
  c.querySelectorAll("details.sol > summary").forEach(s => index.push([s.textContent, titre(c), "#" + c.id, 2]));
});
Object.entries({ route1: "route1", route2: "route2", grottes: "grottes", villes: "saule", arene: "arene", arene2: "arene2", vergers: "vergers", cascades: "cascades", route3: "route3", salines: "salines", arene3: "arene3", digue: "digue", tourbieres: "tourbieres", arene4: "arene4", conseil: "ligue", ...Object.fromEntries(Object.keys(SUITE_CARTES).filter(k => JEU[k]).map(k => [k, CARTES[k].chap || k])) }).forEach(([k, c]) => JEU[k].forEach((d, i) => d.equipe.forEach(p => index.push([p.nom, `Équipe de ${d.nom}, ${titre($(c))}`, `#${k}-d${i + 1}`, 3]))));
JEU.regions.forEach((r, i) => r.especes.forEach(e => index.push([e.nom, `Pokédex de ${r.nom}`, "#dex", 4, i])));
Object.entries(CARTES).forEach(([k, c]) => Object.values(c.tresors || {}).forEach(t => index.push([t, `Objet caché, ${titre($(c.chap || k))}`, "#" + (c.chap || k), 2])));
index.forEach(x => { x.cle = simple(x[0]); });
// Si les titres ne suffisent pas : le texte des fiches et des paragraphes, avec les mots autour
let textes = null;
function dansLeTexte(q) {
  textes = textes || chaps.flatMap(c => [...c.querySelectorAll("article, p, li, tr")].filter(e => e.nodeName === "ARTICLE" || !e.closest("article, [data-dress], .legende")).map(e => {
    const brut = e.innerText || e.textContent, net = brut.replace(/\s+/g, " ").trim(), h = e.querySelector("h4");
    return { net, cle: simple(net), titre: h ? h.firstChild.textContent.trim() || h.textContent.trim() : "", lien: "#" + (e.closest("[id]") || c).id, ou: titre(c) };
  }));
  return textes.filter(x => x.cle.includes(q)).slice(0, 12).map(x => {
    const i = x.cle.indexOf(q), d = Math.max(0, x.net.lastIndexOf(" ", Math.max(0, i - 18)) + 1), bout = (d ? "… " : "") + x.net.slice(d, d + 58).trim() + (d + 58 < x.net.length ? " …" : "");
    return [x.titre || bout, x.ou, x.lien, 5];
  });
}
let trouves = [];
function chercher() {
  const q = simple($("q").value.trim()), l = $("trouves");
  if (q.length < 2) { l.hidden = true; return; }
  const vu = new Set();
  trouves = index.filter(x => x.cle.includes(q)).sort((a, b) => (b.cle.startsWith(q) - a.cle.startsWith(q)) || a[3] - b[3]).filter(x => { const k = x[0] + x[1]; if (vu.has(k)) return false; vu.add(k); return true; }).slice(0, 12);
  if (trouves.length < 6 && q.length > 2) trouves = trouves.concat(dansLeTexte(q).filter(x => { const k = x[0] + x[1]; if (vu.has(k)) return false; vu.add(k); return true; })).slice(0, 12);
  l.innerHTML = trouves.length ? trouves.map((x, i) => `<li><a href="${x[2]}" data-i="${i}">${echappe(x[0])}<small>${echappe(x[1])}</small></a></li>`).join("") : `<li class="rien">Rien à ce nom. Essaie un mot plus court.</li>`;
  l.hidden = false;
}
$("q").addEventListener("input", chercher); $("q").addEventListener("focus", chercher);
$("q").addEventListener("keydown", e => { if (e.key === "Enter") $("trouves").querySelector("a")?.click(); if (e.key === "ArrowDown") { e.preventDefault(); $("trouves").querySelector("a")?.focus(); } });
$("trouves").addEventListener("keydown", e => { const a = e.target.closest("li"), b = e.key === "ArrowDown" ? a.nextElementSibling : e.key === "ArrowUp" ? a.previousElementSibling : null; if (b) { e.preventDefault(); b.querySelector("a")?.focus(); } });
$("trouves").addEventListener("click", e => {
  const a = e.target.closest("a"); if (!a) return;
  const x = trouves[a.dataset.i];
  if (x[3] === 4) { $("d-region").value = x[4]; $("d-type").value = ""; $("d-nom").value = x[0]; dex(); }
  $("trouves").hidden = true; $("q").value = "";
  if (a.hash === location.hash) { e.preventDefault(); montrer(true); }
});
document.addEventListener("click", e => { if (!e.target.closest(".cherche")) $("trouves").hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") $("trouves").hidden = true; });

// L'empreinte du launcher vient de la liste signée des fichiers : elle suit toujours la version en ligne
if (!LOCAL) fetch("manifeste.json").then(r => r.json()).then(m => { const e = document.getElementById("empreinte"); e.querySelector("code").textContent = m.launcher; e.hidden = false; }).catch(() => {});
