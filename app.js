(() => {
  "use strict";

  const sections = window.PILOT_FORM_SECTIONS || [];
  const config = Object.assign({
    APP_NAME: "Evaluación Piloto LMS",
    ORGANIZATION: "",
    DATA_ENDPOINT: "",
    ADMIN_PIN: "1234",
    REQUIRE_ALL_VISIBLE_FIELDS: true,
    AUTO_DOWNLOAD_AFTER_SUBMIT: false
  }, window.PILOT_FORM_CONFIG || {});

  const KEYS = {
    draft: "pilotLmsDraftV1",
    timer: "pilotLmsTimerV1",
    responses: "pilotLmsResponsesV1",
    draftBackup: "pilotLmsDraftBackupV1",
    timerBackup: "pilotLmsTimerBackupV1",
    responsesBackup: "pilotLmsResponsesBackupV1"
  };

  const DURABLE_DB = {
    name: "PilotLmsDurableStoreV1",
    store: "records",
    version: 1
  };

  const app = document.getElementById("app");
  const modalRoot = document.getElementById("modalRoot");
  const toastRegion = document.getElementById("toastRegion");
  const saveStatus = document.getElementById("saveStatus");

  const state = {
    view: "home",
    currentSection: 0,
    answers: {},
    submittedResponse: null,
    timerTick: null,
    formTimerTick: null,
    timerSyncCounter: 0,
    saveTick: null
  };

  const iconPaths = {
    check: '<path d="m5 12 4 4L19 6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
    play: '<path d="m8 5 11 7-11 7z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    form: '<path d="M7 3h10a2 2 0 0 1 2 2v16H5V5a2 2 0 0 1 2-2Z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    save: '<path d="M5 4h12l2 2v14H5z"/><path d="M8 4v6h8V4M8 20v-6h8v6"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.01"/>',
    alert: '<path d="M12 3 2.8 20h18.4z"/><path d="M12 9v4M12 17h.01"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6.2 8.6 4.7 4.7 0 0 0 7 18Z"/>',
    devices: '<rect x="3" y="4" width="14" height="10" rx="2"/><path d="M8 19h4M10 14v5"/><rect x="17" y="9" width="4" height="9" rx="1"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    navigation: '<path d="m4 4 16 6-7 3-3 7z"/>',
    presentation: '<path d="M4 4h16v12H4zM8 20l4-4 4 4"/>',
    video: '<rect x="3" y="5" width="14" height="14" rx="2"/><path d="m17 10 4-2v8l-4-2z"/>',
    content: '<path d="M6 3h9l3 3v15H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    interactive: '<path d="M7 4h10v5H7zM4 15h6v5H4zM14 15h6v5h-6zM12 9v3M7 12h10"/>',
    technical: '<path d="m14.7 6.3 3-3 3 3-3 3M9.3 17.7l-3 3-3-3 3-3M15 9l-6 6"/>',
    device: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/>',
    compare: '<path d="M7 7h13M16 3l4 4-4 4M17 17H4M8 13l-4 4 4 4"/>',
    home: '<path d="m3 11 9-8 9 8v10H3z"/><path d="M9 21v-7h6v7"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    edit: '<path d="m4 16-1 5 5-1L19 9l-4-4zM13 7l4 4"/>',
    file: '<path d="M6 2h9l4 4v16H6zM14 2v5h5"/>',
    pdf: '<path d="M6 2h9l4 4v16H6zM14 2v5h5"/><path d="M8 12h2a2 2 0 0 1 0 4H8v-4Zm6 0v4h1.5a2 2 0 0 0 0-4H14Zm5 0h-2v4"/>',
    refresh: '<path d="M20 7h-6V1M4 17h6v6"/><path d="M18.5 12a7 7 0 0 0-12-4.5L4 10M5.5 12a7 7 0 0 0 12 4.5L20 14"/>'
  };

  function icon(name, className = "") {
    return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.info}</svg>`;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function uid() {
    return `PILOT-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  }

  function safeParse(value, fallback) {
    if (value === null || value === undefined || value === "") return fallback;
    try { return JSON.parse(value); } catch { return fallback; }
  }

  const memoryStorage = new Map();

  function storageGetItem(key) {
    try { return window.localStorage.getItem(key); }
    catch { return memoryStorage.has(key) ? memoryStorage.get(key) : null; }
  }

  function storageSetItem(key, value) {
    try { window.localStorage.setItem(key, value); }
    catch { memoryStorage.set(key, String(value)); }
  }

  function storageRemoveItem(key) {
    try { window.localStorage.removeItem(key); }
    catch { memoryStorage.delete(key); }
  }

  function openDurableDb() {
    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = value => { if (!settled) { settled = true; clearTimeout(timeout); resolve(value); } };
      const fail = error => { if (!settled) { settled = true; clearTimeout(timeout); reject(error); } };
      const timeout = setTimeout(() => finish(null), 1200);
      try {
        if (!window.indexedDB || typeof window.indexedDB.open !== "function") return finish(null);
        const request = window.indexedDB.open(DURABLE_DB.name, DURABLE_DB.version);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(DURABLE_DB.store)) db.createObjectStore(DURABLE_DB.store);
        };
        request.onsuccess = () => finish(request.result);
        request.onerror = () => fail(request.error);
        request.onblocked = () => finish(null);
      } catch (error) {
        fail(error);
      }
    });
  }

  async function durablePut(key, value) {
    try {
      const db = await openDurableDb();
      if (!db) return;
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DURABLE_DB.store, "readwrite");
        tx.objectStore(DURABLE_DB.store).put(value, key);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch (error) {
      console.warn("No se pudo crear el respaldo IndexedDB", error);
    }
  }

  async function durableGet(key) {
    try {
      const db = await openDurableDb();
      if (!db) return null;
      const value = await new Promise((resolve, reject) => {
        const tx = db.transaction(DURABLE_DB.store, "readonly");
        const request = tx.objectStore(DURABLE_DB.store).get(key);
        request.onsuccess = () => resolve(request.result ?? null);
        request.onerror = () => reject(request.error);
      });
      db.close();
      return value;
    } catch (error) {
      console.warn("No se pudo leer el respaldo IndexedDB", error);
      return null;
    }
  }

  async function durableDelete(key) {
    try {
      const db = await openDurableDb();
      if (!db) return;
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DURABLE_DB.store, "readwrite");
        tx.objectStore(DURABLE_DB.store).delete(key);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch (error) {
      console.warn("No se pudo eliminar el respaldo IndexedDB", error);
    }
  }

  function clearStored(primaryKey, backupKey) {
    try {
      storageRemoveItem(primaryKey);
      if (backupKey) storageRemoveItem(backupKey);
    } catch (error) {
      console.warn("No se pudo limpiar el almacenamiento local", error);
    }
    durablePut(primaryKey, { __deleted: true, deletedAt: new Date().toISOString() });
  }

  function localWrite(primaryKey, backupKey, value) {
    const serialized = JSON.stringify(value);
    try {
      storageSetItem(primaryKey, serialized);
      if (backupKey) storageSetItem(backupKey, serialized);
    } catch (error) {
      console.error("No se pudo guardar localmente", error);
      toast("El navegador no pudo actualizar el almacenamiento local. Descarga un respaldo antes de cerrar.", "error");
    }
    durablePut(primaryKey, value);
  }

  function localRead(primaryKey, backupKey, fallback) {
    const primary = safeParse(storageGetItem(primaryKey), null);
    if (primary !== null) return primary;
    const backup = backupKey ? safeParse(storageGetItem(backupKey), null) : null;
    return backup !== null ? backup : fallback;
  }

  function mergeResponses(...groups) {
    const map = new Map();
    groups.flat().filter(Boolean).forEach(response => {
      if (!response?.id) return;
      const existing = map.get(response.id);
      if (!existing || String(response.submittedAt || "") >= String(existing.submittedAt || "")) map.set(response.id, response);
    });
    return [...map.values()].sort((a, b) => String(a.submittedAt || "").localeCompare(String(b.submittedAt || "")));
  }

  async function requestPersistentStorage() {
    try {
      if (navigator.storage?.persist) await navigator.storage.persist();
    } catch (error) {
      console.warn("No se pudo solicitar almacenamiento persistente", error);
    }
  }

  async function restoreDurableData() {
    const storedResponses = localRead(KEYS.responses, KEYS.responsesBackup, []);
    const dbResponses = await durableGet(KEYS.responses);
    const merged = mergeResponses(storedResponses, Array.isArray(dbResponses) ? dbResponses : []);
    if (merged.length) localWrite(KEYS.responses, KEYS.responsesBackup, merged);

    if (!getDraft()) {
      const dbDraft = await durableGet(KEYS.draft);
      if (dbDraft?.answers) localWrite(KEYS.draft, KEYS.draftBackup, dbDraft);
    }
    const timer = localRead(KEYS.timer, KEYS.timerBackup, null);
    if (!timer) {
      const dbTimer = await durableGet(KEYS.timer);
      if (dbTimer?.status) localWrite(KEYS.timer, KEYS.timerBackup, dbTimer);
    }
  }

  function getDraft() {
    return localRead(KEYS.draft, KEYS.draftBackup, null);
  }

  function saveDraft(immediate = false) {
    clearTimeout(state.saveTick);
    const doSave = () => {
      const draft = {
        answers: state.answers,
        currentSection: state.currentSection,
        updatedAt: new Date().toISOString()
      };
      localWrite(KEYS.draft, KEYS.draftBackup, draft);
      saveStatus.textContent = "Guardado y respaldado";
      setTimeout(() => { if (saveStatus.textContent === "Guardado y respaldado") saveStatus.textContent = ""; }, 1600);
    };
    if (immediate) doSave();
    else {
      saveStatus.textContent = "Guardando…";
      state.saveTick = setTimeout(doSave, 240);
    }
  }

  function getTimer() {
    return localRead(KEYS.timer, KEYS.timerBackup, {
      status: "idle",
      startedAt: null,
      segmentStartedAt: null,
      pauseStartedAt: null,
      endedAt: null,
      activeMs: 0,
      pausedMs: 0,
      pauses: 0,
      pauseEvents: [],
      linkedResponseId: null,
      completedEvaluationAt: null,
      updatedAt: null
    });
  }

  function saveTimer(timer) {
    timer.updatedAt = new Date().toISOString();
    localWrite(KEYS.timer, KEYS.timerBackup, timer);
  }

  function timerActiveMs(timer = getTimer()) {
    return timer.activeMs + (timer.status === "running" && timer.segmentStartedAt ? Date.now() - timer.segmentStartedAt : 0);
  }

  function timerPausedMs(timer = getTimer()) {
    return timer.pausedMs + (timer.status === "paused" && timer.pauseStartedAt ? Date.now() - timer.pauseStartedAt : 0);
  }

  function formatClock(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return [h, m, s].map(n => String(n).padStart(2, "0")).join(":");
  }

  function formatTimeOfDay(iso) {
    if (!iso) return "—";
    return new Date(iso).toLocaleTimeString("es-PR", { hour: "2-digit", minute: "2-digit" });
  }

  function isoToInputTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function msToDuration(ms) {
    const mins = Math.max(0, Math.round(ms / 60000));
    return { hours: Math.floor(mins / 60), minutes: mins % 60 };
  }

  function durationToMinutes(value) {
    if (!value) return 0;
    if (typeof value === "string") {
      const match = value.match(/(\d+):?(\d+)?/);
      return match ? Number(match[1] || 0) * 60 + Number(match[2] || 0) : 0;
    }
    return Number(value.hours || 0) * 60 + Number(value.minutes || 0);
  }

  function formatDurationValue(value) {
    if (!value) return "";
    const h = Number(value.hours || 0);
    const m = Number(value.minutes || 0);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function responseActiveMinutes(response) {
    if (Number.isFinite(Number(response?.timer?.activeMs))) return Number(response.timer.activeMs) / 60000;
    return durationToMinutes(response?.answers?.[18]);
  }

  function responsePausedMinutes(response) {
    if (Number.isFinite(Number(response?.timer?.pausedMs))) return Number(response.timer.pausedMs) / 60000;
    return durationToMinutes(response?.answers?.[19]);
  }

  function toast(message, type = "") {
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = `${icon(type === "error" ? "alert" : type === "success" ? "check" : "info")}<div>${escapeHtml(message)}</div>`;
    toastRegion.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }

  function openModal({ title, subtitle = "", body = "", compact = false, footer = "" }) {
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="closeModalBackdrop">
        <section class="modal ${compact ? "compact" : ""}" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
          <header class="modal-head">
            <div><h2 id="modalTitle">${escapeHtml(title)}</h2>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}</div>
            <button class="modal-close" type="button" data-action="closeModal" aria-label="Cerrar">${icon("close")}</button>
          </header>
          <div class="modal-body">${body}</div>
          ${footer ? `<footer class="modal-footer">${footer}</footer>` : ""}
        </section>
      </div>`;
    setTimeout(() => modalRoot.querySelector("button, input, textarea, select")?.focus(), 30);
  }

  function closeModal() { modalRoot.innerHTML = ""; }

  function renderHome() {
    stopTimerTicker();
    stopFormTimerTicker();
    state.view = "home";
    const draft = getDraft();
    const timer = getTimer();
    const hasTimer = timer.status !== "idle";
    const evaluationReady = timer.status === "finished" && !timer.linkedResponseId;
    const timerLabel = timer.linkedResponseId
      ? "Ver registro completado"
      : timer.status === "finished"
        ? "Ver tiempo registrado"
        : timer.status === "paused"
          ? "Continuar cronómetro del curso"
          : timer.status === "running"
            ? "Abrir cronómetro del curso"
            : "Iniciar cronómetro del curso";
    const evaluationAction = draft ? "continueDraft" : evaluationReady ? "beginFormFromTimer" : "timerPage";
    const evaluationLabel = draft ? "Continuar evaluación" : evaluationReady ? "Comenzar evaluación" : "Primero registra el curso";
    app.innerHTML = `
      <div class="view hero">
        <section class="hero-copy">
          <span class="eyebrow">${icon("check")} Prueba piloto del curso</span>
          <h1>Primero registra el curso. <span>Luego evalúa la experiencia.</span></h1>
          <p>Utiliza el cronómetro mientras completas el curso en TalentLMS. Cuando selecciones <strong>Curso finalizado</strong>, el tiempo activo, las pausas y las interrupciones quedarán cerrados y pasarán automáticamente a la evaluación.</p>
          <div class="hero-actions">
            <button class="button primary" type="button" data-action="timerPage">${icon("timer")} ${timerLabel}</button>
            <button class="button secondary" type="button" data-action="${evaluationAction}">${icon("form")} ${evaluationLabel}</button>
          </div>
          <div class="feature-list">
            <div class="feature-pill">${icon("save")} Guardado y respaldo automático</div>
            <div class="feature-pill">${icon("devices")} Diseño responsivo</div>
            <div class="feature-pill">${icon("download")} Reportes individuales y generales</div>
          </div>
          ${hasTimer ? `<p class="notice">${icon("info")} ${timer.linkedResponseId ? "Esta prueba ya fue enviada." : timer.status === "finished" ? "El curso ya fue finalizado y la evaluación está disponible." : "El cronómetro del curso está en progreso."} Tiempo activo registrado: <strong>${formatClock(timerActiveMs(timer))}</strong>.</p>` : ""}
        </section>
        <section class="hero-visual" aria-hidden="true">
          <div class="visual-card">
            <div class="visual-window">
              <div class="window-dots"><i></i><i></i><i></i></div>
              <div class="mock-label"></div><div class="mock-title"></div>
              <div class="mock-line"></div><div class="mock-line short"></div>
              <div class="mock-options">
                <div class="mock-option"><i></i><span></span></div>
                <div class="mock-option active"><i></i><span></span></div>
                <div class="mock-option"><i></i><span></span></div>
              </div>
            </div>
          </div>
          <div class="floating-stat one"><span class="stat-icon">${icon("timer")}</span><div><strong>Tiempo del curso</strong><small>No de la evaluación</small></div></div>
          <div class="floating-stat two"><span class="stat-icon">${icon("chart")}</span><div><strong>Reportes</strong><small>Promedios e individuales</small></div></div>
        </section>
      </div>`;
    app.focus();
  }

  function renderTimerPage() {
    stopFormTimerTicker();
    state.view = "timer";
    app.innerHTML = `
      <div class="view">
        <div class="page-heading">
          <span class="eyebrow">${icon("timer")} Cronómetro del curso</span>
          <h1>Registra el tiempo dedicado a completar el curso</h1>
          <p>Inicia el cronómetro justo antes de entrar al curso en TalentLMS. Páusalo solamente durante descansos o interrupciones personales. Al finalizar el curso, detén el cronómetro antes de comenzar esta evaluación.</p>
        </div>
        <div class="timer-layout">
          <section class="timer-card" id="timerCard"></section>
          <aside class="info-card">
            <h2>Cómo utilizarlo</h2>
            <ol>
              <li>Inicia el cronómetro justo antes de entrar al curso.</li>
              <li>Páusalo para ir al baño, merendar, atender una llamada o realizar otra tarea.</li>
              <li>No lo pauses si un video tarda, debes repetir una explicación o tienes dificultad para continuar.</li>
              <li>Al finalizar el curso, selecciona <strong>Curso finalizado</strong>. Los datos quedarán cerrados y se añadirán automáticamente a la evaluación.</li>
            </ol>
            <div class="notice">${icon("alert")} Mantén esta pestaña abierta. Puedes tomar el curso en otra pestaña del mismo navegador y equipo.</div>
          </aside>
        </div>
      </div>`;
    renderTimerCard();
    startTimerTicker();
    app.focus();
  }

  function renderTimerCard() {
    const card = document.getElementById("timerCard");
    if (!card) return;
    const timer = getTimer();
    const active = timerActiveMs(timer);
    const paused = timerPausedMs(timer);
    const statusLabels = {
      idle: "Listo para comenzar el curso",
      running: "Curso en progreso",
      paused: "Curso en pausa",
      finished: "Curso finalizado"
    };
    const progress = Math.min(92, 14 + (active / 3600000) * 32);
    const draft = getDraft();
    const hasManualDraft = Boolean(draft?.answers && Object.keys(draft.answers).some(key => ![16, 17, 18, 19, 20].includes(Number(key))));
    card.innerHTML = `
      <div class="timer-orb" style="--timer-progress:${progress}%">
        <div class="timer-orb-inner"><div><div class="timer-state">${timer.linkedResponseId ? "Evaluación enviada" : statusLabels[timer.status] || "Registro guardado"}</div><div class="timer-display">${formatClock(active)}</div></div></div>
      </div>
      <div class="timer-actions">
        ${timer.status === "idle" ? `<button class="button primary" data-action="startTimer">${icon("play")} Comenzar curso</button>` : ""}
        ${timer.status === "running" ? `<button class="button secondary" data-action="pauseTimer">${icon("pause")} Registrar pausa</button><button class="button primary" data-action="finishTimer">${icon("stop")} Curso finalizado</button>` : ""}
        ${timer.status === "paused" ? `<button class="button primary" data-action="resumeTimer">${icon("play")} Reanudar curso</button><button class="button secondary" data-action="finishTimer">${icon("stop")} Curso finalizado</button>` : ""}
        ${timer.status === "finished" && !timer.linkedResponseId ? `<button class="button primary" data-action="beginFormFromTimer">${icon("form")} Comenzar evaluación</button>${hasManualDraft ? "" : `<button class="button secondary" data-action="resetTimer">${icon("refresh")} Reiniciar registro</button>`}` : ""}
        ${timer.linkedResponseId ? `<button class="button primary" data-action="newPilot">${icon("refresh")} Iniciar nueva prueba piloto</button>` : ""}
        <button class="button ghost" data-action="home">${icon("home")} Volver</button>
      </div>
      <div class="timer-meta">
        <div><small>Inicio del curso</small><strong>${formatTimeOfDay(timer.startedAt)}</strong></div>
        <div><small>Tiempo en pausa</small><strong>${formatClock(paused)}</strong></div>
        <div><small>Pausas / interrupciones</small><strong>${timer.pauses || 0}</strong></div>
      </div>
      ${renderPauseLog(timer)}`;
  }

  function normalizedPauseEvents(timer = getTimer()) {
    return Array.isArray(timer.pauseEvents) ? timer.pauseEvents : [];
  }

  function renderPauseLog(timer = getTimer()) {
    const events = normalizedPauseEvents(timer);
    if (!events.length) return `<div class="pause-log empty"><strong>Registro de pausas</strong><span>No se han registrado pausas.</span></div>`;
    return `<div class="pause-log"><strong>Registro de pausas</strong><div class="pause-log-list">${events.map((event, index) => {
      const end = event.endedAt ? formatTimeOfDay(event.endedAt) : "En curso";
      const duration = event.durationMs ? formatClock(event.durationMs) : event.startedAt ? formatClock(Date.now() - new Date(event.startedAt).getTime()) : "00:00:00";
      return `<div><span>Pausa ${index + 1}</span><small>${formatTimeOfDay(event.startedAt)} – ${end}</small><strong>${duration}</strong></div>`;
    }).join("")}</div></div>`;
  }

  function startTimerTicker() {
    stopTimerTicker();
    state.timerTick = setInterval(renderTimerCard, 1000);
  }

  function stopTimerTicker() {
    if (state.timerTick) clearInterval(state.timerTick);
    state.timerTick = null;
  }

  function stopFormTimerTicker() {
    if (state.formTimerTick) clearInterval(state.formTimerTick);
    state.formTimerTick = null;
  }

  function startFormTimerTicker() {
    stopFormTimerTicker();
    updateLiveTimerForm();
    state.formTimerTick = setInterval(updateLiveTimerForm, 1000);
  }

  function timerFieldDisplay(questionId, timer = getTimer()) {
    if (questionId === 16) return formatTimeOfDay(timer.startedAt);
    if (questionId === 17) return timer.endedAt ? formatTimeOfDay(timer.endedAt) : formatTimeOfDay(new Date().toISOString());
    if (questionId === 18) return formatClock(timerActiveMs(timer));
    if (questionId === 19) return formatClock(timerPausedMs(timer));
    if (questionId === 20) return String(timer.pauses || 0);
    return "—";
  }

  function liveTimerBarHtml(timer = getTimer()) {
    const running = timer.status === "running";
    const paused = timer.status === "paused";
    const finished = timer.status === "finished";
    return `<div class="live-timer-copy">
      <span class="live-timer-icon">${icon("timer")}</span>
      <div><small>${finished ? "Tiempo final registrado" : paused ? "Cronómetro en pausa" : "Cronómetro automático activo"}</small><strong data-live-active>${formatClock(timerActiveMs(timer))}</strong></div>
    </div>
    <div class="live-timer-stats">
      <span><small>Pausa</small><strong data-live-paused>${formatClock(timerPausedMs(timer))}</strong></span>
      <span><small>Pausas</small><strong data-live-pauses>${timer.pauses || 0}</strong></span>
    </div>
    <div class="live-timer-actions">
      ${running ? `<button class="button secondary compact" type="button" data-action="pauseTimer">${icon("pause")} Pausar</button>` : ""}
      ${paused ? `<button class="button primary compact" type="button" data-action="resumeTimer">${icon("play")} Reanudar</button>` : ""}
      ${finished ? `<span class="timer-locked">${icon("check")} Cerrado</span>` : ""}
    </div>`;
  }

  function updateLiveTimerForm() {
    if (state.view !== "form") return;
    const timer = getTimer();
    applyTimerToAnswers(timer);
    const bar = document.getElementById("liveTimerBar");
    if (bar) bar.innerHTML = liveTimerBarHtml(timer);
    [16, 17, 18, 19, 20].forEach(id => {
      const value = document.querySelector(`[data-auto-timer-value="${id}"]`);
      if (value) value.textContent = timerFieldDisplay(id, timer);
    });
    state.timerSyncCounter += 1;
    if (state.timerSyncCounter % 10 === 0) saveDraft(true);
  }

  function freshRunningTimer() {
    const now = Date.now();
    return { status: "running", startedAt: new Date(now).toISOString(), segmentStartedAt: now, pauseStartedAt: null, endedAt: null, activeMs: 0, pausedMs: 0, pauses: 0, pauseEvents: [], linkedResponseId: null, completedEvaluationAt: null };
  }

  function timerIsReadyForEvaluation(timer = getTimer()) {
    return timer.status === "finished" && Boolean(timer.startedAt) && Boolean(timer.endedAt);
  }

  function startTimer() {
    saveTimer(freshRunningTimer());
    renderTimerCard();
    toast("Cronómetro iniciado.", "success");
  }

  function pauseTimer() {
    const timer = getTimer();
    if (timer.status !== "running") return;
    const now = Date.now();
    timer.activeMs += now - timer.segmentStartedAt;
    timer.segmentStartedAt = null;
    timer.pauseStartedAt = now;
    timer.status = "paused";
    timer.pauses = Number(timer.pauses || 0) + 1;
    timer.pauseEvents = normalizedPauseEvents(timer);
    timer.pauseEvents.push({ startedAt: new Date(now).toISOString(), endedAt: null, durationMs: 0 });
    saveTimer(timer);
    renderTimerCard();
    updateLiveTimerForm();
    toast("Cronómetro pausado.");
  }

  function resumeTimer() {
    const timer = getTimer();
    if (timer.status !== "paused") return;
    const now = Date.now();
    const pauseDuration = now - timer.pauseStartedAt;
    timer.pausedMs += pauseDuration;
    timer.pauseEvents = normalizedPauseEvents(timer);
    const currentPause = [...timer.pauseEvents].reverse().find(event => !event.endedAt);
    if (currentPause) {
      currentPause.endedAt = new Date(now).toISOString();
      currentPause.durationMs = pauseDuration;
    }
    timer.pauseStartedAt = null;
    timer.segmentStartedAt = now;
    timer.status = "running";
    saveTimer(timer);
    renderTimerCard();
    updateLiveTimerForm();
    toast("Cronómetro reanudado.", "success");
  }

  function finishTimer() {
    const timer = getTimer();
    if (!["running", "paused"].includes(timer.status)) return;
    const now = Date.now();
    if (timer.status === "running") timer.activeMs += now - timer.segmentStartedAt;
    if (timer.status === "paused") {
      const pauseDuration = now - timer.pauseStartedAt;
      timer.pausedMs += pauseDuration;
      timer.pauseEvents = normalizedPauseEvents(timer);
      const currentPause = [...timer.pauseEvents].reverse().find(event => !event.endedAt);
      if (currentPause) {
        currentPause.endedAt = new Date(now).toISOString();
        currentPause.durationMs = pauseDuration;
      }
    }
    timer.segmentStartedAt = null;
    timer.pauseStartedAt = null;
    timer.endedAt = new Date(now).toISOString();
    timer.status = "finished";
    saveTimer(timer);
    applyTimerToAnswers(timer);
    saveDraft(true);
    renderTimerCard();
    updateLiveTimerForm();
    toast("Curso finalizado. El tiempo y las pausas ya están listos para la evaluación.", "success");
  }

  function resetTimer() {
    openModal({
      title: "¿Reiniciar el registro del curso?",
      subtitle: "El tiempo y las pausas actuales se reemplazarán.",
      compact: true,
      body: "<p>Utiliza esta opción solamente si todavía no has comenzado la evaluación.</p>",
      footer: `<button class="button secondary" data-action="closeModal">Cancelar</button><button class="button danger" data-action="confirmResetTimer">Reiniciar</button>`
    });
  }

  function confirmResetTimer() {
    clearStored(KEYS.timer, KEYS.timerBackup);
    closeModal();
    renderTimerCard();
    toast("Cronómetro reiniciado.");
  }


  function newPilot() {
    openModal({
      title: "Iniciar una nueva prueba piloto",
      subtitle: "La respuesta anterior permanecerá guardada en el panel administrativo.",
      compact: true,
      body: "<p>Se limpiará el cronómetro y cualquier borrador pendiente para comenzar con otra persona.</p>",
      footer: `<button class="button secondary" data-action="closeModal">Cancelar</button><button class="button primary" data-action="confirmNewPilot">Comenzar nueva prueba</button>`
    });
  }

  function confirmNewPilot() {
    clearStored(KEYS.timer, KEYS.timerBackup);
    clearStored(KEYS.draft, KEYS.draftBackup);
    state.answers = {};
    state.currentSection = 0;
    closeModal();
    renderTimerPage();
    toast("Nuevo registro preparado.", "success");
  }

  function applyTimerToAnswers(timer = getTimer()) {
    if (!timer.startedAt) return;
    state.answers[16] = isoToInputTime(timer.startedAt);
    state.answers[17] = isoToInputTime(timer.endedAt || new Date().toISOString());
    state.answers[18] = msToDuration(timerActiveMs(timer));
    state.answers[19] = msToDuration(timerPausedMs(timer));
    state.answers[20] = Number(timer.pauses || 0);
  }

  function beginForm(useDraft = true) {
    requestPersistentStorage();
    stopTimerTicker();
    stopFormTimerTicker();
    const draft = useDraft ? getDraft() : null;
    const timer = getTimer();
    if (!draft && !timerIsReadyForEvaluation(timer)) {
      openModal({
        title: "Primero debes finalizar el curso",
        subtitle: "La evaluación utiliza los datos cerrados del cronómetro del curso.",
        compact: true,
        body: "<p>Inicia el cronómetro antes de tomar el curso, registra las pausas necesarias y selecciona <strong>Curso finalizado</strong>. Luego podrás comenzar la evaluación.</p>",
        footer: `<button class="button secondary" data-action="closeModal">Cerrar</button><button class="button primary" data-action="goTimerFromModal">Ir al cronómetro</button>`
      });
      return;
    }
    state.answers = draft?.answers || {};
    state.currentSection = Number.isInteger(draft?.currentSection) ? draft.currentSection : 0;
    if (timerIsReadyForEvaluation(timer)) applyTimerToAnswers(timer);
    saveDraft(true);
    renderForm();
  }

  function isQuestionVisible(question) {
    if (!question.condition) return true;
    const { question: sourceId, operator, value } = question.condition;
    const source = state.answers[sourceId];
    if (operator === "equals") return source === value;
    if (operator === "notEquals") return Boolean(source) && source !== value;
    if (operator === "notContainsOnly") return Array.isArray(source) && source.length > 0 && !(source.length === 1 && source[0] === value);
    return true;
  }

  function isAnswered(question) {
    if (!isQuestionVisible(question)) return true;
    const value = state.answers[question.id];
    if (question.type === "checkbox") return Array.isArray(value) && value.length > 0;
    if (question.type === "duration") return value && (Number(value.hours || 0) > 0 || Number(value.minutes || 0) >= 0) && value.hours !== "" && value.minutes !== "";
    return value !== undefined && value !== null && String(value).trim() !== "";
  }

  function allQuestions() { return sections.flatMap(s => s.questions); }

  function getProgress() {
    const visible = allQuestions().filter(isQuestionVisible);
    const answered = visible.filter(isAnswered);
    return { answered: answered.length, total: visible.length, percent: visible.length ? Math.round(answered.length / visible.length * 100) : 0 };
  }

  function sectionIsComplete(index) {
    return sections[index].questions.filter(isQuestionVisible).every(isAnswered);
  }

  function renderForm() {
    state.view = "form";
    const section = sections[state.currentSection];
    const progress = getProgress();
    app.innerHTML = `
      <div class="view form-view">
        <header class="form-header">
          <div><h1>Evaluación de la prueba piloto</h1><p>Sección ${state.currentSection + 1} de ${sections.length} · El progreso se guarda automáticamente. El tiempo del curso ya quedó registrado.</p></div>
          <div class="progress-box"><div class="progress-copy"><span>${progress.answered} de ${progress.total} contestadas</span><strong>${progress.percent}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div></div>
        </header>
        <div class="mobile-section-select"><select class="field" id="mobileSectionSelect" aria-label="Seleccionar sección">${sections.map((s, i) => `<option value="${i}" ${i === state.currentSection ? "selected" : ""}>${i + 1}. ${escapeHtml(s.title)}</option>`).join("")}</select></div>
        <div class="form-layout">
          <aside class="section-nav"><div class="section-nav-title">Secciones</div><nav class="section-nav-list">${renderSectionNav()}</nav></aside>
          <section class="panel">
            <header class="section-banner"><div class="section-heading"><span class="section-heading-icon">${icon(section.icon)}</span><div><h2>${section.id}. ${escapeHtml(section.title)}</h2>${section.description ? `<p>${escapeHtml(section.description)}</p>` : ""}</div></div></header>
            <div class="question-list">${section.questions.map(renderQuestion).join("")}</div>
            <footer class="form-footer">
              <button class="button secondary" type="button" data-action="prevSection" ${state.currentSection === 0 ? "disabled" : ""}>${icon("arrowLeft")} Anterior</button>
              <div class="form-footer-right">
                <button class="button ghost" type="button" data-action="saveAndExit">Guardar y salir</button>
                ${state.currentSection < sections.length - 1
                  ? `<button class="button primary" type="button" data-action="nextSection">Continuar ${icon("arrowRight")}</button>`
                  : `<button class="button primary" type="button" data-action="reviewSubmit">Revisar y enviar ${icon("check")}</button>`}
              </div>
            </footer>
          </section>
        </div>
      </div>`;
    updateConditionalVisibility();
    app.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSectionNav() {
    return sections.map((s, i) => {
      const done = sectionIsComplete(i);
      return `<button type="button" class="section-link ${i === state.currentSection ? "active" : ""} ${done ? "done" : ""}" data-action="goSection" data-section="${i}"><span class="section-number">${i + 1}</span><span>${escapeHtml(s.title)}</span><span class="section-check">${icon("check")}</span></button>`;
    }).join("");
  }

  function renderQuestion(question) {
    const visible = isQuestionVisible(question);
    return `<article class="question-card" id="question-${question.id}" data-question-id="${question.id}" ${visible ? "" : "hidden"}>
      <div class="question-head"><span class="question-index">${question.id}</span><div><h3 class="question-title">${escapeHtml(question.text)}${question.required ? '<span class="required-mark">*</span>' : ""}</h3>${question.type.startsWith("scale") ? '<p class="question-help">Selecciona la opción que mejor represente tu experiencia.</p>' : ""}</div></div>
      ${renderField(question)}
      <p class="invalid-message">Completa este renglón para continuar.</p>
    </article>`;
  }

  function renderField(question) {
    const value = state.answers[question.id];
    const id = `q${question.id}`;
    if ([16, 17, 18, 19, 20].includes(question.id)) {
      const notes = {
        16: "Se registró al iniciar el cronómetro antes de comenzar el curso.",
        17: "Se registró al seleccionar Curso finalizado.",
        18: "Tiempo activo dedicado al curso; no incluye las pausas personales.",
        19: "Suma todos los periodos en que el cronómetro estuvo pausado durante el curso.",
        20: "Cuenta cada pausa o interrupción personal registrada durante el curso."
      };
      const pauseDetails = question.id === 20 ? renderPauseLog(getTimer()) : "";
      return `<div class="auto-timer-field"><span class="auto-timer-badge">${icon("timer")} Automático desde el curso</span><strong data-auto-timer-value="${question.id}">${timerFieldDisplay(question.id)}</strong><small>${notes[question.id]}</small></div>${pauseDetails}`;
    }
    if (question.type === "text" || question.type === "date" || question.type === "time" || question.type === "number") {
      const type = question.type === "text" ? "text" : question.type;
      const placeholder = question.id === 1 ? "Escribe el nombre completo" : question.id === 2 ? "Ej. Administración, Docencia, Servicios…" : "";
      return `<input class="field" id="${id}" name="${id}" data-qid="${question.id}" type="${type}" value="${escapeHtml(value ?? "")}" placeholder="${placeholder}" ${question.type === "number" ? 'min="0" step="1"' : ""} />`;
    }
    if (question.type === "textarea") {
      return `<textarea class="field" id="${id}" name="${id}" data-qid="${question.id}" placeholder="Escribe una respuesta clara y específica…">${escapeHtml(value ?? "")}</textarea>${question.allowNA ? `<div class="textarea-tools"><button class="mini-button" type="button" data-action="setNA" data-qid="${question.id}">No aplica</button></div>` : ""}`;
    }
    if (question.type === "duration") {
      const duration = value || { hours: "", minutes: "" };
      return `<div class="duration-grid">
        <label class="duration-field"><input class="field" data-qid="${question.id}" data-duration-part="hours" type="number" min="0" max="99" value="${escapeHtml(duration.hours ?? "")}" placeholder="0"><span>horas</span></label>
        <label class="duration-field"><input class="field" data-qid="${question.id}" data-duration-part="minutes" type="number" min="0" max="59" value="${escapeHtml(duration.minutes ?? "")}" placeholder="0"><span>minutos</span></label>
      </div>`;
    }
    if (question.type === "radio" || question.type === "checkbox") {
      const selected = question.type === "checkbox" ? (Array.isArray(value) ? value : []) : value;
      return `<div class="option-grid">${question.options.map((option, i) => {
        const checked = question.type === "checkbox" ? selected.includes(option) : selected === option;
        return `<label class="option-button ${question.type === "checkbox" ? "checkbox" : ""}"><input type="${question.type}" name="${id}${question.type === "checkbox" ? "[]" : ""}" data-qid="${question.id}" value="${escapeHtml(option)}" ${checked ? "checked" : ""}><span>${escapeHtml(option)}</span></label>`;
      }).join("")}</div>`;
    }
    if (question.type === "scale5" || question.type === "scale10") {
      const max = question.type === "scale10" ? 10 : 5;
      const left = max === 5 ? "Totalmente en desacuerdo" : "Muy baja";
      const right = max === 5 ? "Totalmente de acuerdo" : "Excelente";
      return `<div class="scale-wrap"><div class="scale-labels"><span>${left}</span><span>${right}</span></div><div class="scale-grid ${max === 10 ? "ten" : ""}">${Array.from({ length: max }, (_, i) => i + 1).map(n => `<label class="scale-button"><input type="radio" name="${id}" data-qid="${question.id}" value="${n}" ${String(value) === String(n) ? "checked" : ""}><span>${n}</span></label>`).join("")}</div></div>`;
    }
    return "";
  }

  function updateConditionalVisibility() {
    const section = sections[state.currentSection];
    section.questions.forEach(q => {
      const card = document.getElementById(`question-${q.id}`);
      if (!card) return;
      const visible = isQuestionVisible(q);
      card.hidden = !visible;
      if (!visible) card.classList.remove("invalid");
    });
    updateProgressUI();
  }

  function updateProgressUI() {
    const p = getProgress();
    const copy = document.querySelector(".progress-copy");
    const fill = document.querySelector(".progress-fill");
    if (copy) copy.innerHTML = `<span>${p.answered} de ${p.total} contestadas</span><strong>${p.percent}%</strong>`;
    if (fill) fill.style.width = `${p.percent}%`;
  }

  function validateSection(index, reveal = true) {
    const invalid = sections[index].questions.filter(q => isQuestionVisible(q) && q.required && !isAnswered(q));
    if (reveal && index === state.currentSection) {
      sections[index].questions.forEach(q => document.getElementById(`question-${q.id}`)?.classList.toggle("invalid", invalid.some(x => x.id === q.id)));
      if (invalid.length) document.getElementById(`question-${invalid[0].id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return invalid;
  }

  function goSection(index, force = false) {
    if (!force) {
      const invalid = validateSection(state.currentSection);
      if (invalid.length) { toast(`Faltan ${invalid.length} renglón${invalid.length === 1 ? "" : "es"} en esta sección.`, "error"); return; }
    }
    state.currentSection = Math.max(0, Math.min(sections.length - 1, Number(index)));
    saveDraft(true);
    renderForm();
  }

  function nextSection() { goSection(state.currentSection + 1); }
  function prevSection() { goSection(state.currentSection - 1, true); }

  function reviewSubmit() {
    const invalidBySection = sections.map((_, i) => validateSection(i, false)).map((items, i) => ({ i, items })).filter(x => x.items.length);
    if (invalidBySection.length) {
      state.currentSection = invalidBySection[0].i;
      renderForm();
      validateSection(state.currentSection, true);
      const total = invalidBySection.reduce((sum, x) => sum + x.items.length, 0);
      toast(`Faltan ${total} respuestas antes de enviar.`, "error");
      return;
    }
    const p = getProgress();
    openModal({
      title: "Revisar antes de enviar",
      subtitle: "Confirma que la información principal sea correcta.",
      body: `<div class="review-grid">
        <div class="review-item"><small>Participante</small><strong>${escapeHtml(state.answers[1])}</strong></div>
        <div class="review-item"><small>Fecha del curso</small><strong>${escapeHtml(state.answers[3])}</strong></div>
        <div class="review-item"><small>Equipo utilizado</small><strong>${escapeHtml(state.answers[6])}</strong></div>
        <div class="review-item"><small>Tiempo activo</small><strong>${escapeHtml(formatDurationValue(state.answers[18]) || "No registrado")}</strong></div>
        <div class="review-item"><small>Experiencia general</small><strong>${escapeHtml(state.answers[141])}/10</strong></div>
        <div class="review-item"><small>Formulario</small><strong>${p.percent}% completado</strong></div>
      </div><p>Al enviar, la respuesta quedará guardada en este equipo. ${config.DATA_ENDPOINT ? "También se intentará enviar al registro central." : "Se podrá descargar en PDF, CSV o JSON para entregarla al coordinador."}</p>`,
      footer: `<button class="button secondary" data-action="closeModal">Seguir revisando</button><button class="button primary" data-action="confirmSubmit">${icon("check")} Enviar evaluación</button>`
    });
  }

  async function confirmSubmit() {
    const timer = getTimer();
    if (!timerIsReadyForEvaluation(timer)) {
      closeModal();
      toast("No se encontró un registro finalizado del curso.", "error");
      return;
    }
    applyTimerToAnswers(timer);
    saveDraft(true);

    const response = buildResponse();
    const responses = mergeResponses(getResponses(), [response]);
    localWrite(KEYS.responses, KEYS.responsesBackup, responses);
    state.submittedResponse = response;
    timer.linkedResponseId = response.id;
    timer.completedEvaluationAt = response.submittedAt;
    saveTimer(timer);
    clearStored(KEYS.draft, KEYS.draftBackup);
    closeModal();

    let cloudStatus = "local";
    if (config.DATA_ENDPOINT) {
      try {
        const request = await fetch(config.DATA_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(response)
        });
        if (!request.ok) throw new Error(`HTTP ${request.status}`);
        cloudStatus = "sent";
      } catch (error) {
        console.error(error);
        cloudStatus = "failed";
      }
    }
    response.cloudStatus = cloudStatus;
    const updated = getResponses().map(r => r.id === response.id ? response : r);
    localWrite(KEYS.responses, KEYS.responsesBackup, updated);
    renderSuccess();
    if (config.AUTO_DOWNLOAD_AFTER_SUBMIT) downloadResponse(response, "json");
  }

  function buildResponse() {
    return {
      id: uid(),
      formVersion: "1.3.0",
      submittedAt: new Date().toISOString(),
      organization: config.ORGANIZATION || "",
      answers: JSON.parse(JSON.stringify(state.answers)),
      timer: JSON.parse(JSON.stringify(getTimer())),
      metadata: {
        userAgent: navigator.userAgent,
        language: navigator.language,
        screen: `${window.screen.width}x${window.screen.height}`,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        online: navigator.onLine
      }
    };
  }

  function renderSuccess() {
    stopTimerTicker();
    stopFormTimerTicker();
    state.view = "success";
    const r = state.submittedResponse;
    const cloudMessage = r.cloudStatus === "sent" ? "La respuesta también fue enviada al registro central." : r.cloudStatus === "failed" ? "La respuesta quedó guardada en este equipo, pero no pudo enviarse al registro central. Descárgala para conservar una copia." : "La respuesta quedó guardada en este equipo. Descarga una copia para entregarla o importarla en el panel administrativo.";
    app.innerHTML = `<div class="view"><section class="panel success-card"><div class="success-icon">${icon("check")}</div><h1>Evaluación completada</h1><p>Gracias por compartir una experiencia detallada. ${escapeHtml(cloudMessage)}</p><span class="submission-id">${escapeHtml(r.id)}</span><div class="success-actions"><button class="button primary" data-action="downloadSubmittedPdf">${icon("pdf")} Descargar resumen PDF</button><button class="button secondary" data-action="downloadSubmittedCsv">${icon("download")} Descargar CSV</button><button class="button secondary" data-action="downloadSubmittedJson">${icon("download")} Descargar JSON</button><button class="button ghost" data-action="home">Volver al inicio</button></div></section></div>`;
    window.scrollTo({ top: 0, behavior: "smooth" });
    app.focus();
  }

  function getResponses() {
    const data = localRead(KEYS.responses, KEYS.responsesBackup, []);
    return Array.isArray(data) ? data : [];
  }

  function flattenAnswer(value) {
    if (Array.isArray(value)) return value.join(" | ");
    if (value && typeof value === "object") return formatDurationValue(value);
    return value ?? "";
  }

  function responseToRow(response) {
    const row = {
      ID: response.id,
      "Fecha de envío": response.submittedAt,
      Organización: response.organization || "",
      "Estado nube": response.cloudStatus || "",
      "Inicio exacto": response.timer?.startedAt || response.answers?.[16] || "",
      "Final exacto": response.timer?.endedAt || response.answers?.[17] || "",
      "Tiempo activo exacto": response.timer ? formatClock(Number(response.timer.activeMs || 0)) : formatDurationValue(response.answers?.[18]),
      "Tiempo en pausa exacto": response.timer ? formatClock(Number(response.timer.pausedMs || 0)) : formatDurationValue(response.answers?.[19]),
      "Cantidad de pausas": response.timer?.pauses ?? response.answers?.[20] ?? "",
      "Detalle de pausas": normalizedPauseEvents(response.timer || {}).map((event, index) => `Pausa ${index + 1}: ${formatTimeOfDay(event.startedAt)}-${formatTimeOfDay(event.endedAt)} (${formatClock(Number(event.durationMs || 0))})`).join(" | "),
      "Navegador/equipo detectado": response.metadata?.userAgent || ""
    };
    allQuestions().forEach(q => { row[`P${q.id} - ${q.text}`] = flattenAnswer(response.answers?.[q.id]); });
    return row;
  }

  function csvEscape(value) {
    const str = String(value ?? "").replaceAll('"', '""');
    return /[",\n\r]/.test(str) ? `"${str}"` : str;
  }

  function makeCsv(responses) {
    const rows = responses.map(responseToRow);
    if (!rows.length) return "";
    const headers = Object.keys(rows[0]);
    return "\ufeff" + [headers.map(csvEscape).join(","), ...rows.map(row => headers.map(h => csvEscape(row[h])).join(","))].join("\r\n");
  }

  function downloadBlob(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadResponse(response, format) {
    const safeName = String(response.answers?.[1] || "participante").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
    if (format === "csv") downloadBlob(makeCsv([response]), `evaluacion-${safeName || response.id}.csv`, "text/csv;charset=utf-8");
    else downloadBlob(JSON.stringify(response, null, 2), `evaluacion-${safeName || response.id}.json`, "application/json");
  }

  function pdfSafe(value) {
    return String(value ?? "")
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/[–—]/g, "-")
      .replace(/…/g, "...")
      .replace(/•/g, "-")
      .replace(/[^\x20-\x7E\u00A0-\u00FF\n\r\t]/g, "");
  }

  function getPdfDocument(title) {
    const JsPdf = window.jspdf?.jsPDF;
    if (!JsPdf) {
      toast("No se pudo cargar el generador de PDF. Recarga la página e inténtalo nuevamente.", "error");
      return null;
    }
    const doc = new JsPdf({ unit: "pt", format: "letter", orientation: "portrait" });
    doc.setProperties({ title: pdfSafe(title), subject: "Evaluación piloto LMS", creator: config.APP_NAME });
    return doc;
  }

  function pdfHeader(doc, title, subtitle = "") {
    const width = doc.internal.pageSize.getWidth();
    doc.setFillColor(30, 83, 136);
    doc.rect(0, 0, width, 78, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(19);
    doc.text(pdfSafe(title), 40, 36);
    if (subtitle) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.text(pdfSafe(subtitle), 40, 55);
    }
    doc.setTextColor(20, 34, 53);
  }

  function pdfFooter(doc) {
    const pages = doc.getNumberOfPages();
    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();
    for (let page = 1; page <= pages; page += 1) {
      doc.setPage(page);
      doc.setDrawColor(217, 230, 241);
      doc.line(40, height - 32, width - 40, height - 32);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(98, 112, 131);
      doc.text(pdfSafe(`${config.APP_NAME}  |  Página ${page} de ${pages}`), 40, height - 17);
      doc.text(pdfSafe(new Date().toLocaleDateString("es-PR")), width - 40, height - 17, { align: "right" });
    }
  }

  function autoTable(doc, options) {
    if (typeof doc.autoTable === "function") {
      doc.autoTable(options);
      return doc.lastAutoTable?.finalY || options.startY || 100;
    }
    toast("El componente de tablas del PDF no está disponible.", "error");
    return options.startY || 100;
  }

  function responseSectionAverages(response) {
    return sections.map(section => {
      const scaleQuestions = section.questions.filter(q => q.type === "scale5" || q.type === "scale10");
      const normalized = scaleQuestions.map(q => {
        const value = Number(response.answers?.[q.id]);
        if (!Number.isFinite(value)) return null;
        return q.type === "scale10" ? value / 2 : value;
      }).filter(value => value !== null);
      if (!normalized.length) return null;
      return { title: section.title, avg: average(normalized) };
    }).filter(Boolean);
  }

  function getQuestionAverages(responses = getResponses()) {
    return sections.flatMap(section => section.questions
      .filter(question => question.type === "scale5" || question.type === "scale10")
      .map(question => {
        const values = responses.map(response => Number(response.answers?.[question.id])).filter(Number.isFinite);
        if (!values.length) return null;
        const max = question.type === "scale10" ? 10 : 5;
        return {
          id: question.id,
          section: section.title,
          text: question.text,
          average: average(values),
          max,
          count: values.length,
          percent: average(values) / max * 100
        };
      })
      .filter(Boolean));
  }

  function makeAveragesCsv(responses = getResponses()) {
    const rows = getQuestionAverages(responses).map(item => ({
      Pregunta: `P${item.id}`,
      Sección: item.section,
      Enunciado: item.text,
      "Cantidad de respuestas": item.count,
      Promedio: item.average.toFixed(2),
      Escala: item.max,
      Porcentaje: `${item.percent.toFixed(1)}%`
    }));
    if (!rows.length) return "";
    const headers = Object.keys(rows[0]);
    return "\ufeff" + [headers.map(csvEscape).join(","), ...rows.map(row => headers.map(header => csvEscape(row[header])).join(","))].join("\r\n");
  }

  function downloadAveragesCsv() {
    const responses = getResponses();
    if (!responses.length) return;
    const stamp = new Date().toISOString().slice(0, 10);
    downloadBlob(makeAveragesCsv(responses), `promedios-prueba-piloto-${stamp}.csv`, "text/csv;charset=utf-8");
  }

  function downloadAveragesPdf() {
    const responses = getResponses();
    const averages = getQuestionAverages(responses);
    if (!responses.length || !averages.length) return;
    const doc = getPdfDocument("Promedios de la prueba piloto");
    if (!doc) return;
    const stamp = new Date().toISOString().slice(0, 10);
    pdfHeader(doc, "Reporte de promedios", `${responses.length} participante${responses.length === 1 ? "" : "s"} | Promedio de cada pregunta de escala`);
    autoTable(doc, {
      startY: 98,
      theme: "grid",
      head: [["Pregunta", "Sección", "Enunciado", "N", "Promedio"]],
      body: averages.map(item => [
        `P${item.id}`,
        pdfSafe(item.section),
        pdfSafe(item.text),
        String(item.count),
        `${item.average.toFixed(2)}/${item.max}`
      ]),
      margin: { left: 30, right: 30, bottom: 44 },
      styles: { font: "helvetica", fontSize: 7.2, cellPadding: 3.5, valign: "top", textColor: [20, 34, 53], lineColor: [217, 230, 241] },
      headStyles: { fillColor: [39, 80, 118], textColor: 255, fontStyle: "bold" },
      columnStyles: { 0: { cellWidth: 42 }, 1: { cellWidth: 95 }, 2: { cellWidth: 295 }, 3: { cellWidth: 28 }, 4: { cellWidth: 65 } }
    });
    pdfFooter(doc);
    doc.save(`promedios-prueba-piloto-${stamp}.pdf`);
  }

  function downloadResponsePdf(response) {
    const participant = response.answers?.[1] || "Participante";
    const doc = getPdfDocument(`Resumen - ${participant}`);
    if (!doc) return;
    pdfHeader(doc, "Resumen de evaluación piloto", `${participant} | ${response.id}`);

    const summaryRows = [
      ["Nombre", participant],
      ["Puesto o área", response.answers?.[2] || "No indicado"],
      ["Fecha del curso", response.answers?.[3] || new Date(response.submittedAt).toLocaleDateString("es-PR")],
      ["Equipo utilizado", response.answers?.[6] || "No indicado"],
      ["Sistema / navegador", `${response.answers?.[8] || "No indicado"} / ${response.answers?.[9] || "No indicado"}`],
      ["Tipo de conexión", response.answers?.[10] || "No indicado"],
      ["Hora de inicio", response.answers?.[16] || "No registrada"],
      ["Hora de cierre", response.answers?.[17] || "No registrada"],
      ["Tiempo activo", response.timer ? formatClock(Number(response.timer.activeMs || 0)) : (formatDurationValue(response.answers?.[18]) || "No registrado")],
      ["Tiempo en pausa", response.timer ? formatClock(Number(response.timer.pausedMs || 0)) : (formatDurationValue(response.answers?.[19]) || "No registrado")],
      ["Pausas / interrupciones", String(response.answers?.[20] ?? response.timer?.pauses ?? 0)],
      ["Experiencia general", `${response.answers?.[141] || "-"}/10`],
      ["Plataforma intuitiva", `${response.answers?.[36] || "-"}/5`],
      ["Efectividad vs. presencial", response.answers?.[132] || "No indicado"]
    ];

    let y = autoTable(doc, {
      startY: 98,
      theme: "grid",
      head: [["Dato", "Resultado"]],
      body: summaryRows.map(row => row.map(pdfSafe)),
      margin: { left: 40, right: 40, bottom: 44 },
      styles: { font: "helvetica", fontSize: 9, cellPadding: 4, textColor: [20, 34, 53], lineColor: [217, 230, 241] },
      headStyles: { fillColor: [39, 80, 118], textColor: 255, fontStyle: "bold" },
      columnStyles: { 0: { cellWidth: 145, fontStyle: "bold", fillColor: [237, 245, 251] } }
    }) + 12;

    const pauseRows = normalizedPauseEvents(response.timer || {}).map((event, index) => [
      `Pausa ${index + 1}`,
      formatTimeOfDay(event.startedAt),
      formatTimeOfDay(event.endedAt),
      formatClock(Number(event.durationMs || 0))
    ]);
    if (pauseRows.length) {
      y = autoTable(doc, {
        startY: y,
        theme: "grid",
        head: [["Pausa", "Comenzó", "Terminó", "Duración"]],
        body: pauseRows.map(row => row.map(pdfSafe)),
        margin: { left: 40, right: 40, bottom: 44 },
        styles: { font: "helvetica", fontSize: 8.5, cellPadding: 4, textColor: [20, 34, 53], lineColor: [217, 230, 241] },
        headStyles: { fillColor: [83, 181, 249], textColor: [20, 34, 53], fontStyle: "bold" }
      }) + 12;
    }

    y = autoTable(doc, {
      startY: y,
      theme: "striped",
      head: [["Área evaluada", "Promedio"]],
      body: responseSectionAverages(response).map(item => [pdfSafe(item.title), `${item.avg.toFixed(1)}/5`]),
      margin: { left: 40, right: 40, bottom: 44 },
      styles: { font: "helvetica", fontSize: 9, cellPadding: 3.8, textColor: [20, 34, 53] },
      headStyles: { fillColor: [83, 181, 249], textColor: [20, 34, 53], fontStyle: "bold" },
      alternateRowStyles: { fillColor: [244, 248, 251] }
    }) + 12;

    const comments = [
      ["Parte más útil", response.answers?.[78]],
      ["Parte más difícil", response.answers?.[79]],
      ["Aspecto mejor logrado", response.answers?.[142]],
      ["Principal dificultad", response.answers?.[143]],
      ["Mejora prioritaria", response.answers?.[144]],
      ["Sección que debe revisarse", response.answers?.[147]],
      ["Comentarios adicionales", response.answers?.[150]]
    ].filter(([, value]) => value && value !== "No aplica");

    if (comments.length) {
      autoTable(doc, {
        startY: y,
        theme: "grid",
        head: [["Comentario", "Respuesta"]],
        body: comments.map(row => row.map(pdfSafe)),
        margin: { left: 40, right: 40, bottom: 44 },
        styles: { font: "helvetica", fontSize: 8.2, cellPadding: 4, valign: "top", textColor: [20, 34, 53], lineColor: [217, 230, 241] },
        headStyles: { fillColor: [39, 80, 118], textColor: 255, fontStyle: "bold" },
        columnStyles: { 0: { cellWidth: 145, fontStyle: "bold", fillColor: [237, 245, 251] } }
      });
    }

    pdfFooter(doc);
    const safeName = String(participant).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
    doc.save(`resumen-evaluacion-${safeName || response.id}.pdf`);
  }

  function downloadConsolidatedPdf() {
    const responses = getResponses();
    if (!responses.length) return;
    const doc = getPdfDocument("Resumen consolidado de la prueba piloto");
    if (!doc) return;
    const stamp = new Date().toISOString().slice(0, 10);
    const avgMinutes = average(responses.map(responseActiveMinutes).filter(value => Number.isFinite(value)));
    const avgRating = average(responses.map(r => r.answers?.[141]).filter(Boolean));
    const avgIntuitive = average(responses.map(r => r.answers?.[36]).filter(Boolean));
    const deviceCounts = responses.reduce((acc, r) => { const device = r.answers?.[6] || "No indicado"; acc[device] = (acc[device] || 0) + 1; return acc; }, {});
    const sectionAverages = sections.map(section => {
      const questions = section.questions.filter(q => q.type === "scale5" || q.type === "scale10");
      const values = responses.flatMap(response => questions.map(q => {
        const value = Number(response.answers?.[q.id]);
        return Number.isFinite(value) ? (q.type === "scale10" ? value / 2 : value) : null;
      })).filter(value => value !== null);
      return values.length ? { title: section.title, avg: average(values) } : null;
    }).filter(Boolean);

    pdfHeader(doc, "Resumen consolidado de la prueba piloto", `${responses.length} respuesta${responses.length === 1 ? "" : "s"} | Generado el ${new Date().toLocaleDateString("es-PR")}`);
    let y = autoTable(doc, {
      startY: 98,
      theme: "grid",
      head: [["Indicador", "Resultado"]],
      body: [
        ["Respuestas recopiladas", String(responses.length)],
        ["Tiempo activo promedio", avgMinutes ? `${Math.round(avgMinutes)} minutos` : "No disponible"],
        ["Experiencia general promedio", avgRating ? `${avgRating.toFixed(1)}/10` : "No disponible"],
        ["Plataforma intuitiva", avgIntuitive ? `${avgIntuitive.toFixed(1)}/5` : "No disponible"]
      ],
      margin: { left: 40, right: 40, bottom: 44 },
      styles: { font: "helvetica", fontSize: 9, cellPadding: 5, textColor: [20, 34, 53], lineColor: [217, 230, 241] },
      headStyles: { fillColor: [39, 80, 118], textColor: 255 },
      columnStyles: { 0: { cellWidth: 210, fontStyle: "bold", fillColor: [237, 245, 251] } }
    }) + 18;

    y = autoTable(doc, {
      startY: y,
      theme: "striped",
      head: [["Equipo utilizado", "Cantidad", "Porcentaje"]],
      body: Object.entries(deviceCounts).map(([device, count]) => [pdfSafe(device), String(count), `${Math.round(count / responses.length * 100)}%`]),
      margin: { left: 40, right: 40, bottom: 44 },
      styles: { font: "helvetica", fontSize: 9, cellPadding: 5, textColor: [20, 34, 53] },
      headStyles: { fillColor: [83, 181, 249], textColor: [20, 34, 53] }
    }) + 18;

    y = autoTable(doc, {
      startY: y,
      theme: "striped",
      head: [["Sección", "Promedio normalizado"]],
      body: sectionAverages.map(item => [pdfSafe(item.title), `${item.avg.toFixed(1)}/5`]),
      margin: { left: 40, right: 40, bottom: 44 },
      styles: { font: "helvetica", fontSize: 8.7, cellPadding: 5, textColor: [20, 34, 53] },
      headStyles: { fillColor: [39, 80, 118], textColor: 255 }
    }) + 18;

    y = autoTable(doc, {
      startY: y,
      theme: "grid",
      head: [["Participante", "Fecha", "Equipo", "Tiempo", "Valoración"]],
      body: responses.map(response => [
        pdfSafe(response.answers?.[1] || "Sin nombre"),
        pdfSafe(response.answers?.[3] || new Date(response.submittedAt).toLocaleDateString("es-PR")),
        pdfSafe(response.answers?.[6] || "-"),
        pdfSafe(formatDurationValue(response.answers?.[18]) || "-"),
        pdfSafe(`${response.answers?.[141] || "-"}/10`)
      ]),
      margin: { left: 40, right: 40, bottom: 44 },
      styles: { font: "helvetica", fontSize: 7.8, cellPadding: 4, textColor: [20, 34, 53], lineColor: [217, 230, 241] },
      headStyles: { fillColor: [39, 80, 118], textColor: 255 },
      columnStyles: { 0: { cellWidth: 145 }, 1: { cellWidth: 68 }, 2: { cellWidth: 120 }, 3: { cellWidth: 55 }, 4: { cellWidth: 55 } }
    }) + 18;

    const feedbackRows = responses.flatMap(response => {
      const name = response.answers?.[1] || "Sin nombre";
      return [
        [name, "Aspecto mejor logrado", response.answers?.[142]],
        [name, "Principal dificultad", response.answers?.[143]],
        [name, "Mejora prioritaria", response.answers?.[144]],
        [name, "Comentarios adicionales", response.answers?.[150]]
      ].filter(([, , value]) => value && value !== "No aplica");
    });
    if (feedbackRows.length) {
      autoTable(doc, {
        startY: y,
        theme: "grid",
        head: [["Participante", "Tema", "Comentario"]],
        body: feedbackRows.map(row => row.map(pdfSafe)),
        margin: { left: 40, right: 40, bottom: 44 },
        styles: { font: "helvetica", fontSize: 7.6, cellPadding: 5, valign: "top", textColor: [20, 34, 53], lineColor: [217, 230, 241] },
        headStyles: { fillColor: [83, 181, 249], textColor: [20, 34, 53] },
        columnStyles: { 0: { cellWidth: 105 }, 1: { cellWidth: 105 } }
      });
    }
    pdfFooter(doc);
    doc.save(`resumen-prueba-piloto-${stamp}.pdf`);
  }

  function showInstructions() {
    openModal({
      title: "Instrucciones de la prueba piloto",
      subtitle: "Estas indicaciones permiten comparar las experiencias de todos los participantes.",
      body: `<h3>Antes de tomar el curso</h3><ul><li>Abre esta aplicación y entra al <strong>Cronómetro del curso</strong>.</li><li>Inícialo justo antes de comenzar el curso en TalentLMS.</li><li>Completa todo el curso utilizando el mismo equipo y navegador.</li></ul><h3>Durante el curso</h3><p>Selecciona <strong>Registrar pausa</strong> solamente para ir al baño, merendar, atender una llamada personal, realizar otra tarea o alejarte del equipo. Reanúdalo cuando regreses.</p><h3>Cuándo no debes pausarlo</h3><p>No lo pauses por tiempo de carga, problemas técnicos, dificultad para encontrar un botón, repetir un video o releer una instrucción. Esos momentos forman parte de la experiencia que se desea medir.</p><h3>Al finalizar el curso</h3><ul><li>Selecciona <strong>Curso finalizado</strong> para cerrar el registro.</li><li>La hora de inicio, hora final, tiempo activo, tiempo en pausa, cantidad y detalle de pausas pasarán automáticamente a la evaluación.</li><li>Luego completa manualmente todos los demás renglones visibles.</li><li>Utiliza <strong>No aplica</strong> cuando una pregunta abierta no corresponda.</li></ul>`,
      footer: `<button class="button primary" data-action="closeModal">Entendido</button>`
    });
  }

  function promptAdmin() {
    openModal({
      title: "Acceso administrativo",
      subtitle: "Ingresa el PIN configurado para consultar y exportar respuestas.",
      compact: true,
      body: `<input class="field pin-input" id="adminPin" type="password" inputmode="numeric" autocomplete="off" maxlength="12" aria-label="PIN administrativo"><p id="pinError" style="display:none;color:var(--danger);font-size:.82rem;font-weight:700">El PIN no es correcto.</p>`,
      footer: `<button class="button secondary" data-action="closeModal">Cancelar</button><button class="button primary" data-action="confirmAdmin">Entrar</button>`
    });
  }

  function confirmAdmin() {
    const input = document.getElementById("adminPin");
    if (input?.value === String(config.ADMIN_PIN)) { closeModal(); renderAdmin(); }
    else { document.getElementById("pinError").style.display = "block"; input?.select(); }
  }

  function average(values) {
    const nums = values.map(Number).filter(Number.isFinite);
    return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
  }

  function renderAdmin() {
    stopTimerTicker();
    stopFormTimerTicker();
    state.view = "admin";
    const responses = getResponses();
    const avgMinutes = average(responses.map(responseActiveMinutes).filter(value => Number.isFinite(value)));
    const avgPauseMinutes = average(responses.map(responsePausedMinutes).filter(value => Number.isFinite(value)));
    const avgPauseCount = average(responses.map(r => Number(r.timer?.pauses ?? r.answers?.[20])).filter(Number.isFinite));
    const avgRating = average(responses.map(r => r.answers?.[141]).filter(value => value !== undefined && value !== ""));
    const avgIntuitive = average(responses.map(r => r.answers?.[36]).filter(value => value !== undefined && value !== ""));
    const deviceCounts = responses.reduce((acc, r) => { const d = r.answers?.[6] || "No indicado"; acc[d] = (acc[d] || 0) + 1; return acc; }, {});
    const maxDevice = Math.max(1, ...Object.values(deviceCounts));
    const sectionAverages = sections.map(section => {
      const scaleQuestions = section.questions.filter(q => q.type === "scale5" || q.type === "scale10");
      const normalized = responses.flatMap(response => scaleQuestions.map(question => {
        const value = Number(response.answers?.[question.id]);
        if (!Number.isFinite(value)) return null;
        return question.type === "scale10" ? value / 2 : value;
      })).filter(value => value !== null);
      return normalized.length ? { title: section.title, avg: average(normalized) } : null;
    }).filter(Boolean);
    const questionAverages = getQuestionAverages(responses);

    app.innerHTML = `<div class="view">
      <header class="admin-head">
        <div><span class="eyebrow">${icon("chart")} Panel administrativo</span><h1>Resultados de la prueba</h1><p>Consulta promedios generales y descarga el reporte individual de cada participante.</p></div>
        <div class="admin-actions">
          <button class="button secondary" data-action="importResponses">${icon("upload")} Importar JSON</button>
          <button class="button secondary" data-action="exportAllJson" ${responses.length ? "" : "disabled"}>${icon("download")} Datos JSON</button>
          <button class="button secondary" data-action="exportAllCsv" ${responses.length ? "" : "disabled"}>${icon("download")} Datos CSV</button>
          <button class="button primary" data-action="exportAllPdf" ${responses.length ? "" : "disabled"}>${icon("pdf")} Resumen general PDF</button>
          <button class="button primary" data-action="exportAveragesPdf" ${questionAverages.length ? "" : "disabled"}>${icon("chart")} Promedios PDF</button>
          <button class="button secondary" data-action="exportAveragesCsv" ${questionAverages.length ? "" : "disabled"}>${icon("download")} Promedios CSV</button>
          <button class="button ghost" data-action="home">Inicio</button>
          <input id="importFile" type="file" accept="application/json,.json" multiple hidden>
        </div>
      </header>
      <section class="stats-grid">
        <div class="stat-card"><small>Respuestas</small><strong>${responses.length}</strong></div>
        <div class="stat-card"><small>Tiempo activo promedio</small><strong>${responses.length ? `${Math.round(avgMinutes)} min` : "—"}</strong></div>
        <div class="stat-card"><small>Tiempo en pausa promedio</small><strong>${responses.length ? `${Math.round(avgPauseMinutes)} min` : "—"}</strong></div>
        <div class="stat-card"><small>Pausas promedio</small><strong>${responses.length ? avgPauseCount.toFixed(1) : "—"}</strong></div>
        <div class="stat-card"><small>Experiencia general</small><strong>${avgRating ? `${avgRating.toFixed(1)}/10` : "—"}</strong></div>
        <div class="stat-card"><small>Plataforma intuitiva</small><strong>${avgIntuitive ? `${avgIntuitive.toFixed(1)}/5` : "—"}</strong></div>
      </section>
      <div class="admin-grid">
        <section class="admin-card"><header class="admin-card-head"><h2>Equipos utilizados</h2></header><div class="admin-card-body">${responses.length ? `<div class="bar-list">${Object.entries(deviceCounts).map(([name, count]) => `<div><div class="bar-row-head"><span>${escapeHtml(name)}</span><strong>${count}</strong></div><div class="bar-track"><div class="bar-fill" style="width:${count / maxDevice * 100}%"></div></div></div>`).join("")}</div>` : renderEmpty("devices", "Todavía no hay datos de equipos.")}</div></section>
        <section class="admin-card"><header class="admin-card-head"><h2>Promedios por sección</h2><small>Escala normalizada a 5</small></header><div class="admin-card-body">${sectionAverages.length ? `<div class="bar-list">${sectionAverages.map(item => `<div><div class="bar-row-head"><span>${escapeHtml(item.title)}</span><strong>${item.avg.toFixed(1)}/5</strong></div><div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, item.avg / 5 * 100)}%"></div></div></div>`).join("")}</div>` : renderEmpty("chart", "Los promedios aparecerán al importar o recibir respuestas.")}</div></section>
      </div>

      <section class="admin-card average-report-card" style="margin-top:20px">
        <header class="admin-card-head"><div><h2>Promedio de cada pregunta</h2><small>Incluye todas las contestaciones válidas de cada participante.</small></div><div class="inline-actions"><button class="button secondary compact" data-action="exportAveragesCsv" ${questionAverages.length ? "" : "disabled"}>${icon("download")} CSV</button><button class="button primary compact" data-action="exportAveragesPdf" ${questionAverages.length ? "" : "disabled"}>${icon("pdf")} PDF</button></div></header>
        ${questionAverages.length ? `<div class="table-wrap averages-table"><table><thead><tr><th>Pregunta</th><th>Sección</th><th>Enunciado</th><th>Respuestas</th><th>Promedio</th></tr></thead><tbody>${questionAverages.map(item => `<tr><td><strong>P${item.id}</strong></td><td>${escapeHtml(item.section)}</td><td>${escapeHtml(item.text)}</td><td>${item.count}</td><td><strong>${item.average.toFixed(2)}/${item.max}</strong><small class="percent-note">${item.percent.toFixed(0)}%</small></td></tr>`).join("")}</tbody></table></div>` : renderEmpty("chart", "Todavía no hay respuestas suficientes para calcular promedios.")}
      </section>

      <section class="admin-card" style="margin-top:20px">
        <header class="admin-card-head"><div><h2>Reportes individuales</h2><small>Cada respuesta puede descargarse por separado.</small></div>${responses.length ? `<button class="button danger" data-action="clearResponses">${icon("trash")} Borrar todas</button>` : ""}</header>
        ${responses.length ? `<div class="table-wrap"><table><thead><tr><th>Participante</th><th>Fecha</th><th>Equipo</th><th>Tiempo</th><th>Valoración</th><th>Descargas</th></tr></thead><tbody>${responses.map(response => `<tr><td>${escapeHtml(response.answers?.[1] || "Sin nombre")}</td><td>${escapeHtml(response.answers?.[3] || new Date(response.submittedAt).toLocaleDateString("es-PR"))}</td><td>${escapeHtml(response.answers?.[6] || "—")}</td><td>${escapeHtml(response.timer ? formatClock(Number(response.timer.activeMs || 0)) : (formatDurationValue(response.answers?.[18]) || "—"))}</td><td>${escapeHtml(response.answers?.[141] || "—")}/10</td><td><div class="row-actions"><button class="row-button" title="Ver respuesta" data-action="viewResponse" data-id="${escapeHtml(response.id)}">${icon("eye")}</button><button class="row-button" title="Descargar reporte individual PDF" data-action="downloadResponsePdf" data-id="${escapeHtml(response.id)}">${icon("pdf")}</button><button class="row-button" title="Descargar respuesta individual CSV" data-action="downloadResponseCsv" data-id="${escapeHtml(response.id)}">${icon("file")}</button><button class="row-button" title="Descargar respuesta individual JSON" data-action="downloadResponse" data-id="${escapeHtml(response.id)}">${icon("download")}</button><button class="row-button" title="Eliminar" data-action="deleteResponse" data-id="${escapeHtml(response.id)}">${icon("trash")}</button></div></td></tr>`).join("")}</tbody></table></div>` : renderEmpty("file", "No hay respuestas almacenadas en este navegador.")}
      </section>
      <div class="cloud-note">${icon("cloud")}<div>${config.DATA_ENDPOINT ? "La conexión con Google Sheets está configurada. Cada respuesta se conserva en el equipo y también intenta enviarse al registro central." : "La aplicación crea respaldo doble en el navegador e IndexedDB. Para proteger la información incluso si se borra el navegador o se pierde el equipo, configura Google Sheets con las instrucciones del README."}</div></div>
    </div>`;
    app.focus();
  }

  function renderEmpty(iconName, message) {
    return `<div class="empty-state">${icon(iconName)}<div>${escapeHtml(message)}</div></div>`;
  }

  function showResponse(id) {
    const response = getResponses().find(r => r.id === id);
    if (!response) return;
    const body = sections.map(s => `<h3>${s.id}. ${escapeHtml(s.title)}</h3>${s.questions.map(q => {
      const value = flattenAnswer(response.answers?.[q.id]);
      return `<div class="review-item" style="margin-bottom:9px"><small>P${q.id}. ${escapeHtml(q.text)}</small><strong>${escapeHtml(value || "Sin respuesta")}</strong></div>`;
    }).join("")}`).join("");
    openModal({ title: response.answers?.[1] || "Respuesta", subtitle: response.id, body, footer: `<button class="button primary" data-action="closeModal">Cerrar</button>` });
  }

  function deleteResponse(id) {
    const response = getResponses().find(r => r.id === id);
    openModal({ title: "Eliminar respuesta", subtitle: response?.answers?.[1] || id, compact: true, body: "<p>Esta acción eliminará la respuesta de este navegador. Descárgala antes si necesitas conservarla.</p>", footer: `<button class="button secondary" data-action="closeModal">Cancelar</button><button class="button danger" data-action="confirmDeleteResponse" data-id="${escapeHtml(id)}">Eliminar</button>` });
  }

  function confirmDeleteResponse(id) {
    localWrite(KEYS.responses, KEYS.responsesBackup, getResponses().filter(r => r.id !== id));
    closeModal(); renderAdmin(); toast("Respuesta eliminada.");
  }

  function clearResponses() {
    openModal({ title: "Borrar todas las respuestas", subtitle: "Esta acción no se puede deshacer.", compact: true, body: "<p>Se eliminarán todas las respuestas almacenadas e importadas en este navegador.</p>", footer: `<button class="button secondary" data-action="closeModal">Cancelar</button><button class="button danger" data-action="confirmClearResponses">Borrar todas</button>` });
  }

  function confirmClearResponses() {
    clearStored(KEYS.responses, KEYS.responsesBackup); closeModal(); renderAdmin(); toast("Todas las respuestas fueron eliminadas.");
  }

  function importResponses() { document.getElementById("importFile")?.click(); }

  async function handleImportFiles(files) {
    const selected = [...(files || [])];
    if (!selected.length) return;
    try {
      const imported = [];
      for (const file of selected) {
        const parsed = JSON.parse(await file.text());
        const incoming = Array.isArray(parsed) ? parsed : [parsed];
        imported.push(...incoming.filter(response => response && response.id && response.answers));
      }
      if (!imported.length) throw new Error("Formato no reconocido");
      const merged = mergeResponses(getResponses(), imported);
      localWrite(KEYS.responses, KEYS.responsesBackup, merged);
      renderAdmin();
      toast(`${imported.length} respuesta${imported.length === 1 ? "" : "s"} importada${imported.length === 1 ? "" : "s"}.`, "success");
    } catch (error) {
      console.error(error);
      toast("No se pudieron importar uno o más archivos. Verifica que sean JSON generados por esta aplicación.", "error");
    }
  }

  function exportAll(format) {
    const responses = getResponses();
    if (!responses.length) return;
    const stamp = new Date().toISOString().slice(0, 10);
    if (format === "csv") downloadBlob(makeCsv(responses), `resultados-prueba-piloto-${stamp}.csv`, "text/csv;charset=utf-8");
    else downloadBlob(JSON.stringify(responses, null, 2), `resultados-prueba-piloto-${stamp}.json`, "application/json");
  }

  function handleAnswerInput(target) {
    const qid = Number(target.dataset.qid);
    if (!qid) return;
    if (target.dataset.durationPart) {
      const current = state.answers[qid] && typeof state.answers[qid] === "object" ? state.answers[qid] : { hours: "", minutes: "" };
      current[target.dataset.durationPart] = target.value === "" ? "" : Math.max(0, Number(target.value));
      if (target.dataset.durationPart === "minutes" && Number(current.minutes) > 59) current.minutes = 59;
      state.answers[qid] = current;
    } else if (target.type === "checkbox") {
      const checked = [...document.querySelectorAll(`input[data-qid="${qid}"]:checked`)].map(i => i.value);
      if (qid === 108) {
        if (target.value === "Ninguno" && target.checked) {
          document.querySelectorAll(`input[data-qid="108"]`).forEach(i => { if (i.value !== "Ninguno") i.checked = false; });
          state.answers[qid] = ["Ninguno"];
        } else if (target.value !== "Ninguno" && target.checked) {
          const none = document.querySelector(`input[data-qid="108"][value="Ninguno"]`);
          if (none) none.checked = false;
          state.answers[qid] = [...document.querySelectorAll(`input[data-qid="108"]:checked`)].map(i => i.value);
        } else state.answers[qid] = checked;
      } else state.answers[qid] = checked;
    } else {
      state.answers[qid] = target.value;
    }
    document.getElementById(`question-${qid}`)?.classList.remove("invalid");
    saveDraft();
    updateConditionalVisibility();
  }

  function setNA(qid) {
    state.answers[qid] = "No aplica";
    const field = document.querySelector(`[data-qid="${qid}"]`);
    if (field) field.value = "No aplica";
    document.getElementById(`question-${qid}`)?.classList.remove("invalid");
    saveDraft(); updateProgressUI();
  }

  // Global events
  document.addEventListener("click", async event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "closeModalBackdrop" && event.target !== button) return;
    const actions = {
      home: renderHome,
      instructions: showInstructions,
      admin: promptAdmin,
      closeModal,
      closeModalBackdrop: closeModal,
      timerPage: renderTimerPage,
      startTimer,
      pauseTimer,
      resumeTimer,
      finishTimer,
      resetTimer,
      confirmResetTimer,
      beginForm: () => beginForm(false),
      continueDraft: () => beginForm(true),
      beginFormFromTimer: () => beginForm(true),
      goTimerFromModal: () => { closeModal(); renderTimerPage(); },
      newPilot,
      confirmNewPilot,
      nextSection,
      prevSection,
      saveAndExit: () => { saveDraft(true); toast("Borrador guardado.", "success"); renderHome(); },
      reviewSubmit,
      confirmSubmit,
      setNA: () => setNA(Number(button.dataset.qid)),
      goSection: () => goSection(Number(button.dataset.section)),
      confirmAdmin,
      importResponses,
      exportAllJson: () => exportAll("json"),
      exportAllCsv: () => exportAll("csv"),
      exportAllPdf: downloadConsolidatedPdf,
      exportAveragesPdf: downloadAveragesPdf,
      exportAveragesCsv: downloadAveragesCsv,
      viewResponse: () => showResponse(button.dataset.id),
      downloadResponse: () => { const r = getResponses().find(x => x.id === button.dataset.id); if (r) downloadResponse(r, "json"); },
      downloadResponseCsv: () => { const r = getResponses().find(x => x.id === button.dataset.id); if (r) downloadResponse(r, "csv"); },
      downloadResponsePdf: () => { const r = getResponses().find(x => x.id === button.dataset.id); if (r) downloadResponsePdf(r); },
      deleteResponse: () => deleteResponse(button.dataset.id),
      confirmDeleteResponse: () => confirmDeleteResponse(button.dataset.id),
      clearResponses,
      confirmClearResponses,
      downloadSubmittedJson: () => state.submittedResponse && downloadResponse(state.submittedResponse, "json"),
      downloadSubmittedCsv: () => state.submittedResponse && downloadResponse(state.submittedResponse, "csv"),
      downloadSubmittedPdf: () => state.submittedResponse && downloadResponsePdf(state.submittedResponse)
    };
    if (actions[action]) await actions[action]();
  });

  document.addEventListener("input", event => {
    if (event.target.matches("[data-qid]")) handleAnswerInput(event.target);
  });

  document.addEventListener("change", event => {
    if (event.target.matches("[data-qid]")) handleAnswerInput(event.target);
    if (event.target.id === "mobileSectionSelect") goSection(Number(event.target.value));
    if (event.target.id === "importFile") handleImportFiles(event.target.files);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modalRoot.innerHTML) closeModal();
    if (event.key === "Enter" && event.target.id === "adminPin") confirmAdmin();
  });

  window.addEventListener("beforeunload", () => {
    if (state.view === "form") saveDraft(true);
  });

  window.addEventListener("pagehide", () => {
    if (state.view === "form") saveDraft(true);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.view === "form") saveDraft(true);
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js").catch(console.warn));
  }

  async function initApp() {
    await restoreDurableData();
    renderHome();
  }

  initApp();
})();
