const DEFAULT_WORKER = "https://multim3uimporter.ce-b57.workers.dev";

const I18N = {
  FR: {
    adv: "⚙ Paramètres avancés (optionnel)",
    worker: "Serveur proxy (par défaut configuré)",
    qToken: "Clé personnelle Qobuz (optionnel)", qAppId: "App ID Qobuz",
    spToken: "Clé personnelle Spotify (optionnel)", spUser: "ID utilisateur Spotify (optionnel)",
    ytToken: "Clé personnelle YouTube Music (optionnel)",
    plName: "Nom de la playlist", album: "Mode Album / Œuvre complète (Qobuz)",
    ids_qobuz: "Colle ici tes IDs de pistes Qobuz (séparés par virgule ou retour à la ligne)",
    ids_spotify: "Colle ici tes IDs ou liens Spotify (séparés par virgule ou retour à la ligne)",
    ids_ytmusic: "Colle ici tes IDs de vidéos YouTube Music (séparés par virgule ou retour à la ligne)",
    aiBtn: "✨ AI PROMPT", start: "LANCER L'IMPORTATION", exportBtn: "💾 EXPORTER .M3U", exportEmpty: "⚠ Aucune piste à exporter.", importFileBtn: "📂 IMPORTER .M3U", importFileOk: "✔ Fichier .m3u chargé :", importFileErr: "⚠ Impossible de lire le fichier.", ready: "Prêt.",
    wipe: "EFFACER", wiped: "🧹 Données de session effacées.",
    aiTitle: "✨ GÉNÉRATEUR DE PLAYLIST IA", aiPlName: "Titre de la playlist",
    aiHint: "Décrivez la playlist souhaitée...", aiCount: "Nombre de pistes",
    cancel: "Annuler", close: "Valider", starting: "Démarrage...",
    noTracks: "Aucune piste trouvée : aucune playlist vide créée.",
    accepted: "Total pistes acceptées : ", deleted: "Playlist vide supprimée (ID: ",
    done: "Terminé ! ", ignored: "Ignoré ID=", plCreated: "Playlist ID: "
  },
  EN: {
    adv: "⚙ Advanced settings (optional)",
    worker: "Proxy server (preconfigured)",
    qToken: "Personal Qobuz key (optional)", qAppId: "Qobuz App ID",
    spToken: "Personal Spotify key (optional)", spUser: "Spotify User ID (optional)",
    ytToken: "Personal YouTube Music key (optional)",
    plName: "Playlist name", album: "Album / Full Work Mode (Qobuz)",
    ids_qobuz: "Paste Qobuz track IDs here (comma or newline separated)",
    ids_spotify: "Paste Spotify track IDs or URIs here (comma or newline separated)",
    ids_ytmusic: "Paste YouTube Music video IDs here (comma or newline separated)",
    aiBtn: "✨ AI PROMPT", start: "START IMPORT", exportBtn: "💾 EXPORT .M3U", exportEmpty: "⚠ No tracks to export.", ready: "Ready.",
    wipe: "WIPE", wiped: "🧹 Session data cleared.",
    aiTitle: "✨ AI PLAYLIST GENERATOR", aiPlName: "Playlist title",
    aiHint: "Describe the desired playlist...", aiCount: "Track count",
    cancel: "Cancel", close: "Done", starting: "Starting...",
    noTracks: "No tracks found: no empty playlist created.",
    accepted: "Total tracks accepted: ", deleted: "Empty playlist deleted (ID: ",
    done: "Done! ", ignored: "Skipped ID=", plCreated: "Playlist ID: "
  },
  CA: {
    adv: "⚙ Configuració avançada (opcional)",
    worker: "Servidor proxy (preconfigurat)",
    qToken: "Clau personal Qobuz (opcional)", qAppId: "App ID Qobuz",
    spToken: "Clau personal Spotify (opcional)", spUser: "ID d'usuari Spotify (opcional)",
    ytToken: "Clau personal YouTube Music (opcional)",
    plName: "Nom de la llista", album: "Mode Àlbum / Obra completa (Qobuz)",
    ids_qobuz: "Enganxa aquí els IDs de pistes Qobuz (coma o salt de línia)",
    ids_spotify: "Enganxa aquí els IDs o URIs Spotify (coma o salt de línia)",
    ids_ytmusic: "Enganxa aquí els IDs de vídeos YouTube Music (coma o salt de línia)",
    aiBtn: "✨ AI PROMPT", start: "INICIAR LA IMPORTACIÓ", exportBtn: "💾 EXPORTAR .M3U", exportEmpty: "⚠ No hi ha pistes per exportar.", ready: "Llest.",
    wipe: "ESBORRAR", wiped: "🧹 Dades de sessió esborrades.",
    aiTitle: "✨ GENERADOR DE LLISTES IA", aiPlName: "Títol de la llista",
    aiHint: "Descriu la llista desitjada...", aiCount: "Nombre de pistes",
    cancel: "Cancel·lar", close: "D'acord", starting: "Iniciant...",
    noTracks: "Cap pista trobada: cap llista buida creada.",
    accepted: "Total pistes acceptades: ", deleted: "Llista buida eliminada (ID: ",
    done: "Fet! ", ignored: "Omès ID=", plCreated: "ID de la llista: "
  },
  ES: {
    adv: "⚙ Ajustes avanzados (opcional)",
    worker: "Servidor proxy (preconfigurado)",
    qToken: "Clave personal Qobuz (opcional)", qAppId: "App ID Qobuz",
    spToken: "Clave personal Spotify (opcional)", spUser: "ID de usuario Spotify (opcional)",
    ytToken: "Clave personal YouTube Music (opcional)",
    plName: "Nombre de la lista", album: "Modo Álbum / Obra completa (Qobuz)",
    ids_qobuz: "Pega aquí tus IDs de pistas Qobuz (coma o salto de línea)",
    ids_spotify: "Pega aquí tus IDs o URIs Spotify (coma o salto de línea)",
    ids_ytmusic: "Pega aquí tus IDs de videos YouTube Music (coma o salto de línea)",
    aiBtn: "✨ AI PROMPT", start: "INICIAR IMPORTACIÓN", exportBtn: "💾 EXPORTAR .M3U", exportEmpty: "⚠ No hay pistas para exportar.", ready: "Listo.",
    wipe: "BORRAR", wiped: "🧹 Datos de sesión borrados.",
    aiTitle: "✨ GENERADOR DE LISTAS IA", aiPlName: "Título de la lista",
    aiHint: "Describe la lista deseada...", aiCount: "Número de pistas",
    cancel: "Cancelar", close: "Listo", starting: "Iniciando...",
    noTracks: "No se encontraron pistas: no se creó ninguna lista vacía.",
    accepted: "Total pistas aceptadas: ", deleted: "Lista vacía eliminada (ID: ",
    done: "¡Listo! ", ignored: "Omitido ID=", plCreated: "ID de la lista: "
  },
  DE: {
    adv: "⚙ Erweiterte Einstellungen (optional)",
    worker: "Proxy-Server (vorkonfiguriert)",
    qToken: "Persönlicher Qobuz-Schlüssel (optional)", qAppId: "Qobuz App ID",
    spToken: "Persönlicher Spotify-Schlüssel (optional)", spUser: "Spotify Benutzer-ID (optional)",
    ytToken: "Persönlicher YouTube Music-Schlüssel (optional)",
    plName: "Playlist-Name", album: "Album- / Gesamtwerk-Modus (Qobuz)",
    ids_qobuz: "Qobuz Track-IDs hier einfügen (Komma oder Zeilenumbruch)",
    ids_spotify: "Spotify Track-IDs oder URIs hier einfügen (Komma oder Zeilenumbruch)",
    ids_ytmusic: "YouTube Music Video-IDs hier einfügen (Komma oder Zeilenumbruch)",
    aiBtn: "✨ KI-PROMPT", start: "IMPORT STARTEN", exportBtn: "💾 .M3U EXPORTIEREN", exportEmpty: "⚠ Keine Titel zum Exportieren.", ready: "Bereit.",
    wipe: "LÖSCHEN", wiped: "🧹 Sitzungsdaten gelöscht.",
    aiTitle: "✨ KI-PLAYLIST-GENERATOR", aiPlName: "Playlist-Titel",
    aiHint: "Beschreibe die gewünschte Playlist...", aiCount: "Titelanzahl",
    cancel: "Abbrechen", close: "Fertig", starting: "Startet...",
    noTracks: "Keine Titel gefunden: keine leere Playlist erstellt.",
    accepted: "Akzeptierte Titel gesamt: ", deleted: "Leere Playlist gelöscht (ID: ",
    done: "Fertig! ", ignored: "Übersprungen ID=", plCreated: "Playlist-ID: "
  }
};

