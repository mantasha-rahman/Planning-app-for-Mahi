const STORAGE_KEY = "ai-roadmap-state-v1";
const TOTAL_DAYS = 182;

const QUOTES = [
  "She believed she could, so she did.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Be the girl who decided to go for it.",
  "Progress over perfection, always.",
  "Every expert was once a beginner.",
  "Your only limit is your mind.",
  "One day or day one — you decide.",
  "The best investment you can make is in yourself.",
  "Consistency beats talent when talent doesn't show up.",
  "You are building something amazing.",
  "Dream big. Work hard. Stay focused.",
  "The comeback is always stronger than the setback.",
  "You've survived 100% of your hard days so far.",
  "Little by little, a little becomes a lot.",
  "Success is the sum of small efforts repeated daily.",
  "Don't stop until you're proud.",
  "Your future self is cheering you on right now.",
  "Every line of code gets you closer to your dream.",
  "Hard work, hustle, and heart — you have all three.",
  "She is unstoppable. She is you."
];

let state = loadState();
let quoteIndex = Math.floor(Math.random() * QUOTES.length);
let prevSecs = -1;

// ── STATE ──

function defaultState() {
  return { completed: [], hourLog: [], startDate: null };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      hourLog: Array.isArray(parsed.hourLog) ? parsed.hourLog : [],
      startDate: typeof parsed.startDate === "string" ? parsed.startDate : null
    };
  } catch (err) {
    console.warn("Could not read saved progress, starting fresh.", err);
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Could not save progress.", err);
  }
}

// ── UTILS ──

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function roundHours(n) { return Math.round(n * 10) / 10; }

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function totalTopicsCount() {
  return ROADMAP.reduce((sum, p) => sum + p.topics.length, 0);
}

function totalHoursTarget() {
  return ROADMAP.reduce((sum, p) => sum + p.hours, 0);
}

// ── STARS BACKGROUND ──

function createStars() {
  const container = document.getElementById("starsBg");
  if (!container) return;
  for (let i = 0; i < 130; i++) {
    const s = document.createElement("div");
    s.className = "star";
    const size = (Math.random() * 2.2 + 0.4).toFixed(1);
    s.style.cssText = [
      `width:${size}px`, `height:${size}px`,
      `left:${(Math.random()*100).toFixed(2)}%`,
      `top:${(Math.random()*100).toFixed(2)}%`,
      `--dur:${(Math.random()*4+2).toFixed(1)}s`,
      `--del:${(Math.random()*6).toFixed(1)}s`,
      `--lo:${(Math.random()*0.15+0.03).toFixed(2)}`,
      `--hi:${(Math.random()*0.5+0.25).toFixed(2)}`
    ].join(";");
    container.appendChild(s);
  }
}

// ── GREETING ──

function renderGreeting() {
  const el = document.getElementById("greeting");
  if (!el) return;
  const h = new Date().getHours();
  if (h < 6)       el.textContent = "🌙 Burning the midnight oil — respect";
  else if (h < 12) el.textContent = "✨ Good morning! Rise and grind";
  else if (h < 17) el.textContent = "⚡ Keep going — you're crushing it";
  else if (h < 21) el.textContent = "🌆 Evening session — stay focused";
  else             el.textContent = "🌙 Night owl mode — you've got this";
}

// ── LIVE COUNTDOWN ──

function renderLiveCountdown() {
  const startStr = state.startDate || todayStr();
  const target = new Date(`${startStr}T00:00:00`).getTime() + TOTAL_DAYS * 86400000;
  const diff = Math.max(target - Date.now(), 0);

  const totalSecs = Math.floor(diff / 1000);
  const secs  = totalSecs % 60;
  const mins  = Math.floor(totalSecs / 60) % 60;
  const hours = Math.floor(totalSecs / 3600) % 24;
  const days  = Math.floor(totalSecs / 86400);

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val).padStart(2, "0");
  };

  set("cdDays",  days);
  set("cdHours", hours);
  set("cdMins",  mins);

  const secsEl = document.getElementById("cdSecs");
  if (secsEl && secs !== prevSecs) {
    secsEl.textContent = String(secs).padStart(2, "0");
    secsEl.classList.remove("tick");
    void secsEl.offsetWidth;
    secsEl.classList.add("tick");
    prevSecs = secs;
  }
}

