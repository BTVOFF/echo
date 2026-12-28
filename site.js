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
  brume: `<svg viewBox="0 0 44 44" role="img" aria-label="Badge Brume"><path d="M22 2 42 22 22 42 2 22Z" fill="#7450ad" stroke="#2b1a4a" stroke-width="2" stroke-linejoin="round"/><path d="M22 8 36 22 22 36 8 22Z" fill="#dccff2"/><circle cx="22" cy="10" r="2.4" fill="none" stroke="#2b1a4a" stroke-width="1.8"/><path d="M17 18H27V29H17Z" fill="#f5b836" stroke="#2b1a4a" stroke-width="2"/><path d="M14.5 18 18.5 13H25.5L29.5 18Z" fill="#5b3b94" stroke="#2b1a4a" stroke-width="1.8" stroke-linejoin="round"/><path d="M22 28C19 26.4 20 23 22 20.4 24 23 25 26.4 22 28Z" fill="#fffbe0"/><path d="M9 24C11 22 12.5 25 14.5 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M13 31.5C16 29 19 33.5 23 31.5S29 30 32 31.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`
};

const ici = document.body.dataset.page;
document.body.insertAdjacentHTML("afterbegin", `<nav class="menu" aria-label="Menu principal"><a class="marque" href="index.html" aria-label="Écho, accueil">ÉCHO</a>${PAGES.map(([u, t]) => `<a class="l" href="${u}"${u === ici ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="l discord large">Discord</a>${LOCAL ? "" : `<a class="bouton petit pousse" href="Echo.exe">Télécharger</a>`}</nav>`);
document.querySelector("main").insertAdjacentHTML("afterend", `<footer><div class="foule" aria-hidden="true">${["odile", "yann", "heros_m", "noa_m", "timeo", "lise", "goran", "helene", "heros_f", "bastien", "mineuse", "prune", "tanneur", "pecheur", "camelia", "ulrich", "lou", "conteuse", "marin", "gwen"].map(marcheur).join("")}</div>
<p><strong>Créé par BTV</strong></p><p class="discord"><a class="discord">Rejoindre le Discord du jeu</a></p><p>Écho est un jeu de fans gratuit et non officiel, en cours de développement. Il n'est ni approuvé ni soutenu par Nintendo, Game Freak, Creatures ou The Pokémon Company, à qui appartient la marque Pokémon.</p><p>Moteur : PSDK et Pokémon Studio, par Pokémon Workshop. Les auteurs des ressources graphiques sont cités dans les crédits du jeu.</p></footer>`);
if (typeof VERSION !== "undefined") document.querySelectorAll(".version").forEach(e => { e.textContent = VERSION; });
document.querySelectorAll(".discord").forEach(e => { if (!DISCORD) e.remove(); else if (e.tagName === "A") { e.href = DISCORD; e.target = "_blank"; e.rel = "noopener"; } });
if (LOCAL) document.querySelectorAll(".telecharger").forEach(e => e.remove());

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