const $ = id => document.getElementById(id);
const log = m => { const el = $("log"); el.textContent += "\n" + m; el.scrollTop = el.scrollHeight; };
let platform = "qobuz";

function applyTexts() {
  const t = I18N[$("lang").value] || I18N.FR;
  $("lblAdv").textContent = t.adv;
  $("workerUrl").placeholder = t.worker;
  $("qToken").placeholder = t.qToken;
  $("qAppId").placeholder = t.qAppId;
  $("spToken").placeholder = t.spToken;
  $("spUser").placeholder = t.spUser;
  $("ytToken").placeholder = t.ytToken;
  $("plName").placeholder = t.plName;
  $("lblAlbum").textContent = t.album;
  $("trackIds").placeholder = t["ids_" + platform];
  $("btnAiOpen").textContent = t.aiBtn;
  $("btnStart").textContent = t.start;
  if ($("btnExport")) $("btnExport").textContent = t.exportBtn;
  if ($("btnImportFile")) $("btnImportFile").textContent = t.importFileBtn;
  $("btnWipe").textContent = t.wipe;
  $("aiTitle").textContent = t.aiTitle;
  $("aiPlName").placeholder = t.aiPlName;
  $("aiPrompt").placeholder = t.aiHint;
  $("aiCount").placeholder = t.aiCount;
  $("btnCancel").textContent = t.cancel;
  $("btnClose").textContent = t.close;
  if (!$("log").dataset.dirty) $("log").textContent = t.ready;
}

