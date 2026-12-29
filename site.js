// Menu, pied de page et petits dessins communs à toutes les pages (notes.js est écrit par publier.ps1)
const PAGES = [["index.html", "Le jeu"], ["personnages.html", "Personnages"], ["wiki.html", "Wiki"], ["notes.html", "Mises à jour"]];
const DISCORD = "https://discord.gg/tAGdrMXn76"; // l'invitation du serveur : vide, tous les liens Discord du site disparaissent
const LOCAL = location.protocol === "file:" && !location.search.includes("web"); // ouvert depuis le launcher : le jeu est déjà installé
const echappe = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const COULEURS = { Normal: "#8e8a74", Feu: "#d9592a", Eau: "#3f76d8", Plante: "#4c9a3c", "Électrik": "#c79a0a", Glace: "#4ba7a9", Combat: "#ab3528", Poison: "#93439a", Sol: "#b08a3c", Vol: "#7b75cf", Psy: "#d94e79", Insecte: "#829118", Roche: "#968432", Spectre: "#6a5590", Dragon: "#5a3fd0", "Ténèbres": "#5e4a3d", Acier: "#7a7a9c", "Fée": "#cc6c9c" };
const type = t => `<span class="type" style="background:${COULEURS[t] || "#777"}">${t}</span>`;
const icone = (n, grand) => { const c = grand ? 64 : 32; return `<span class="ic${grand ? " g" : ""}" style="background-position:${-((n - 1) % 32) * c}px ${-Math.floor((n - 1) / 32) * c}px"></span>`; };
const marcheur = nom => { const k = typeof MARCHE === "undefined" ? -1 : MARCHE.indexOf(nom); return k < 0 ? "" : `<span class="marcheur" style="background-position-y:${-64 * k}px"></span>`; };
// Les badges, dessinés pour Valdoré
const BADGES = {
  saule: `<svg viewBox="0 0 44 44" role="img" aria-label="Badge Saule"><circle cx="22" cy="22" r="20" fill="#dca23a" stroke="#6b430b" stroke-width="2"/><circle cx="22" cy="22" r="15" fill="#fff3c9"/><path d="M12 31C10 18 19 9 34 10 34 25 26 34 12 31Z" fill="#3f9a4b" stroke="#1f5b2b" stroke-width="2"/><path d="M12 32C17 24 23 18 30 14M18 25l-1-6M22 20l0-5M20 24l6 1M25 19l5 1" fill="none" stroke="#d6f3c4" stroke-width="1.6"/></svg>`,
  silex: `<svg viewBox="0 0 44 44" role="img" aria-label="Badge Silex"><path d="M22 2 40 13V31L22 42 4 31V13Z" fill="#8d8f98" stroke="#33353d" stroke-width="2"/><path d="M22 7 35 15V29L22 37 9 29V15Z" fill="#d7d9df"/><path d="M22 9 29 19 25 34H19L15 19Z" fill="#46c2bd" stroke="#176764" stroke-width="2"/><path d="M22 9V34M15 19H29" stroke="#c9fbf4" stroke-width="1.6"/></svg>`,
  corail: `<svg viewBox="0 0 44 44" role="img" aria-label="Badge Corail"><path d="M22 2C31 9 40 18 40 27A18 15 0 0 1 4 27C4 18 13 9 22 2Z" fill="#2f7fc4" stroke="#123a66" stroke-width="2"/><path d="M22 8C29 14 35 20 35 27A13 10.5 0 0 1 9 27C9 20 15 14 22 8Z" fill="#cdeefa"/><path d="M22 36V22M22 31C16 30 13 26 13 21M22 27C28 26 31 23 31 18M22 24C19 21 18 18 19 14M13 25L10 23M31 22L34 22M24 20C25 18 25 16 24 13" fill="none" stroke="#d8434f" stroke-width="3" stroke-linecap="round"/></svg>`,
  brume: `<svg viewBox="0 0 44 44" role="img" aria-label="Badge Brume"><path d="M22 2 42 22 22 42 2 22Z" fill="#7450ad" stroke="#2b1a4a" stroke-width="2" stroke-linejoin="round"/><path d="M22 8 36 22 22 36 8 22Z" fill="#dccff2"/><circle cx="22" cy="10" r="2.4" fill="none" stroke="#2b1a4a" stroke-width="1.8"/><path d="M17 18H27V29H17Z" fill="#f5b836" stroke="#2b1a4a" stroke-width="2"/><path d="M14.5 18 18.5 13H25.5L29.5 18Z" fill="#5b3b94" stroke="#2b1a4a" stroke-width="1.8" stroke-linejoin="round"/><path d="M22 28C19 26.4 20 23 22 20.4 24 23 25 26.4 22 28Z" fill="#fffbe0"/><path d="M9 24C11 22 12.5 25 14.5 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M13 31.5C16 29 19 33.5 23 31.5S29 30 32 31.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  volt: `<svg viewBox="0 0 44 44" role="img" aria-label="Badge Volt"><path d="M14 2H30L42 14V30L30 42H14L2 30V14Z" fill="#e0a51c" stroke="#5f4206" stroke-width="2" stroke-linejoin="round"/><path d="M16 7H28L37 16V28L28 37H16L7 28V16Z" fill="#fff6c4"/><path d="M25 6 11 24H20L17 38 33 18H24L28 6Z" fill="#f7c81e" stroke="#7a4a00" stroke-width="2.2" stroke-linejoin="round"/><path d="M24.5 10 16 21.5H22.5" fill="none" stroke="#fffbe0" stroke-width="2" stroke-linecap="round"/></svg>`,
  poing: `<svg viewBox="0 0 44 44" role="img" aria-label="Badge Poing"><rect x="3" y="3" width="38" height="38" rx="9" fill="#b5492c" stroke="#4e1a0e" stroke-width="2"/><rect x="8" y="8" width="28" height="28" rx="6" fill="#fde3c4"/><path d="M12 22H32V28C32 33 29 35 22 35 15 35 12 33 12 28Z" fill="#e79a63" stroke="#5e2713" stroke-width="2"/><g fill="#f2b27c" stroke="#5e2713" stroke-width="2"><rect x="10.5" y="11" width="6" height="13" rx="3"/><rect x="16.2" y="9.5" width="6" height="14.5" rx="3"/><rect x="21.9" y="9.5" width="6" height="14.5" rx="3"/><rect x="27.6" y="11" width="6" height="13" rx="3"/><path d="M12 24.5C17 22.5 24 23 26 25.5 27 28 24 29.8 20 29.5"/></g><path d="M13 33.5H31" stroke="#d8323a" stroke-width="4"/></svg>`,
  givre: `<svg viewBox="0 0 44 44" role="img" aria-label="Badge Givre"><path d="M22 2 28 11.6 39.6 12 34 22 39.6 32 28 32.4 22 42 16 32.4 4.4 32 10 22 4.4 12 16 11.6Z" fill="#4fa3dc" stroke="#163f6d" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="22" r="11.5" fill="#e6f8ff"/><g stroke="#2f7fc0" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M22 12.5V31.500M13.8 17.200 30.200 26.800M13.800 26.800 30.200 17.200"/><path d="M19.500 14.500 22 17 24.500 14.500M19.500 29.500 22 27 24.500 29.500M14 20.500 17.300 19.500 16.500 16M30 20.500 26.700 19.500 27.500 16M14 23.500 17.300 24.500 16.500 28M30 23.500 26.700 24.500 27.500 28" stroke-width="1.7"/></g><circle cx="22" cy="22" r="2.4" fill="#fff" stroke="#2f7fc0" stroke-width="1.6"/></svg>`,
  echo: `<svg viewBox="0 0 44 44" role="img" aria-label="Badge Écho"><path d="M22 2 40 9V23C40 33 32 39 22 42 12 39 4 33 4 23V9Z" fill="#33478f" stroke="#111b40" stroke-width="2" stroke-linejoin="round"/><path d="M22 7.500 35 12.500V23C35 30 29.500 34.500 22 37 14.500 34.500 9 30 9 23V12.500Z" fill="#d3ddfa"/><path d="M10.500 28.500 22 17 33.500 28.500C31 32.500 27 35.300 22 37 17 35.300 13 32.500 10.500 28.500Z" fill="#4a5ea6" stroke="#1c2a5c" stroke-width="2" stroke-linejoin="round"/><path d="M22 17 27 22 24.300 23.800 22 21.800 19.700 23.800 17 22Z" fill="#fff"/><path d="M18.500 14.500C20.500 12.600 23.500 12.600 25.500 14.500M15.300 12.300C19 8.900 25 8.900 28.700 12.300" fill="none" stroke="#e0a320" stroke-width="2.2" stroke-linecap="round"/></svg>`
};

