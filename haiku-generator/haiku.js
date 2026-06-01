// ── Syllable data ──────────────────────────────────────────────
// Each theme maps a keyword → { mood, lines5: [...], lines7: [...] }
// lines5 = 5-syllable fragments, lines7 = 7-syllable fragments

const themes = {
  // ── nature ──
  pluie:    { mood: "mélancolie", lines5: ["La pluie sur le toit","Gouttes sur la vitre froide","L'averse murmure","Eau froide du ciel"], lines7: ["Chaque goutte est un adieu","Le sol boit en silence","Les rues brillent sous la nuit"] },
  soleil:   { mood: "joie",       lines5: ["Soleil de midi","Lumière dorée s'étire","Le ciel est en feu"], lines7: ["Les herbes dansent dans le vent","Ombres courtes sur le sol","Le monde respire enfin"] },
  neige:    { mood: "sérénité",   lines5: ["Neige sur les toits","Silence blanc et profond","Le froid effleure tout"], lines7: ["Les pas s'effacent derrière","Un manteau blanc sur le monde","Les branches ploient doucement"] },
  forêt:    { mood: "mystère",    lines5: ["Sous les grands sapins","La forêt retient son souffle","Mousse verte et froide"], lines7: ["Les rayons filtrent entre les troncs","Un cerf traverse le chemin","L'écorce garde ses secrets"] },
  mer:      { mood: "immensité",  lines5: ["La mer sans fin","Vagues qui brisent les rochers","L'horizon lointain"], lines7: ["Le sel colle sur la peau","Les mouettes crient au vent","L'écume efface les traces"] },
  vent:     { mood: "liberté",    lines5: ["Le vent du matin","Feuilles qui tournoient en l'air","Branches qui frémissent"], lines7: ["Le vent emporte les mots","Il passe sans se retourner","Tout tremble sur son passage"] },
  nuit:     { mood: "mystère",    lines5: ["La nuit étend son voile","Étoiles par milliers","Lune sur l'eau calme"], lines7: ["Les chouettes chantent au loin","Le silence a une voix","Les ombres dansent sans bruit"] },

  // ── émotions ──
  amour:    { mood: "tendresse",  lines5: ["Un regard suffit","Tes mains dans les miennes froides","Je suis là pour toi"], lines7: ["L'amour n'a pas de saison","Deux cœurs battent à l'unisson","Rien d'autre n'a d'importance"] },
  tristesse:{ mood: "mélancolie", lines5: ["Les yeux restent secs","Un vide au fond de la nuit","Le cœur ne sait plus"], lines7: ["Les mots restent dans la gorge","On pleure sans faire de bruit","Le temps passe, rien ne guérit"] },
  joie:     { mood: "légèreté",   lines5: ["Un éclat de rire","La vie brille entre mes doigts","Rien ne peut ternir"], lines7: ["Je cours dans l'herbe mouillée","Le soleil chauffe mon visage","Ce moment durera toujours"] },
  colère:   { mood: "intensité",  lines5: ["Le sang monte vite","Les mots brûlent comme des braises","Je serre les poings"], lines7: ["Le tonnerre gronde en moi","Les murs ne tiennent plus debout","Après vient un grand silence"] },
  peur:     { mood: "tension",    lines5: ["Le souffle se coupe","Un bruit dans l'ombre ce soir","Les pieds ne bougent plus"], lines7: ["Le cœur bat trop vite ce soir","Chaque ombre devient un monstre","Le calme tarde à revenir"] },
  espoir:   { mood: "lumière",    lines5: ["Une lueur perce","À l'horizon un reflet","Demain sera là"], lines7: ["Même les nuits ont une fin","Les graines poussent sous la terre","On recommence à respirer"] },
  solitude: { mood: "introspection", lines5: ["Seul dans la cuisine","Le bruit du café qui coule","Personne ne vient"], lines7: ["Les chaises restent vides ce soir","Je parle au chat qui dort","La ville ne m'entend pas"] },

  // ── vie quotidienne ──
  café:     { mood: "douceur",    lines5: ["Le café fume","Mains autour de la tasse","Le matin commence"], lines7: ["L'arôme envahit la pièce","La première gorgée brûle","Le monde peut maintenant commencer"] },
  musique:  { mood: "harmonie",   lines5: ["Une note s'élève","Le silence entre les sons","La mélodie reste"], lines7: ["Les doigts glissent sur les cordes","Chaque accord raconte quelque chose","La musique ne ment jamais"] },
  livre:    { mood: "évasion",    lines5: ["Pages jaunies","Les mots portent d'autres mondes","Je ne suis plus là"], lines7: ["Entre deux chapitres je dors","L'histoire continue sans moi","Demain je saurai la fin"] },
  temps:    { mood: "fugacité",   lines5: ["Les heures s'écoulent","On ne voit pas le temps fuir","Il reste des traces"], lines7: ["Le calendrier se vide","On cherche ce qu'on a vécu","Le présent sera passé"] },
};