function setLang(l) { sessionStorage.setItem("m3u_lang", l); applyTexts(); }
function setPlatform(p) {
  platform = p;
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.p === p));
  ["qobuz", "spotify", "ytmusic"].forEach(k => $("cfg-" + k).classList.toggle("hidden", k !== p));
  $("albumWrap").classList.toggle("hidden", p !== "qobuz");
  sessionStorage.setItem("m3u_platform", p);
  applyTexts();
}

function saveCfg() {
  sessionStorage.setItem("m3u_cfg", JSON.stringify({
    workerUrl: $("workerUrl").value.trim() || DEFAULT_WORKER,
    qAppId: $("qAppId").value, spUser: $("spUser").value,
    plName: $("plName").value, albumMode: $("albumMode").checked
  }));
}

function wipeSession() {
  sessionStorage.clear();
  localStorage.clear();
  ["qToken","spToken","ytToken","plName","trackIds"].forEach(k => $(k).value = "");
  $("workerUrl").value = DEFAULT_WORKER;
  const t = I18N[$("lang").value] || I18N.FR;
  $("log").dataset.dirty = "1";
  $("log").textContent = t.wiped;
}

function loadCfg() {
  localStorage.removeItem("m3u_cfg");
  $("lang").value = sessionStorage.getItem("m3u_lang") || "FR";
  const c = JSON.parse(sessionStorage.getItem("m3u_cfg") || "{}");
  $("workerUrl").value = c.workerUrl || DEFAULT_WORKER;
  ["qAppId","spUser","plName"].forEach(k => { if (c[k]) $(k).value = c[k]; });
  if (c.albumMode) $("albumMode").checked = true;
  setPlatform(sessionStorage.getItem("m3u_platform") || "qobuz");
}

// Persistance locale (localStorage) de la clé Qobuz, du nom de playlist et du dernier prompt IA
const PERSIST_IDS = ["qToken", "qAppId", "plName", "aiPrompt", "aiPlName", "aiCount", "workerUrl"];

function saveUserData() {
  PERSIST_IDS.forEach(id => {
    const el = $(id);
    if (el) localStorage.setItem("m3u_" + id, el.value);
  });
}

function loadUserData() {
  PERSIST_IDS.forEach(id => {
    const el = $(id);
    const val = localStorage.getItem("m3u_" + id);
    if (el && val !== null) el.value = val;
  });
}

window.addEventListener("DOMContentLoaded", () => {
  loadUserData();
  PERSIST_IDS.forEach(id => {
    const el = $(id);
    if (el) {
      el.addEventListener("input", saveUserData);
      el.addEventListener("change", saveUserData);
    }
  });
});

function openAI() { $("aiPlName").value = $("plName").value; $("aiModal").classList.add("open"); }
function closeAI() { if ($("aiPlName").value) { $("plName").value = $("aiPlName").value; saveCfg(); } $("aiModal").classList.remove("open"); }