function startCountdownTick() {
  renderLiveCountdown();
  setInterval(renderLiveCountdown, 1000);
}

// ── PROGRESS REPORT ──

function renderProgressReport() {
  const completedSet = new Set(state.completed);
  const totalTopics = totalTopicsCount();

  // Current phase
  let currentPhase = null;
  for (const phase of ROADMAP) {
    const done = phase.topics.filter(t => completedSet.has(t.id)).length;
    if (done < phase.topics.length) { currentPhase = phase; break; }
  }
  const phaseEl = document.getElementById("currentPhaseText");
  if (phaseEl) {
    phaseEl.textContent = currentPhase
      ? `P${currentPhase.number} · ${currentPhase.title}`
      : "All done! 🎉";
  }

  // Pace & projected
  const startStr = state.startDate || todayStr();
  const start = new Date(`${startStr}T00:00:00`);
  const now = new Date(); now.setHours(0,0,0,0);
  const daysElapsed = Math.max(Math.round((now - start) / 86400000), 1);

  const completed = completedSet.size;
  const hoursLogged = state.hourLog.reduce((s, e) => s + e.hours, 0);
  const dailyAvgHours = roundHours(hoursLogged / daysElapsed);

  let paceLabel, paceColor;
  if (completed === 0) {
    paceLabel = "Not started";
    paceColor = "var(--ink-faint)";
  } else {
    const ratio = (completed / totalTopics) / (daysElapsed / TOTAL_DAYS);
    if (ratio >= 1.1)      { paceLabel = "🚀 Ahead!";     paceColor = "var(--teal)"; }
    else if (ratio >= 0.85){ paceLabel = "✅ On track";   paceColor = "var(--gold)"; }
    else                   { paceLabel = "⚠️ Behind";     paceColor = "var(--danger)"; }
  }

  const paceEl = document.getElementById("paceStatus");
  if (paceEl) { paceEl.textContent = paceLabel; paceEl.style.color = paceColor; }

  let projectedDate = "—";
  if (completed > 0) {
    const topicsPerDay = completed / daysElapsed;
    const remaining = totalTopics - completed;
    const daysNeeded = Math.ceil(remaining / topicsPerDay);
    const projected = new Date(now.getTime() + daysNeeded * 86400000);
    projectedDate = projected.toLocaleDateString("en-US", { month:"short", day:"numeric", year:"numeric" });
  }
  const projEl = document.getElementById("projectedDate");
  if (projEl) projEl.textContent = projectedDate;

  const dailyEl = document.getElementById("dailyAvg");
  if (dailyEl) dailyEl.textContent = `${dailyAvgHours}h / day`;

  // Phase breakdown bars
  const breakdown = document.getElementById("phaseBreakdown");
  if (breakdown) {
    breakdown.innerHTML = "";
    ROADMAP.forEach(phase => {
      const done  = phase.topics.filter(t => completedSet.has(t.id)).length;
      const total = phase.topics.length;
      const pct   = total ? Math.round((done / total) * 100) : 0;
      const item  = document.createElement("div");
      item.className = "phase-bar-item";
      item.innerHTML = `
        <span class="phase-bar-name">P${phase.number} · ${escapeHtml(phase.title)}</span>
        <div class="phase-bar-track">
          <div class="phase-bar-fill ${done===total?"phase-bar-fill--done":""}" style="width:${pct}%"></div>
        </div>
        <span class="phase-bar-count">${done}/${total}</span>
      `;
      breakdown.appendChild(item);
    });
  }
}

// ── MOTIVATIONAL QUOTE ──

function renderMotivationalQuote() {
  const el = document.getElementById("quoteText");
  if (el) el.textContent = `"${QUOTES[quoteIndex]}"`;
}

function rotateQuote() {
  quoteIndex = (quoteIndex + 1) % QUOTES.length;
  const el = document.getElementById("quoteText");
  if (!el) return;
  el.style.opacity = "0";
  setTimeout(() => {
    el.textContent = `"${QUOTES[quoteIndex]}"`;
    el.style.opacity = "1";
  }, 300);
}