// ── Fallback générique ─────────────────────────────────────────
const fallback = {
  mood: "contemplation",
  lines5: ["Un instant suspendu","Le monde tient dans un souffle","Quelque chose passe"],
  lines7: ["On ne sait pas ce que c'est","Mais on le sent tout entier","Puis le moment s'en va"],
};

// ── Helpers ───────────────────────────────────────────────────
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function findTheme(word) {
  const w = word.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  for (const [key, data] of Object.entries(themes)) {
    const k = key.normalize("NFD").replace(/[̀-ͯ]/g, "");
    if (w.includes(k) || k.includes(w)) return data;
  }
  return fallback;
}

function buildHaiku(theme) {
  return [
    pick(theme.lines5),
    pick(theme.lines7),
    pick(theme.lines5),
  ];
}

// ── Render ────────────────────────────────────────────────────
const SYLLABLE_LABELS = ["5 syllabes", "7 syllabes", "5 syllabes"];

function renderHaiku(lines, mood) {
  const card = document.getElementById("card");

  // Clear
  card.innerHTML = `<span class="mood-tag">${mood}</span>`;

  lines.forEach((line, i) => {
    const p = document.createElement("p");
    p.className = "line";
    p.textContent = line;
    card.appendChild(p);

    const syl = document.createElement("p");
    syl.className = "syllables";
    syl.textContent = SYLLABLE_LABELS[i];
    card.appendChild(syl);

    if (i < lines.length - 1) {
      const div = document.createElement("div");
      div.className = "divider";
      const dot = document.createElement("span");
      dot.className = "divider-dot";
      div.appendChild(dot);
      card.appendChild(div);
    }

    // Staggered animation
    setTimeout(() => {
      p.classList.add("visible");
      if (i < lines.length - 1) {
        card.querySelectorAll(".divider")[i]?.classList.add("visible");
      }
    }, i * 300 + 80);
  });

  // Copy button
  const copyBtn = document.createElement("button");
  copyBtn.className = "copy-btn";
  copyBtn.innerHTML = '<span class="copy-icon">⎘</span> Copier le haïku';
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(lines.join("\n")).then(() => {
      copyBtn.innerHTML = '<span class="copy-icon">✓</span> Copié !';
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.innerHTML = '<span class="copy-icon">⎘</span> Copier le haïku';
        copyBtn.classList.remove("copied");
      }, 2000);
    });
  });
  card.appendChild(copyBtn);
}

// ── Events ────────────────────────────────────────────────────
function generate() {
  const word = document.getElementById("wordInput").value.trim();
  if (!word) return;
  const theme = findTheme(word);
  const lines = buildHaiku(theme);
  renderHaiku(lines, theme.mood);
}

document.getElementById("genBtn").addEventListener("click", generate);
document.getElementById("wordInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") generate();
});