async function runAI() {
  const promptText = $("aiPrompt").value.trim();
  const count = $("aiCount").value || 50;
  if (!promptText) { closeAI(); return; }
  const btn = $("btnClose");
  const prev = btn.textContent;
  btn.disabled = true;
  btn.textContent = "⏳...";
  try {
    const res = await fetch("https://multim3uimporter.ce-b57.workers.dev", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content: "Réponds uniquement par une liste de " + count + " morceaux correspondant à la demande (format Artiste - Titre, un par ligne), sans introduction ni commentaire."
          },
          { role: "user", content: promptText }
        ]
      })
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const msg = data.choices && data.choices[0] && data.choices[0].message;
    const out = (msg && (msg.content || "").trim()) || "";
    if (!out) {
      const reason = (data.choices && data.choices[0] && data.choices[0].finish_reason) || "inconnue";
      throw new Error("Réponse vide de l'IA (finish_reason: " + reason + "). Essaie avec moins de pistes (ex: 30-50).");
    }
    $("trackIds").value = out;
    if ($("aiPlName").value) { $("plName").value = $("aiPlName").value; saveCfg(); }
    saveUserData();
    $("log").dataset.dirty = "1";
    const n = out.split(/\r?\n/).filter(Boolean).length;
    $("log").textContent = "✅ Playlist générée par Groq (" + n + " / " + count + " pistes).";
    $("aiModal").classList.remove("open");
  } catch (e) {
    $("log").dataset.dirty = "1";
    $("log").textContent = "❌ Erreur IA : " + e.message;
  } finally {
    btn.disabled = false;
    btn.textContent = prev;
  }
}

function apiUrl(base) {
  const w = ($("workerUrl").value.trim() || DEFAULT_WORKER).replace(/\/+$/, "");
  return w ? (w + "/?url=" + encodeURIComponent(base)) : base;
}