const ici = document.body.dataset.page;
document.body.insertAdjacentHTML("afterbegin", `<nav class="menu" aria-label="Menu principal"><a class="marque" href="index.html" aria-label="Écho, accueil">ÉCHO</a>${PAGES.map(([u, t]) => `<a class="l" href="${u}"${u === ici ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="l discord large">Discord</a>${LOCAL ? "" : `<a class="bouton petit pousse" href="Echo.exe">Télécharger</a>`}</nav>`);
document.querySelector("main").insertAdjacentHTML("afterend", `<footer><div class="foule" aria-hidden="true">${["odile", "yann", "heros_m", "noa_m", "timeo", "lise", "goran", "helene", "heros_f", "bastien", "mineuse", "prune", "tanneur", "pecheur", "camelia", "ulrich", "lou", "conteuse", "marin", "gwen"].map(marcheur).join("")}</div>
<p><strong>Créé par BTV</strong></p><p><a href="regles.html">Règles du monde et vie privée</a></p><p class="discord"><a class="discord">Rejoindre le Discord du jeu</a></p><p>Écho est un jeu de fans gratuit et non officiel, en cours de développement. Il n'est ni approuvé ni soutenu par Nintendo, Game Freak, Creatures ou The Pokémon Company, à qui appartient la marque Pokémon.</p><p>Moteur : PSDK et Pokémon Studio, par Pokémon Workshop. Les auteurs des ressources graphiques sont cités dans les crédits du jeu.</p></footer>`);
if (typeof VERSION !== "undefined") document.querySelectorAll(".version").forEach(e => { e.textContent = VERSION; });
document.querySelectorAll(".discord").forEach(e => { if (!DISCORD) e.remove(); else if (e.tagName === "A") { e.href = DISCORD; e.target = "_blank"; e.rel = "noopener"; } });
if (LOCAL) document.querySelectorAll(".telecharger").forEach(e => e.remove());

// Le monde en ligne : combien de joueurs, et les meilleurs dresseurs. Si le serveur ne répond pas, la page n'en parle pas.
const MONDE = "https://02hcns6.cserverhost.cloud"; // la même adresse que dans scripts\\00700 Saga_EnLigne_Reseau.rb
const partout = (nom, faire) => document.querySelectorAll(`[data-monde="${nom}"]`).forEach(faire);
const lire = chemin => fetch(MONDE + chemin, { signal: AbortSignal.timeout(8000) }).then(r => r.ok ? r.json() : Promise.reject(r.status));
partout("fenetre", e => { e.hidden = true; });
if (document.querySelector('[data-monde="etat"]')) lire("/etat").then(m => {
  const k = Number(m.en_ligne) || 0;
  partout("etat", e => { e.textContent = k > 1 ? `${k} joueurs sont en ligne.` : k === 1 ? "Un joueur est en ligne." : "Le monde est ouvert. Entre le premier !"; });
  if (k) partout("foule", e => { e.textContent = k > 1 ? `${k} joueurs en ligne en ce moment` : "Un joueur en ligne en ce moment"; e.hidden = false; });
  partout("fenetre", e => { e.hidden = false; });
}).catch(() => {});
if (document.querySelector('[data-monde="classement"]')) lire("/classement").then(l => {
  const lignes = l.slice(0, 10).map((j, i) => `<tr><td>${i + 1}</td><td>${echappe(String(j.pseudo))}</td><td>${Number(j.points)}</td></tr>`).join("");
  partout("classement", e => { e.innerHTML = lignes ? `<div class="tab"><table><tr><th>Rang</th><th>Dresseur</th><th>Points</th></tr>${lignes}</table></div>` : "<p>Aucun combat classé pour l'instant : la première place est libre.</p>"; });
}).catch(() => {});

const n = document.getElementById("notes");
if (n && typeof NOTES !== "undefined") {
  let liste = false, ouvert = false, h = "";
  const puces = p => { if (p !== liste) { h += p ? "<ul>" : "</ul>"; liste = p; } };
  for (const l of NOTES.replace(/ ([:;?!»])/g, "\u00a0$1").split(/\r?\n/)) {
    puces(l.startsWith("- "));
    if (liste) h += `<li>${echappe(l.slice(2))}</li>`;
    else if (l.startsWith("## ")) h += `<h3>${echappe(l.slice(3))}</h3>`;
    else if (l.startsWith("# ")) { h += `${ouvert ? "</div></article>" : ""}<article class="fen"><h2 class="t">${echappe(l.slice(2))}</h2><div class="c">`; ouvert = true; }
    else if (l.trim()) h += `<p>${echappe(l)}</p>`;
  }
  puces(false); n.innerHTML = h + (ouvert ? "</div></article>" : "");
}