// ── CONFETTI ──

function celebrateCheck(checkboxEl) {
  const layer = document.getElementById("confettiLayer");
  if (!layer) return;
  const rect = checkboxEl.getBoundingClientRect();
  const colors = ["#e879a8","#a855f7","#fbbf24","#34d399","#f0ebff","#67e8f9"];
  for (let i = 0; i < 14; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    const size = (Math.random() * 8 + 4).toFixed(1);
    const dx   = ((Math.random() - 0.5) * 90).toFixed(1);
    const dy   = ((Math.random() - 0.5) * 30).toFixed(1);
    piece.style.cssText = [
      `width:${size}px`, `height:${size}px`,
      `background:${colors[Math.floor(Math.random()*colors.length)]}`,
      `left:${(rect.left + rect.width/2 + parseFloat(dx))}px`,
      `top:${(rect.top + window.scrollY + parseFloat(dy))}px`,
      `animation-delay:${(Math.random()*0.15).toFixed(2)}s`
    ].join(";");
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 1100);
  }
}

// ── BUILD STAGE LIST ──

function buildStageList() {
  const container = document.getElementById("stageList");
  container.innerHTML = "";

  ROADMAP.forEach((phase) => {
    const details = document.createElement("details");
    details.className = "stage";
    details.dataset.phaseId = phase.id;

    const summary = document.createElement("summary");
    summary.innerHTML = `
      <span class="stage-num mono">${String(phase.number).padStart(2,"0")}</span>
      <div class="stage-head">
        <p class="stage-title">${escapeHtml(phase.title)}</p>
        <p class="stage-meta">weeks ${escapeHtml(phase.weeks)} · ${phase.hours}h</p>
      </div>
      <span class="stage-count mono" data-role="count"></span>
      <span class="chevron" aria-hidden="true"></span>
    `;
    details.appendChild(summary);

    const body = document.createElement("div");
    body.className = "stage-body";

    const blurb = document.createElement("p");
    blurb.className = "stage-blurb";
    blurb.textContent = phase.blurb;
    body.appendChild(blurb);

    const list = document.createElement("ul");
    list.className = "topics";
    phase.topics.forEach((topic) => {
      const li    = document.createElement("li");
      const label = document.createElement("label");
      label.className = "topic";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.dataset.topicId = topic.id;
      input.setAttribute("aria-label", topic.label);

      const span = document.createElement("span");
      span.textContent = topic.label;

      label.appendChild(input);
      label.appendChild(span);
      li.appendChild(label);
      list.appendChild(li);
    });
    body.appendChild(list);

    const project = document.createElement("div");
    project.className = "project-card";
    project.innerHTML = `<span class="project-label">Project</span><p>${escapeHtml(phase.project)}</p>`;
    body.appendChild(project);

    details.appendChild(body);
    container.appendChild(details);
  });
}

// ── SYNC ──

function syncCheckboxes() {
  const completedSet = new Set(state.completed);
  document.querySelectorAll("#stageList input[type=checkbox]").forEach((cb) => {
    cb.checked = completedSet.has(cb.dataset.topicId);
  });
}

function updateAllStageStatus() {
  const completedSet = new Set(state.completed);
  let firstActiveFound = false;

  document.querySelectorAll(".stage").forEach((stageEl) => {
    const phase = ROADMAP.find((p) => p.id === stageEl.dataset.phaseId);
    const total = phase.topics.length;
    const done  = phase.topics.filter((t) => completedSet.has(t.id)).length;

    stageEl.querySelector('[data-role="count"]').textContent = `${done}/${total}`;

    let status = "upcoming";
    if (done === total) {
      status = "done";
    } else if (!firstActiveFound) {
      status = "active";
      firstActiveFound = true;
    }
    stageEl.dataset.status = status;
  });
}