async function qReq(endpoint, body) {
  const headers = { "Content-Type": "application/x-www-form-urlencoded" };
  if ($("qAppId").value.trim()) headers["X-App-Id"] = $("qAppId").value.trim();
  if ($("qToken").value.trim()) headers["X-User-Auth-Token"] = $("qToken").value.trim();
  const res = await fetch(apiUrl("https://www.qobuz.com/api.json/0.2" + endpoint), { method: "POST", headers, body });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

async function qSearchTrackId(query) {
  const headers = {};
  if ($("qAppId").value.trim()) headers["X-App-Id"] = $("qAppId").value.trim();
  if ($("qToken").value.trim()) headers["X-User-Auth-Token"] = $("qToken").value.trim();
  const url = "https://www.qobuz.com/api.json/0.2/track/search?query=" + encodeURIComponent(query) + "&limit=1";
  const res = await fetch(apiUrl(url), { method: "GET", headers });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  return data?.tracks?.items?.[0]?.id ? String(data.tracks.items[0].id) : null;
}

async function importQobuz(unique, t) {
  const resolved = [];
  for (const item of unique) {
    if (/^\d+$/.test(item)) {
      resolved.push(item);
    } else {
      try {
        const tid = await qSearchTrackId(item);
        if (tid) { resolved.push(tid); log("🔎 " + item + " → " + tid); }
        else log("⚠ Introuvable : " + item);
      } catch (e) {
        log("⚠ Recherche échouée (" + item + ") : " + e.message);
      }
    }
  }
  unique = [...new Set(resolved)];
  if (!unique.length) { log("⚠ " + t.noTracks); return; }
  const name = encodeURIComponent($("plName").value.trim() || "M3U Playlist");
  const pl = await qReq("/playlist/create", `name=${name}&description=PWA&is_public=false&is_collaborative=false`);
  const pid = pl.id;
  log("✔ " + t.plCreated + pid);
  let added = 0;
  for (let i = 0; i < unique.length; i += 10) {
    const chunk = unique.slice(i, i + 10);
    try {
      await qReq("/playlist/addTracks", `playlist_id=${pid}&track_ids=${chunk.join(",")}&no_duplicate=true`);
      added += chunk.length;
    } catch {
      for (const tid of chunk) {
        try { await qReq("/playlist/addTracks", `playlist_id=${pid}&track_ids=${tid}&no_duplicate=true`); added++; }
        catch { log("⚠ " + t.ignored + tid); }
      }
    }
  }
  log("ℹ " + t.accepted + added + "/" + unique.length);
  if (added === 0) {
    await qReq("/playlist/delete", `playlist_id=${pid}`);
    log("🗑 " + t.deleted + pid + ")");
  } else {
    log("🎉 " + t.done + added + "/" + unique.length);
    const rawLines = $("trackIds").value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    if (rawLines.length) downloadM3U($("plName").value.trim(), rawLines);
  }
}

async function importSpotify(unique, t) {
  const h = { "Content-Type": "application/json" };
  if ($("spToken").value.trim()) h.Authorization = "Bearer " + $("spToken").value.trim();
  let uid = $("spUser").value.trim();
  if (!uid) {
    const me = await fetch("https://api.spotify.com/v1/me", { headers: h }).then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
    uid = me.id;
  }
  const pl = await fetch(`https://api.spotify.com/v1/users/${encodeURIComponent(uid)}/playlists`, {
    method: "POST", headers: h, body: JSON.stringify({ name: $("plName").value.trim() || "M3U Playlist", public: false })
  }).then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  log("✔ " + t.plCreated + pl.id);
  const uris = unique.map(x => x.startsWith("spotify:track:") ? x : "spotify:track:" + x);
  let added = 0;
  for (let i = 0; i < uris.length; i += 50) {
    const chunk = uris.slice(i, i + 50);
    const r = await fetch(`https://api.spotify.com/v1/playlists/${pl.id}/tracks`, { method: "POST", headers: h, body: JSON.stringify({ uris: chunk }) });
    if (r.ok) added += chunk.length; else log("⚠ HTTP " + r.status);
  }
  log("🎉 " + t.done + added + "/" + uris.length);
}

async function importYTMusic(unique, t) {
  const h = { "Content-Type": "application/json" };
  if ($("ytToken").value.trim()) h.Authorization = "Bearer " + $("ytToken").value.trim();
  const pl = await fetch(apiUrl("https://www.googleapis.com/youtube/v3/playlists?part=snippet,status"), {
    method: "POST", headers: h,
    body: JSON.stringify({ snippet: { title: $("plName").value.trim() || "M3U Playlist" }, status: { privacyStatus: "private" } })
  }).then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  log("✔ " + t.plCreated + pl.id);
  let added = 0;
  for (const vid of unique) {
    const r = await fetch(apiUrl("https://www.googleapis.com/youtube/v3/playlistItems?part=snippet"), {
      method: "POST", headers: h,
      body: JSON.stringify({ snippet: { playlistId: pl.id, resourceId: { kind: "youtube#video", videoId: vid } } })
    });
    if (r.ok) added++; else log("⚠ " + t.ignored + vid);
  }
  log("🎉 " + t.done + added + "/" + unique.length);
}

function downloadM3U(name, lines) {
  const safeName = (name || "M3U Playlist").replace(/[^a-zA-Z0-9\-_\sÀ-ÿ]/g, "").trim().replace(/\s+/g, "_") || "playlist";
  const content = "#EXTM3U\n" + lines.join("\n") + "\n";
  const blob = new Blob([content], { type: "audio/x-mpegurl;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = safeName + ".m3u";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  log("💾 Fichier téléchargé : " + a.download);
}

async function startImport() {
  const t = I18N[$("lang").value] || I18N.FR;
  const raw = $("trackIds").value;
  const parts = platform === "qobuz"
    ? raw.split(/\r?\n/).map(x => x.trim()).filter(Boolean)
    : raw.split(/[\s,;]+/).map(x => x.trim()).filter(Boolean);
  const unique = [...new Set(parts)];
  $("log").dataset.dirty = "1";
  $("log").textContent = t.starting;
  if (!unique.length) { log("⚠ " + t.noTracks); return; }
  try {
    if (platform === "qobuz") await importQobuz(unique, t);
    else if (platform === "spotify") await importSpotify(unique, t);
    else await importYTMusic(unique, t);
  } catch (e) { log("✘ " + e.message); }
}

loadCfg();

// Gestionnaires extraits des attributs onclick (compatibilité CSP sans 'unsafe-inline')
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('[data-action="0"]').forEach(el => el.addEventListener("click", () => { wipeSession() }));
  document.querySelectorAll('[data-action="1"]').forEach(el => el.addEventListener("click", () => { setPlatform('qobuz') }));
  document.querySelectorAll('[data-action="2"]').forEach(el => el.addEventListener("click", () => { setPlatform('spotify') }));
  document.querySelectorAll('[data-action="3"]').forEach(el => el.addEventListener("click", () => { setPlatform('ytmusic') }));
  document.querySelectorAll('[data-action="4"]').forEach(el => el.addEventListener("click", () => { openAI() }));
  document.querySelectorAll('[data-action="5"]').forEach(el => el.addEventListener("click", () => { startImport() }));
  document.querySelectorAll('[data-action="6"]').forEach(el => el.addEventListener("click", () => { closeAI() }));
  document.querySelectorAll('[data-action="7"]').forEach(el => el.addEventListener("click", () => { runAI() }));
});


// Export manuel .M3U avant envoi vers la plateforme
function exportM3U() {
  const rawLines = $("trackIds").value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  if (!rawLines.length) {
    log("⚠ Aucune piste à exporter.");
    return;
  }
  downloadM3U($("plName").value.trim() || "M3U Playlist", rawLines);
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = $("btnExport");
  if (btn) btn.addEventListener("click", exportM3U);
  const langSel = $("lang");
  if (langSel) langSel.addEventListener("change", (e) => setLang(e.target.value));
});