function autoOpenActive() {
  let opened = false;
  const stages = document.querySelectorAll(".stage");
  stages.forEach((stageEl) => {
    if (!opened && stageEl.dataset.status === "active") {
      stageEl.open = true;
      opened = true;
    } else {
      stageEl.open = false;
    }
  });
  if (!opened && stages.length) stages[0].open = true;
}

// ── RENDER CLOCK ──

function renderClock() {
  const completedSet = new Set(state.completed);
  const totalTopics  = totalTopicsCount();
  const totalHours   = totalHoursTarget();

  document.getElementById("topicsDone").textContent  = completedSet.size;
  document.getElementById("topicsTarget").textContent = totalTopics;
  document.getElementById("hoursTarget").textContent  = totalHours;

  const hoursLogged = state.hourLog.reduce((s, e) => s + e.hours, 0);
  document.getElementById("hoursLogged").textContent = roundHours(hoursLogged);

  const todayTotal = state.hourLog
    .filter((e) => e.date === todayStr())
    .reduce((s, e) => s + e.hours, 0);
  document.getElementById("todayHours").textContent = roundHours(todayTotal);

  const pct = totalTopics ? Math.round((completedSet.size / totalTopics) * 100) : 0;
  document.getElementById("railFill").style.width = `${pct}%`;
  document.getElementById("railPct").textContent  = `${pct}%`;
  document.getElementById("rail").setAttribute("aria-valuenow", String(pct));

  renderProgressReport();
}

// ── EVENTS ──

function onTopicToggle(checkbox) {
  const id  = checkbox.dataset.topicId;
  const set = new Set(state.completed);
  if (checkbox.checked) { set.add(id); celebrateCheck(checkbox); }
  else                  { set.delete(id); }
  state.completed = Array.from(set);
  saveState();
  updateAllStageStatus();
  renderClock();
}

function addHours(amount) {
  state.hourLog.push({ date: todayStr(), hours: amount });
  saveState();
  renderClock();
}

function undoLastLog() {
  state.hourLog.pop();
  saveState();
  renderClock();
}

function exportProgress() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = "ai-roadmap-progress.json";
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}

function importProgress(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = {
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        hourLog:   Array.isArray(parsed.hourLog)   ? parsed.hourLog   : [],
        startDate: typeof parsed.startDate === "string" ? parsed.startDate : todayStr()
      };
      saveState();
      refreshAfterBulkChange();
    } catch { alert("That file could not be read as a valid progress export."); }
  };
  reader.readAsText(file);
}

function resetProgress() {
  if (!confirm("This clears all checked skills and logged hours. Continue?")) return;
  state = defaultState();
  state.startDate = todayStr();
  saveState();
  refreshAfterBulkChange();
}

function refreshAfterBulkChange() {
  syncCheckboxes();
  updateAllStageStatus();
  autoOpenActive();
  renderClock();
  renderLiveCountdown();
  document.getElementById("startDateInput").value = state.startDate || todayStr();
}

function attachEvents() {
  document.getElementById("stageList").addEventListener("change", (e) => {
    if (e.target.matches('input[type="checkbox"]')) onTopicToggle(e.target);
  });

  document.querySelectorAll(".btn-log").forEach((btn) => {
    btn.addEventListener("click", () => addHours(parseFloat(btn.dataset.hours)));
  });

  document.getElementById("undoLog").addEventListener("click", undoLastLog);

  document.getElementById("startDateInput").addEventListener("change", (e) => {
    state.startDate = e.target.value || todayStr();
    saveState();
    renderClock();
    renderLiveCountdown();
  });

  document.getElementById("exportBtn").addEventListener("click", exportProgress);

  document.getElementById("importInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) importProgress(file);
    e.target.value = "";
  });

  document.getElementById("resetBtn").addEventListener("click", resetProgress);
}

// ── INIT ──

function init() {
  createStars();
  buildStageList();

  if (!state.startDate) {
    state.startDate = todayStr();
    saveState();
  }

  syncCheckboxes();
  updateAllStageStatus();
  autoOpenActive();
  renderClock();
  renderGreeting();
  renderMotivationalQuote();
  startCountdownTick();

  document.getElementById("startDateInput").value = state.startDate;
  attachEvents();

  setInterval(rotateQuote, 30000);
}

init();