// Importation d'un fichier .m3u / .m3u8 compatible Qobuz, Spotify et YouTube Music
function parseM3UContent(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const out = [];
  let pendingTitle = null;

  const isPlatformLinkOrId = (s) =>
    /^(https?:\/\/)?(open\.spotify\.com|spotify:track:|play\.qobuz\.com|www\.qobuz\.com|(www\.|music\.)?youtube\.com|youtu\.be)/i.test(s) ||
    /^\d{6,12}$/.test(s);

  for (const line of lines) {
    if (line.startsWith("#EXTINF:")) {
      const idx = line.indexOf(",");
      pendingTitle = idx !== -1 ? line.slice(idx + 1).trim() : null;
      continue;
    }
    if (line.startsWith("#")) continue;

    if (isPlatformLinkOrId(line)) {
      out.push(line);
    } else if (pendingTitle) {
      out.push(pendingTitle);
    } else {
      // Fallback : nom du fichier sans chemin ni extension
      const clean = line.split(/[\\/]/).pop().replace(/\.(mp3|flac|m4a|wav|ogg|opus|aac)$/i, "").trim();
      if (clean) out.push(clean);
    }
    pendingTitle = null;
  }

  // Si le fichier ne contenait qu'un #EXTINF sans ligne de chemin derrière
  if (pendingTitle) out.push(pendingTitle);
  return out;
}

document.addEventListener("DOMContentLoaded", () => {
  const btnImp = $("btnImportFile");
  const fileInp = $("m3uFileInput");
  if (btnImp && fileInp && !btnImp.dataset.m3uBound) {
    btnImp.dataset.m3uBound = "1";
    btnImp.addEventListener("click", () => fileInp.click());
    fileInp.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const t = I18N[($("lang") && $("lang").value) || "FR"] || I18N.FR;
      const reader = new FileReader();
      reader.onload = () => {
        const tracks = parseM3UContent(String(reader.result || ""));
        $("trackIds").value = tracks.join("\n");
        if (!$("plName").value.trim()) {
          $("plName").value = file.name.replace(/\.(m3u8?|txt)$/i, "");
        }
        log(`${t.importFileOk} ${file.name} (${tracks.length})`);
        fileInp.value = "";
      };
      reader.onerror = () => log(t.importFileErr);
      reader.readAsText(file, "UTF-8");
    });
  }
});


async function qLogin() {
  const email = ($("qEmail")?.value || "").trim();
  const password = $("qPass")?.value || "";
  const appId = ($("qAppId")?.value || "798273057").trim();
  if (!email || !password) {
    alert("Saisis ton email et ton mot de passe Qobuz.");
    return;
  }
  const btn = $("qLoginBtn");
  if (btn) btn.disabled = true;
  try {
    const body = new URLSearchParams({ email, password, app_id: appId });
    const res = await fetch(apiUrl("https://www.qobuz.com/api.json/0.2/user/login"), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "X-App-Id": appId },
      body
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const token = data?.user_auth_token;
    if (!token) throw new Error("Token absent dans la réponse Qobuz");
    $("qToken").value = token;
    if (typeof saveCfg === "function") saveCfg();
    if ($("qPass")) $("qPass").value = "";
    alert("Connexion Qobuz réussie : token mis à jour !");
  } catch (err) {
    alert("Échec connexion Qobuz : " + err.message);
  } finally {
    if (btn) btn.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = $("qLoginBtn");
  if (btn) btn.addEventListener("click", qLogin);
});
