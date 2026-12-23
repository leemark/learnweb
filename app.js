import { pathData, studioMissions, workspaceBlueprints, codeStarters, lessonGuides, hints, featureSearchData, placementQuiz, changelog, pathOrder, lessonUrl, pathUrl, totalLessonCount, siteUrl, releaseLabel } from "./curriculum.js";
import { renderPractice } from "./practice.js";

document.querySelectorAll("[data-release-label]").forEach((node) => { node.textContent = releaseLabel; });

const storageKey = "learnweb-progress-v2";
const themeKey = "learnweb-theme-v2";
const notesKey = "learnweb-lesson-notes-v1";
const workspacesKey = "learnweb-studio-workspaces-v1";
const certificateDateKey = "learnweb-certificate-awarded-at-v1";
const lastLessonKey = "learnweb-last-lesson-v1";
const CODE_INPUT_LIMIT = 500_000;
const TEXT_INPUT_LIMIT = 100_000;
const TEXT_RESPONSE_MINIMUM = 30;
const backupStorageKeys = [storageKey, notesKey, workspacesKey, certificateDateKey, lastLessonKey];

// Analytics contract (ANALYTICS-003): only allowlisted, non-private fields may
// ever be sent. Learner notes, code, artifacts, and certificate names must
// never appear in a payload.
const ANALYTICS_ALLOWED = new Set(["path", "lesson", "action", "result"]);

function trackEvent(name, params = {}) {
  try {
    const safe = {};
    for (const [key, value] of Object.entries(params)) {
      if (ANALYTICS_ALLOWED.has(key) && (typeof value === "string" || typeof value === "number" || typeof value === "boolean")) {
        safe[key] = value;
      }
    }
    window.dataLayer?.push({ event: name, ...safe });
  } catch {
    // Analytics must never break the learning experience.
  }
}
const canonicalLessonIdList = Object.entries(pathData).flatMap(([pathId, path]) =>
  path.modules.map((_, index) => `${pathId}-${index + 1}`)
);
const canonicalLessonIds = new Set(canonicalLessonIdList);
const lessonOrder = new Map(canonicalLessonIdList.map((id, index) => [id, index]));
let storageWriteFailed = false;
const storedProgress = readStorage(storageKey, []);
const progress = new Set(normalizeProgress(storedProgress));
const lessonNotes = sanitizeNotes(readStorage(notesKey, {}));
const lessonWorkspaces = sanitizeWorkspaces(readStorage(workspacesKey, {}));
let certificateAwardedAt = readStorage(certificateDateKey, null);
if (!isValidTimestamp(certificateAwardedAt) || progress.size !== canonicalLessonIdList.length) certificateAwardedAt = null;
const storedLastLessonId = readStorage(lastLessonKey, null);
let lastOpenedLessonId = typeof storedLastLessonId === "string" && canonicalLessonIds.has(storedLastLessonId)
  ? storedLastLessonId
  : null;
const pathDialog = document.querySelector("#path-dialog");
const lessonDialog = document.querySelector("#lesson-dialog");
const requestDemo = lessonDialog.querySelector("[data-request-demo]");
const homeIntro = document.querySelector("[data-home-intro]");
const newLearnerIntro = homeIntro?.textContent;
const searchDialog = document.querySelector("#search-dialog");
let pathDialogReturnFocus = null;
let placementDialogReturnFocus = null;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let activeLesson = null;
let lessonQuizResults = [];
let lessonArtifactSubmitted = false;
let noteSaveTimer;
let workspaceSaveTimer;
let workspacePreviewTimer;
let pendingNoteLessonId = null;
let pendingNoteValue = null;
let editorInsertMode = false;

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    markStorageUnavailable();
    return fallback;
  }
}

function snapshotStorage(keys = backupStorageKeys) {
  const snapshot = new Map();
  try {
    keys.forEach((key) => snapshot.set(key, localStorage.getItem(key)));
    return snapshot;
  } catch {
    markStorageUnavailable();
    throw new Error("The backup could not be read because browser storage is unavailable.");
  }
}

function restoreStorageSnapshot(snapshot, keys = [...snapshot.keys()]) {
  const storageSize = (raw) => {
    if (raw === null || raw === undefined) return 0;
    try {
      return new TextEncoder().encode(raw).byteLength;
    } catch {
      return raw.length;
    }
  };
  const entries = [];
  let restoreError = null;
  keys.forEach((key) => {
    try {
      entries.push({ key, current: localStorage.getItem(key), previous: snapshot.get(key) });
    } catch (error) {
      restoreError ||= error;
    }
  });
  // Free quota before restoring larger original values. This remains a
  // targeted rollback: untouched keys are never deleted as a workaround.
  entries.sort((a, b) => {
    const aShrinks = storageSize(a.previous) < storageSize(a.current);
    const bShrinks = storageSize(b.previous) < storageSize(b.current);
    return Number(bShrinks) - Number(aShrinks);
  });
  entries.forEach(({ key, previous }) => {
    try {
      if (previous === null || previous === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, previous);
    } catch (error) {
      restoreError ||= error;
    }
  });
  if (restoreError) markStorageUnavailable();
  return !restoreError;
}

function cloneWorkspaces(source) {
  return Object.fromEntries(Object.entries(source).map(([lessonId, state]) => [lessonId, {
    ...state,
    ...(state.type === "record" ? { responses: [...state.responses] } : {})
  }]));
}

function snapshotMemoryState() {
  return {
    progress: [...progress],
    notes: { ...lessonNotes },
    workspaces: cloneWorkspaces(lessonWorkspaces),
    certificateAwardedAt,
    lastLessonId: lastOpenedLessonId
  };
}

function restoreMemoryState(snapshot) {
  progress.clear();
  snapshot.progress.forEach((id) => progress.add(id));
  replaceObject(lessonNotes, snapshot.notes);
  replaceObject(lessonWorkspaces, cloneWorkspaces(snapshot.workspaces));
  certificateAwardedAt = snapshot.certificateAwardedAt;
  lastOpenedLessonId = snapshot.lastLessonId;
}

function markStorageUnavailable() {
  storageWriteFailed = true;
  document.querySelectorAll("[data-storage-status]").forEach((status) => {
    status.textContent = "Local changes may not persist on this device.";
  });
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    markStorageUnavailable();
    return false;
  }
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isValidTimestamp(value) {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

function normalizeProgress(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id) => canonicalLessonIds.has(id)))].sort((a, b) => lessonOrder.get(a) - lessonOrder.get(b));
}

function lessonParts(lessonId) {
  const match = /^([a-z]+)-([1-9])$/.exec(lessonId);
  if (!match || !canonicalLessonIds.has(lessonId)) return null;
  return { pathId: match[1], index: Number(match[2]) - 1 };
}

function workspaceKind(pathId, index) {
  if (codeStarters[pathId]?.[index]) return "code";
  if (workspaceBlueprints[pathId]?.lenses?.[index]) return "record";
  return null;
}

function normalizeWorkspaceState(lessonId, value) {
  const parts = lessonParts(lessonId);
  if (!parts || !isRecord(value) || value.submitted !== Boolean(value.submitted)) return null;
  const kind = workspaceKind(parts.pathId, parts.index);
  if (value.type !== kind) return null;
  const updatedAt = Number.isFinite(value.updatedAt) ? value.updatedAt : 0;
  if (kind === "code") {
    if (![value.html, value.css, value.js].every((item) => typeof item === "string" && item.length <= 500_000)) return null;
    return { type: "code", html: value.html, css: value.css, js: value.js, submitted: value.submitted, updatedAt };
  }
  if (!Array.isArray(value.responses) || value.responses.length !== 3 || !value.responses.every((item) => typeof item === "string" && item.length <= 100_000)) return null;
  return { type: "record", responses: [...value.responses], submitted: value.submitted, updatedAt };
}

function sanitizeNotes(value) {
  if (!isRecord(value)) return {};
  return Object.fromEntries(Object.entries(value)
    .filter(([lessonId, note]) => canonicalLessonIds.has(lessonId) && typeof note === "string" && note.length <= 100_000));
}

function sanitizeWorkspaces(value) {
  if (!isRecord(value)) return {};
  return Object.fromEntries(Object.entries(value)
    .map(([lessonId, state]) => [lessonId, normalizeWorkspaceState(lessonId, state)])
    .filter(([, state]) => state));
}

function validateBackupPayload(payload) {
  if (!isRecord(payload) || payload.app !== "learnweb") throw new Error("This is not a learn.web backup.");
  const version = payload.version === undefined ? 1 : payload.version;
  if (version !== 1 && version !== 2) throw new Error("This backup version is not supported.");
  const allowedKeys = new Set(["app", "version", "exportedAt", "progress", "notes", "workspaces", "certificateAwardedAt", "lastLessonId"]);
  if (Object.keys(payload).some((key) => !allowedKeys.has(key))) throw new Error("The backup contains unknown fields.");
  if (!Array.isArray(payload.progress) || payload.progress.some((id) => typeof id !== "string" || !canonicalLessonIds.has(id))) {
    throw new Error("The backup contains an unknown lesson ID.");
  }
  if (new Set(payload.progress).size !== payload.progress.length) throw new Error("The backup contains duplicate lesson IDs.");
  const notes = sanitizeNotes(payload.notes);
  if (!isRecord(payload.notes) || Object.keys(notes).length !== Object.keys(payload.notes).length) throw new Error("The backup contains invalid notes.");
  const workspaces = sanitizeWorkspaces(payload.workspaces);
  if (!isRecord(payload.workspaces) || Object.keys(workspaces).length !== Object.keys(payload.workspaces).length) throw new Error("The backup contains invalid workspaces.");
  const certificate = payload.certificateAwardedAt ?? null;
  if (certificate !== null && !isValidTimestamp(certificate)) throw new Error("The certificate timestamp is invalid.");
  if (certificate && payload.progress.length !== canonicalLessonIdList.length) throw new Error("The certificate does not match completion state.");
  const lastLesson = payload.lastLessonId ?? null;
  if (lastLesson !== null && (typeof lastLesson !== "string" || !canonicalLessonIds.has(lastLesson))) {
    throw new Error("The backup contains an unknown last lesson.");
  }
  return {
    progress: normalizeProgress(payload.progress),
    notes,
    workspaces,
    certificateAwardedAt: certificate,
    lastLessonId: lastLesson
  };
}

function replaceObject(target, source) {
  Object.keys(target).forEach((key) => delete target[key]);
  Object.assign(target, source);
}

function flushPendingSaves() {
  clearTimeout(noteSaveTimer);
  clearTimeout(workspaceSaveTimer);
  if (pendingNoteLessonId !== null) {
    lessonNotes[pendingNoteLessonId] = pendingNoteValue;
    pendingNoteLessonId = null;
    pendingNoteValue = null;
  }
  writeStorage(notesKey, lessonNotes);
  writeStorage(workspacesKey, lessonWorkspaces);
  renderStudio();
}

function runTransition(update) {
  if (!document.startViewTransition || reduceMotion.matches) {
    update();
    return;
  }
  document.startViewTransition(update);
}

function setTheme(theme, persist = true) {
  document.documentElement.dataset.theme = theme;
  const light = theme === "paper";
  document.querySelector(".theme-toggle").setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  document.querySelector(".theme-icon").textContent = light ? "◑" : "◐";
  document.querySelector('meta[name="theme-color"]').content = light ? "#f2efe6" : "#0b0b0e";
  if (persist) writeStorage(themeKey, theme);
}

function initializeTheme() {
  const saved = readStorage(themeKey, null);
  if (saved === "paper" || saved === "ink") {
    setTheme(saved, false);
  } else {
    setTheme(matchMedia("(prefers-color-scheme: light)").matches ? "paper" : "ink", false);
  }
}

function updateProgressUI({ persist = true } = {}) {
  const count = progress.size;
  const total = totalLessonCount();
  document.querySelectorAll("[data-completed-count]").forEach((node) => {
    node.textContent = count;
  });
  document.querySelectorAll("[data-completed-total]").forEach((node) => {
    node.textContent = `/${total}`;
  });
  document.querySelectorAll("[data-progress-bar]").forEach((bar) => {
    bar.style.width = `${(count / total) * 100}%`;
  });
  if (persist) writeStorage(storageKey, [...progress]);
}

let navigationState = { type: "home" };

function hashForState(state) {
  if (state.type === "lesson") return `#lesson-${state.pathId}-${state.index + 1}`;
  if (state.type === "path") return `#path-${state.pathId}`;
  return "#paths";
}

function commitNavigation(state, mode) {
  navigationState = state;
  if (!mode) return;
  const hash = hashForState(state);
  if (mode === "replace") history.replaceState(null, "", hash);
  else if (mode === "push") history.pushState(null, "", hash);
}

function navigateFromHash() {
  const lessonMatch = location.hash.match(/^#lesson-([a-z]+)-([1-6])$/);
  if (lessonMatch && pathData[lessonMatch[1]]?.modules[Number(lessonMatch[2]) - 1]) {
    openLesson(lessonMatch[1], Number(lessonMatch[2]) - 1, true);
    return;
  }
  const pathMatch = location.hash.match(/^#path-([a-z]+)$/);
  if (pathMatch && pathData[pathMatch[1]]) {
    if (lessonDialog.open && activeLesson) {
      flushPendingSaves();
      lessonDialog.close();
      activeLesson = null;
    }
    openPath(pathMatch[1], true);
    return;
  }
  if (lessonDialog.open && activeLesson) {
    flushPendingSaves();
    lessonDialog.close();
    activeLesson = null;
  }
  if (pathDialog.open) pathDialog.close();
  navigationState = { type: "home" };
}

addEventListener("popstate", navigateFromHash);

function focusDialogTarget(dialog, selector) {
  const focus = () => {
    const target = dialog.querySelector(selector);
    if (target && dialog.open) target.focus({ preventScroll: true });
  };
  requestAnimationFrame(focus);
  setTimeout(focus, 80);
}

function openPath(pathId, fromHistory = false) {
  const path = pathData[pathId];
  if (!path) return;

  const sidebar = pathDialog.querySelector(".dialog-sidebar");
  sidebar.style.setProperty("--dialog-accent", path.accent);
  pathDialog.querySelector(".dialog-symbol").textContent = path.symbol;
  pathDialog.querySelector(".dialog-label").textContent = path.label;
  pathDialog.querySelector(".dialog-description").textContent = path.description;
  pathDialog.querySelector(".dialog-overline").textContent = `${path.modules.length} studio lessons · project based`;
  pathDialog.querySelector("#path-dialog-title").textContent = path.title;
  pathDialog.querySelector(".dialog-outcome").textContent = path.outcome;

  const list = pathDialog.querySelector(".module-list");
  list.replaceChildren();
  path.modules.forEach(([title, detail, time], index) => {
    const lessonId = `${pathId}-${index + 1}`;
    const item = document.createElement("li");
    item.className = "module-item";

    const status = document.createElement("span");
    status.className = "module-status";
    status.dataset.lessonId = lessonId;
    status.classList.toggle("is-complete", progress.has(lessonId));
    status.setAttribute("aria-label", progress.has(lessonId) ? `${title} completed` : `${title} not completed`);
    status.textContent = progress.has(lessonId) ? "✓" : String(index + 1).padStart(2, "0");

    const copy = document.createElement("div");
    copy.className = "module-copy";
    const strong = document.createElement("strong");
    strong.textContent = title;
    const description = document.createElement("p");
    description.textContent = detail;
    const start = document.createElement("a");
    start.className = "start-lesson";
    start.href = lessonUrl(pathId, index);
    start.textContent = progress.has(lessonId) ? "Review lesson →" : "Start lesson →";
    start.addEventListener("click", (event) => {
      if (!plainActivation(event)) return;
      event.preventDefault();
      openLesson(pathId, index);
    });
    copy.append(strong, description, start);

    const duration = document.createElement("span");
    duration.className = "module-time";
    duration.textContent = time;

    const [mission, proof] = studioMissions[pathId][index];
    const brief = document.createElement("details");
    brief.className = "studio-brief";
    const briefLabel = document.createElement("summary");
    briefLabel.textContent = "Open studio brief";
    const make = document.createElement("p");
    make.append(Object.assign(document.createElement("strong"), { textContent: "Make — " }), mission);
    const verify = document.createElement("p");
    verify.append(Object.assign(document.createElement("strong"), { textContent: "Done when — " }), proof);
    brief.append(briefLabel, make, verify);

    item.append(status, copy, duration, brief);
    list.append(item);
  });

  updateDialogProgress(pathId);
  if (lessonDialog.open && activeLesson) {
    lessonDialog.close();
    activeLesson = null;
  }
  if (!pathDialog.open) pathDialog.showModal();
  focusDialogTarget(pathDialog, ".start-lesson");
  if (fromHistory) commitNavigation({ type: "path", pathId });
  else commitNavigation({ type: "path", pathId }, navigationState.type === "path" ? "replace" : "push");
}

function plainActivation(event) {
  return !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0 || event.defaultPrevented);
}

function appendParagraphs(container, paragraphs) {
  container.replaceChildren();
  paragraphs.forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    container.append(paragraph);
  });
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function applyInputLimit(input, limit, message) {
  if (!input) return;
  input.maxLength = limit;
  const descriptionId = `${input.id || input.dataset.editor || "learnweb-input"}-limit`;
  let description = document.getElementById(descriptionId);
  if (!description) {
    description = makeElement("small", "input-limit", message);
    description.id = descriptionId;
    input.insertAdjacentElement("afterend", description);
  }
  const describedBy = new Set((input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean));
  describedBy.add(descriptionId);
  input.setAttribute("aria-describedby", [...describedBy].join(" "));
}

function matchesStarter(state, starter) {
  return starter && ["html", "css", "js"].every((key) => state[key] === starter[key]);
}

function getWorkspaceState(lessonId, pathId, index) {
  const starter = codeStarters[pathId]?.[index];
  const saved = lessonWorkspaces[lessonId];
  // Opening a lesson saves a starter even when the learner makes no edits.
  // Show the refreshed version only for an exact match. Save it on the first edit.
  if (saved) {
    if (!saved.submitted && !progress.has(lessonId) && matchesStarter(saved, starter?.previous)) {
      return { ...saved, html: starter.html, css: starter.css, js: starter.js };
    }
    return saved;
  }
  if (starter) {
    lessonWorkspaces[lessonId] = {
      type: "code",
      html: starter.html,
      css: starter.css,
      js: starter.js,
      submitted: false,
      updatedAt: Date.now()
    };
  } else {
    lessonWorkspaces[lessonId] = {
      type: "record",
      responses: ["", "", ""],
      submitted: false,
      updatedAt: Date.now()
    };
  }
  writeStorage(workspacesKey, lessonWorkspaces);
  return lessonWorkspaces[lessonId];
}

function persistWorkspace(lessonId, state, immediate = false) {
  state.updatedAt = Date.now();
  lessonWorkspaces[lessonId] = state;
  clearTimeout(workspaceSaveTimer);
  const save = () => {
    const saved = writeStorage(workspacesKey, lessonWorkspaces);
    renderStudio();
    return saved;
  };
  if (immediate) return save();
  workspaceSaveTimer = setTimeout(save, 250);
  return true;
}

function changedEnough(state, starter) {
  let changes = 0;
  for (const key of ["html", "css", "js"]) {
    const before = starter[key];
    const after = state[key];
    changes += Math.abs(before.length - after.length);
    for (let i = 0; changes < 20 && i < Math.min(before.length, after.length); i++) {
      if (before[i] !== after[i]) changes++;
    }
    if (changes >= 20) return true;
  }
  return false;
}

function workspaceChecks(state, pathId, index) {
  if (state.type === "code") {
    const starter = codeStarters[pathId][index];
    const total = state.html.trim().length + state.css.trim().length + state.js.trim().length;
    const edited = changedEnough(state, starter) && (!starter.previous || changedEnough(state, starter.previous));
    return [
      ["HTML contains an element", /<([a-z][\w-]*)\b/i.test(state.html)],
      ["At least 20 characters differ from the starter", edited],
      ["At least 220 characters across all three tabs", total >= 220]
    ];
  }
  return state.responses.map((response, responseIndex) => [
    `Answer ${responseIndex + 1} · ${TEXT_RESPONSE_MINIMUM} characters minimum`,
    response.trim().length >= TEXT_RESPONSE_MINIMUM
  ]);
}

function updateWorkspaceReadiness(mount, state, pathId, index) {
  const checks = workspaceChecks(state, pathId, index);
  const completeCount = checks.filter(([, complete]) => complete).length;
  const ready = completeCount === checks.length;
  const meter = mount.querySelector("[data-workspace-meter]");
  const status = mount.querySelector("[data-workspace-status]");
  const submit = mount.querySelector("[data-submit-workspace]");
  const checklist = mount.querySelector("[data-workspace-checks]");

  meter.style.width = `${(completeCount / checks.length) * 100}%`;
  checklist.replaceChildren(...checks.map(([label, complete]) => {
    const item = makeElement("li", complete ? "is-ready" : "", label);
    item.dataset.complete = String(complete);
    return item;
  }));

  submit.disabled = !ready || state.submitted;
  submit.textContent = state.submitted ? "Exercise submitted ✓" : "Submit exercise";
  status.className = `workspace-state${state.submitted ? " is-submitted" : ready ? " is-ready" : ""}`;
  const message = state.submitted
    ? storageWriteFailed ? "Submitted for this session · storage unavailable" : "Submitted · saved in this browser"
    : ready
      ? "Ready to submit"
      : state.type === "record"
        ? `${completeCount} of ${checks.length} answers ready`
        : `${completeCount} of ${checks.length} checks complete`;
  if (status.textContent !== message) status.textContent = message;

  const lessonId = `${pathId}-${index + 1}`;
  lessonArtifactSubmitted = state.submitted || progress.has(lessonId);
  updateLessonGate();
}

function buildWorkspaceChrome(pathId, index, state) {
  const fragment = document.createDocumentFragment();
  const head = makeElement("div", "workspace-head");
  const titleBlock = makeElement("div");
  const workspaceLabel = state.type === "code" ? "Code workspace" : workspaceBlueprints[pathId].artifact;
  const workspaceTitle = state.type === "code" ? "Edit and preview your code" : "Write your answers";
  titleBlock.append(
    makeElement("p", "workspace-eyebrow", workspaceLabel),
    makeElement("h3", "", workspaceTitle)
  );
  if (lessonGuides[pathId][index].practice) {
    titleBlock.append(makeElement("p", "workspace-instruction", "Use the example or your own project. Submit your three answers below."));
  }
  const stateLabel = makeElement("span", "workspace-state", "");
  stateLabel.dataset.workspaceStatus = "";
  stateLabel.setAttribute("role", "status");
  stateLabel.setAttribute("aria-live", "polite");
  head.append(titleBlock, stateLabel);

  const progressTrack = makeElement("div", "workspace-readiness");
  const progressBar = makeElement("span");
  progressBar.dataset.workspaceMeter = "";
  progressTrack.append(progressBar);

  fragment.append(head, progressTrack);
  return fragment;
}

const previewRunnerUrl = ["localhost", "127.0.0.1"].includes(location.hostname)
  ? `http://${location.hostname}:${Number(location.port || 4173) + 1}/lab-runner.htm`
  : "https://rawcdn.githack.com/leemark/learnweb/484458407cba51578baac9307dd707e25770fa0a/lab-runner.htm";

const PREVIEW_READY_TIMEOUT = 5000;

function createPreviewNonce() {
  const random = globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2);
  return `${Date.now().toString(36)}-${random}`;
}

function previewNavigationUrl(nonce) {
  const separator = previewRunnerUrl.includes("?") ? "&" : "?";
  return `${previewRunnerUrl}${separator}learnwebRun=${encodeURIComponent(nonce)}`;
}

function replacePreviewDocument(frame, url) {
  // Replacing the iframe document keeps repeated runs and stopping the lab out
  // of the browser history while still creating a fresh JS realm each time.
  frame.contentWindow?.location.replace(url);
}

function clearPreviewReadyTimer(frame) {
  clearTimeout(frame._learnwebReadyTimer);
  frame._learnwebReadyTimer = null;
}

function markPreviewReady(frame, nonce) {
  if (frame.dataset.runnerState !== "loading" || frame._learnwebNavigationNonce !== nonce) return;
  clearPreviewReadyTimer(frame);
  frame.dataset.runnerState = "ready";
  const pending = frame._learnwebPendingState;
  frame._learnwebPendingState = null;
  if (pending) frame.contentWindow?.postMessage(pending, "*");
  frame._learnwebOnReady?.();
}

function failPreview(frame, message = "The preview could not load. Check your connection and try again.", nonce = frame._learnwebNavigationNonce) {
  if (frame.dataset.runnerState !== "loading" || frame._learnwebNavigationNonce !== nonce) return;
  clearPreviewReadyTimer(frame);
  frame.dataset.runnerState = "error";
  frame._learnwebPendingState = null;
  frame._learnwebOnError?.(message);
}

function postPreviewState(frame, state, { onReady, onError } = {}) {
  const nonce = createPreviewNonce();
  const message = { learnwebRun: true, learnwebNavigationNonce: nonce, html: state.html, css: state.css, js: state.js };
  frame._learnwebNavigationNonce = nonce;
  frame._learnwebPendingState = message;
  frame._learnwebOnReady = onReady;
  frame._learnwebOnError = onError;
  frame.dataset.runnerState = "loading";
  clearPreviewReadyTimer(frame);
  frame.addEventListener("error", () => failPreview(frame, undefined, nonce), { once: true });
  frame._learnwebReadyTimer = setTimeout(() => failPreview(frame, undefined, nonce), PREVIEW_READY_TIMEOUT);
  // Navigate on every run so learner scripts get a fresh global realm. The
  // nonce also lets the parent reject heartbeats from the document being
  // replaced while this navigation is still settling.
  replacePreviewDocument(frame, previewNavigationUrl(nonce));
}

function clearPreviewState(frame) {
  clearPreviewReadyTimer(frame);
  frame._learnwebPendingState = null;
  frame._learnwebOnReady = null;
  frame._learnwebOnError = null;
  frame._learnwebNavigationNonce = null;
  frame.dataset.runnerState = "stopped";
  try {
    replacePreviewDocument(frame, "about:blank");
  } catch {
    // A detached sandbox has no navigable WindowProxy; removing src leaves it
    // inert without adding a history entry.
    frame.removeAttribute("src");
  }
}

function runCodePreview(frame, state, callbacks) {
  postPreviewState(frame, state, callbacks);
}

addEventListener("message", (event) => {
  // The runner deliberately omits allow-same-origin, so a valid heartbeat has
  // the opaque "null" origin. Bind readiness to the exact iframe window
  // instead of weakening that sandbox to make origin checks possible.
  if (!event.data?.learnwebHeartbeat) return;
  for (const frame of document.querySelectorAll("iframe")) {
    if (event.source === frame.contentWindow) {
      if (event.data.learnwebNavigationNonce !== frame._learnwebNavigationNonce) continue;
      frame._learnwebLastHeartbeat = Date.now();
      markPreviewReady(frame, event.data.learnwebNavigationNonce);
      break;
    }
  }
});

function renderCodeWorkspace(mount, lessonId, pathId, index, state) {
  mount.append(buildWorkspaceChrome(pathId, index, state));

  const lab = makeElement("div", "lesson-code-lab");
  const labBar = makeElement("div", "lesson-code-bar");
  const tabs = makeElement("div", "lesson-code-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Code language");
  const run = makeElement("button", "workspace-mini-action", "Run preview");
  run.dataset.runPreview = "";
  run.type = "button";
  const stop = makeElement("button", "workspace-mini-action", "Stop");
  stop.type = "button";
  stop.setAttribute("aria-label", "Stop the preview");
  const retry = makeElement("button", "workspace-mini-action", "Retry preview");
  retry.type = "button";
  retry.hidden = true;
  retry.setAttribute("aria-label", "Retry loading the preview");
  const auto = makeElement("button", "workspace-mini-action", "Auto-run: off");
  auto.type = "button";
  auto.setAttribute("aria-pressed", "false");
  auto.title = "When on, the preview re-runs as you type; when off, press Run preview.";
  const sizes = makeElement("div", "workspace-preview-sizes");
  sizes.setAttribute("role", "group");
  sizes.setAttribute("aria-label", "Preview width");
  ["Compact", "Wide"].forEach((label, sizeIndex) => {
    const button = makeElement("button", sizeIndex ? "" : "is-active", label);
    button.type = "button";
    button.dataset.workspaceSize = sizeIndex ? "wide" : "compact";
    button.setAttribute("aria-pressed", String(sizeIndex === 0));
    sizes.append(button);
  });
  labBar.append(tabs, auto, sizes, run, stop, retry);

  const stage = makeElement("div", "lesson-code-stage");
  const editorWrap = makeElement("div", "lesson-code-editor");
  const previewWrap = makeElement("div", "lesson-code-preview");
  previewWrap.dataset.previewSize = "compact";
  const frame = document.createElement("iframe");
  frame.title = "Studio task preview";
  // Cross-origin runner (separate port in dev, static CDN in production) with
  // a sandbox that blocks modals. In real browsers the cross-origin frame is
  // process-isolated, so a learner's while(true) cannot freeze the app.
  frame.setAttribute("sandbox", "allow-scripts allow-forms");
  previewWrap.append(frame);

  let autoRun = false;
  let watchdogTimer = null;

  const startWatchdog = () => {
    clearInterval(watchdogTimer);
    frame._learnwebLastHeartbeat = Date.now();
    watchdogTimer = setInterval(() => {
      if (!frame.isConnected) {
        clearInterval(watchdogTimer);
        return;
      }
      if (frame.dataset.runnerState !== "ready") return;
      if (Date.now() - frame._learnwebLastHeartbeat > 2500) {
        clearInterval(watchdogTimer);
        stopPreview("The preview stopped responding, so it was reset.");
      }
    }, 1000);
  };

  const stopPreview = (message) => {
    clearInterval(watchdogTimer);
    clearPreviewState(frame);
    retry.hidden = true;
    if (message) {
      const status = mount.querySelector("[data-workspace-status]");
      if (status) {
        status.className = "workspace-state";
        status.textContent = message;
      }
    }
  };
  frame._learnwebStopPreview = stopPreview;

  ["html", "css", "js"].forEach((language, languageIndex) => {
    const tab = makeElement("button", languageIndex === 0 ? "is-active" : "", language.toUpperCase());
    tab.type = "button";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", String(languageIndex === 0));
    tab.setAttribute("aria-controls", `workspace-panel-${language}`);
    tab.id = `workspace-tab-${language}`;
    tab.tabIndex = languageIndex === 0 ? 0 : -1;
    tab.dataset.workspaceTab = language;
    tabs.append(tab);

    const panel = makeElement("div", "workspace-code-panel");
    panel.setAttribute("role", "tabpanel");
    panel.id = `workspace-panel-${language}`;
    panel.setAttribute("aria-labelledby", tab.id || "");
    panel.hidden = languageIndex !== 0;
    const label = makeElement("label", "sr-only", `${language.toUpperCase()} editor`);
    const textarea = document.createElement("textarea");
    textarea.className = `workspace-code-input${languageIndex === 0 ? " is-active" : ""}`;
    textarea.dataset.workspaceEditor = language;
    textarea.id = `workspace-editor-${language}`;
    label.htmlFor = textarea.id;
    textarea.spellcheck = false;
    textarea.maxLength = CODE_INPUT_LIMIT;
    const limit = makeElement("small", "workspace-input-limit", "Maximum 500,000 characters.");
    limit.id = `${textarea.id}-limit`;
    textarea.setAttribute("aria-describedby", limit.id);
    textarea.value = state[language];
    textarea.addEventListener("input", () => {
      state[language] = textarea.value;
      state.submitted = false;
      persistWorkspace(lessonId, state);
      clearTimeout(workspacePreviewTimer);
      if (autoRun) {
        workspacePreviewTimer = setTimeout(runPreview, 450);
      }
      updateWorkspaceReadiness(mount, state, pathId, index);
    });
    panel.append(label, textarea, limit);
    editorWrap.append(panel);
  });

  const selectTab = bindTablist(tabs, (tab) => {
    const selected = tab.dataset.workspaceTab;
    tabs.querySelectorAll("button").forEach((button) => {
      button.classList.toggle("is-active", button === tab);
    });
    editorWrap.querySelectorAll("[data-workspace-editor]").forEach((editor) => {
      const active = editor.dataset.workspaceEditor === selected;
      editor.classList.toggle("is-active", active);
      editor.closest(".workspace-code-panel").hidden = !active;
    });
  });
  const edit = lessonGuides[pathId][index].edit;
  if (edit) {
    const [language, instruction, result] = edit;
    const start = makeElement("div", "workspace-first-edit");
    const jump = makeElement("button", "", `Edit ${language.toUpperCase()}`);
    jump.type = "button";
    jump.addEventListener("click", () => {
      selectTab(tabs.querySelector(`[data-workspace-tab="${language}"]`));
      editorWrap.querySelector(`[data-workspace-editor="${language}"]`).focus();
    });
    const copy = makeElement("div");
    copy.append(makeElement("p", "", instruction), makeElement("p", "", result));
    const snippet = lessonGuides[pathId][index].example;
    if (snippet) {
      const example = makeElement("details", "workspace-example");
      const bar = makeElement("div", "lesson-example-bar");
      const copyButton = makeElement("button", "", "Copy");
      copyButton.type = "button";
      copyButton.title = "Copy example code";
      copyButton.setAttribute("aria-live", "polite");
      copyButton.addEventListener("click", () => copyExample(copyButton, snippet));
      bar.append(makeElement("span", "", language.toUpperCase()), copyButton);
      const pre = makeElement("pre");
      pre.append(makeElement("code", "", snippet));
      example.append(makeElement("summary", "", "Show example code"), bar, pre);
      copy.append(example);
    }
    start.append(jump, copy);
    if (matchesStarter(state, codeStarters[pathId][index])) {
      lab.append(start);
    } else {
      const review = makeElement("details", "workspace-starter");
      review.append(makeElement("summary", "", "Review the starter instructions"), start);
      lab.append(review);
    }
  }
  sizes.addEventListener("click", (event) => {
    const button = event.target.closest("[data-workspace-size]");
    if (!button) return;
    sizes.querySelectorAll("button").forEach((item) => {
      item.classList.toggle("is-active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    previewWrap.dataset.previewSize = button.dataset.workspaceSize;
  });
  const runPreview = () => {
    retry.hidden = true;
    runCodePreview(frame, state, {
      onReady: () => {
        retry.hidden = true;
        startWatchdog();
      },
      onError: (message) => {
        clearInterval(watchdogTimer);
        retry.hidden = false;
        const status = mount.querySelector("[data-workspace-status]");
        if (status) {
          status.className = "workspace-state is-error";
          status.textContent = `${message} Retry preview.`;
        }
      }
    });
  };

  run.addEventListener("click", runPreview);
  stop.addEventListener("click", () => stopPreview("Preview stopped."));
  retry.addEventListener("click", runPreview);
  auto.addEventListener("click", () => {
    autoRun = !autoRun;
    auto.setAttribute("aria-pressed", String(autoRun));
    auto.textContent = autoRun ? "Auto-run: on" : "Auto-run: off";
    if (autoRun) runPreview();
  });

  stage.append(editorWrap, previewWrap);
  lab.append(labBar, stage);
  mount.append(lab);
  runPreview();
}

function renderRecordWorkspace(mount, lessonId, pathId, index, state) {
  mount.append(buildWorkspaceChrome(pathId, index, state));
  const blueprint = workspaceBlueprints[pathId];
  const prompts = blueprint.lenses[index];
  const form = makeElement("div", "workspace-record");

  state.responses.forEach((response, responseIndex) => {
    const field = makeElement("label", "workspace-field");
    const number = makeElement("span", "workspace-field-number", String(responseIndex + 1).padStart(2, "0"));
    const copy = makeElement("span", "workspace-field-copy");
    copy.append(
      makeElement("strong", "", prompts[responseIndex * 2]),
      makeElement("small", "", prompts[responseIndex * 2 + 1])
    );
    const textarea = document.createElement("textarea");
    textarea.rows = 6;
    textarea.maxLength = TEXT_INPUT_LIMIT;
    const limit = makeElement("small", "workspace-input-limit");
    limit.id = `workspace-record-${lessonId}-${responseIndex}-limit`;
    copy.id = `workspace-record-${lessonId}-${responseIndex}-prompt`;
    textarea.setAttribute("aria-labelledby", copy.id);
    textarea.setAttribute("aria-describedby", limit.id);
    const max = TEXT_INPUT_LIMIT.toLocaleString("en-US");
    const updateFeedback = (value) => {
      const remaining = TEXT_RESPONSE_MINIMUM - value.trim().length;
      const message = !value ? `At least ${TEXT_RESPONSE_MINIMUM} characters`
        : remaining > 0 ? `${remaining} more character${remaining === 1 ? "" : "s"} needed`
        : "Minimum met";
      limit.textContent = `${message} · ${max} max`;
      limit.classList.toggle("is-ready", remaining <= 0);
    };
    textarea.placeholder = "Write your answer here…";
    textarea.value = response;
    updateFeedback(response);
    textarea.addEventListener("input", () => {
      state.responses[responseIndex] = textarea.value;
      state.submitted = false;
      persistWorkspace(lessonId, state);
      updateFeedback(textarea.value);
      updateWorkspaceReadiness(mount, state, pathId, index);
    });
    field.append(number, copy, textarea, limit);
    form.append(field);
  });
  mount.append(form);
}

function exportWorkspaceArtifact(lessonId, pathId, index, state) {
  const title = pathData[pathId].modules[index][0];
  let contents;
  let extension;
  let mime;
  if (state.type === "code") {
    const safeCss = state.css.replace(/<\/style/gi, "<\\/style");
    const safeJs = state.js.replace(/<\/script/gi, "<\\/script");
    contents = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><style>${safeCss}</style></head><body>${state.html}<script>${safeJs}<\/script></body></html>`;
    extension = "html";
    mime = "text/html";
  } else {
    const prompts = workspaceBlueprints[pathId].lenses[index];
    contents = `# ${title}\n\n**Studio task:** ${studioMissions[pathId][index][0]}\n\n${state.responses.map((response, responseIndex) =>
      `## ${prompts[responseIndex * 2]}\n\n${response || "_Not answered_"}`
    ).join("\n\n")}\n\n## Definition of done\n\n${studioMissions[pathId][index][1]}\n`;
    extension = "md";
    mime = "text/markdown";
  }
  const blob = new Blob([contents], { type: `${mime};charset=utf-8` });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${lessonId}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}.${extension}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function renderWorkspaceFooter(mount, lessonId, pathId, index, state) {
  const review = makeElement("div", "workspace-review");
  const checklist = document.createElement("ul");
  checklist.className = "workspace-checks";
  checklist.dataset.workspaceChecks = "";

  const actions = makeElement("div", "workspace-actions");
  const reset = makeElement("button", "button button-ghost", "Reset workspace");
  const download = makeElement("button", "button button-ghost", state.type === "code" ? "Export HTML" : "Export answers");
  const submit = makeElement("button", "button button-primary", "Submit exercise");
  [reset, download, submit].forEach((button) => { button.type = "button"; });
  submit.dataset.submitWorkspace = "";

  const hintText = hints[pathId]?.[index];
  if (hintText) {
    const hint = document.createElement("details");
    hint.className = "workspace-hint";
    const summary = document.createElement("summary");
    summary.textContent = "Need a hint?";
    hint.append(summary, Object.assign(document.createElement("p"), { textContent: hintText }));
    actions.append(hint);
  }

  actions.append(reset, download, submit);
  review.append(checklist, actions);
  mount.append(review);

  reset.addEventListener("click", () => {
    if (!confirm("Reset this workspace? Your current draft for this lesson will be replaced.")) return;
    delete lessonWorkspaces[lessonId];
    writeStorage(workspacesKey, lessonWorkspaces);
    renderStudioWorkspace(pathId, index);
  });
  download.addEventListener("click", () => exportWorkspaceArtifact(lessonId, pathId, index, state));
  submit.addEventListener("click", () => {
    if (!workspaceChecks(state, pathId, index).every(([, complete]) => complete)) return;
    state.submitted = true;
    persistWorkspace(lessonId, state, true);
    lessonArtifactSubmitted = true;
    updateWorkspaceReadiness(mount, state, pathId, index);
    mount.querySelector("[data-workspace-status]").focus?.();
  });
}

function renderStudioWorkspace(pathId, index) {
  const lessonId = `${pathId}-${index + 1}`;
  const mount = lessonDialog.querySelector("[data-workspace]");
  const state = getWorkspaceState(lessonId, pathId, index);
  mount.querySelectorAll("iframe").forEach((frame) => frame._learnwebStopPreview?.());
  mount.replaceChildren();
  if (state.type === "code") renderCodeWorkspace(mount, lessonId, pathId, index, state);
  else renderRecordWorkspace(mount, lessonId, pathId, index, state);
  renderWorkspaceFooter(mount, lessonId, pathId, index, state);
  updateWorkspaceReadiness(mount, state, pathId, index);
}

function openLesson(pathId, index, fromHistory = false) {
  const path = pathData[pathId];
  const guide = lessonGuides[pathId]?.[index];
  const module = path?.modules[index];
  if (!path || !guide || !module) return;

  const previousLessonId = activeLesson ? `${activeLesson.pathId}-${activeLesson.index + 1}` : null;
  const lessonChanged = previousLessonId !== `${pathId}-${index + 1}`;
  activeLesson = { pathId, index };
  flushPendingSaves();
  const lessonId = `${pathId}-${index + 1}`;
  lastOpenedLessonId = lessonId;
  writeStorage(lastLessonKey, lastOpenedLessonId);
  renderHomePrimaryAction();
  const isComplete = progress.has(lessonId);
  lessonQuizResults = guide.quiz.map(() => isComplete);
  lessonArtifactSubmitted = isComplete;

  if (pathDialog.open) pathDialog.close();
  lessonDialog.style.setProperty("--lesson-accent", path.accent);
  lessonDialog.querySelector(".lesson-path-label").textContent = path.title;
  lessonDialog.querySelector(".lesson-position").textContent = `Lesson ${index + 1} of ${path.modules.length}`;
  lessonDialog.querySelector(".lesson-header-progress .meter span").style.width = `${((index + 1) / path.modules.length) * 100}%`;
  lessonDialog.querySelector(".lesson-kicker").textContent = `${path.label} / ${String(index + 1).padStart(2, "0")}`;
  lessonDialog.querySelector("#lesson-title").textContent = module[0];
  lessonDialog.querySelector(".lesson-dek").textContent = module[1];
  lessonDialog.querySelector(".lesson-time").textContent = module[2];
  const format = lessonDialog.querySelector(".lesson-format");
  if (format) format.textContent = codeStarters[pathId]?.[index] ? "Code editor" : "Written";
  lessonDialog.querySelector(".lesson-state").textContent = isComplete ? "Complete" : "In progress";

  const objectives = lessonDialog.querySelector(".lesson-objective-list");
  objectives.replaceChildren();
  guide.objectives.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    objectives.append(item);
  });

  lessonDialog.querySelector("#chapter-one-title").textContent = guide.understand[0];
  appendParagraphs(lessonDialog.querySelector(".chapter-one-copy"), guide.understand[1]);
  lessonDialog.querySelector(".lesson-principle").textContent = guide.principle;
  lessonDialog.querySelector("#chapter-two-title").textContent = guide.apply[0];
  appendParagraphs(lessonDialog.querySelector(".chapter-two-copy"), guide.apply[1]);

  const example = lessonDialog.querySelector(".lesson-example");
  example.hidden = !guide.example;
  example.querySelector("code").textContent = guide.example || "";

  const [mission, proof] = studioMissions[pathId][index];
  lessonDialog.querySelector(".practice-mission").textContent = mission;
  lessonDialog.querySelector(".practice-proof").textContent = proof;
  const steps = lessonDialog.querySelector(".practice-steps");
  if (requestDemo) requestDemo.hidden = !guide.requestDemo;
  steps.replaceChildren();
  guide.steps.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    steps.append(item);
  });
  const saved = lessonWorkspaces[lessonId];
  const returning = saved?.submitted || workspaceHasDraft(lessonId, saved);
  renderPractice(lessonDialog.querySelector(".lesson-practice"), guide, steps, lessonId, returning);

  renderStudioWorkspace(pathId, index);

  const note = lessonDialog.querySelector("#lesson-note");
  note.value = lessonNotes[lessonId] || "";
  lessonDialog.querySelector(".note-status").textContent = note.value ? "Saved locally" : "Ready";

  renderQuiz(guide.quiz, lessonId);
  renderLessonRail(pathId, index);
  renderLessonPager(pathId, index);
  updateLessonGate();

  if (!lessonDialog.open) lessonDialog.showModal();
  lessonDialog.querySelector(".lesson-reader").scrollTop = 0;
  if (lessonChanged) {
    requestAnimationFrame(() => lessonDialog.querySelector("#lesson-title")?.focus({ preventScroll: true }));
  }
  if (fromHistory) commitNavigation({ type: "lesson", pathId, index });
  else commitNavigation({ type: "lesson", pathId, index }, "push");
}

function renderQuiz(quiz, lessonId) {
  const container = lessonDialog.querySelector("[data-quiz-groups]");
  container.replaceChildren();
  quiz.forEach((question, questionIndex) => {
    const [questionText, options, , explanation] = question;
    const group = document.createElement("fieldset");
    group.className = "quiz-group";
    const legend = document.createElement("legend");
    legend.textContent = questionText;
    group.append(legend);

    const fieldset = document.createElement("div");
    fieldset.className = "quiz-options";
    options.forEach((text, index) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `quiz-${lessonId}-${questionIndex}`;
      input.value = String(index);
      input.checked = lessonQuizResults[questionIndex] && index === question[2];
      const marker = document.createElement("span");
      marker.textContent = String.fromCharCode(65 + index);
      const copy = document.createElement("strong");
      copy.textContent = text;
      label.append(input, marker, copy);
      fieldset.append(label);
    });
    group.append(fieldset);

    const feedback = document.createElement("p");
    feedback.className = "quiz-feedback";
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    if (lessonQuizResults[questionIndex]) {
      feedback.classList.add("is-correct");
      feedback.textContent = `Correct — ${explanation}`;
    }
    group.append(feedback);
    container.append(group);
  });
}

function renderLessonRail(pathId, activeIndex) {
  const list = lessonDialog.querySelector(".lesson-rail-list");
  list.replaceChildren();
  pathData[pathId].modules.forEach(([title], index) => {
    const lessonId = `${pathId}-${index + 1}`;
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = index === activeIndex ? "is-active" : "";
    button.setAttribute("aria-current", index === activeIndex ? "step" : "false");
    const number = document.createElement("span");
    number.textContent = progress.has(lessonId) ? "✓" : String(index + 1).padStart(2, "0");
    const text = document.createElement("strong");
    text.textContent = title;
    button.append(number, text);
    button.addEventListener("click", () => openLesson(pathId, index));
    item.append(button);
    list.append(item);
  });
}

function renderLessonPager(pathId, index) {
  const modules = pathData[pathId].modules;
  const previous = lessonDialog.querySelector(".lesson-prev");
  const next = lessonDialog.querySelector(".lesson-next");
  previous.hidden = index === 0;
  next.hidden = index === modules.length - 1;
  previous.querySelector("strong").textContent = index > 0 ? modules[index - 1][0] : "";
  next.querySelector("strong").textContent = index < modules.length - 1 ? modules[index + 1][0] : "";
}

function updateLessonCompletionUI(complete, quizPassed) {
  const artifact = lessonDialog.querySelector("[data-completion-artifact]");
  const quiz = lessonDialog.querySelector("[data-completion-quiz]");
  if (artifact) {
    artifact.textContent = lessonArtifactSubmitted ? "Exercise submitted" : "Exercise needed";
    artifact.classList.toggle("is-ready", lessonArtifactSubmitted);
  }
  if (quiz) {
    quiz.textContent = quizPassed ? "Knowledge check passed" : "Knowledge check needed";
    quiz.classList.toggle("is-ready", quizPassed);
  }

  const feedback = lessonDialog.querySelector("[data-completion-feedback]");
  const nextAction = lessonDialog.querySelector("[data-next-lesson-action]");
  const returnAction = lessonDialog.querySelector("[data-return-path-action]");
  if (feedback) {
    feedback.hidden = !complete;
    if (complete && !feedback.textContent) feedback.textContent = "Lesson complete — nice work.";
  }
  if (nextAction) nextAction.hidden = true;
  if (returnAction) returnAction.hidden = true;
  if (!complete || !activeLesson) return;

  const { pathId, index } = activeLesson;
  const modules = pathData[pathId].modules;
  const nextIndex = modules.findIndex((_, moduleIndex) => !progress.has(`${pathId}-${moduleIndex + 1}`));
  if (nextIndex >= 0 && nextAction) {
    nextAction.hidden = false;
    nextAction.href = lessonUrl(pathId, nextIndex);
    nextAction.replaceChildren(document.createTextNode(`Next lesson: ${modules[nextIndex][0]} `), Object.assign(document.createElement("span"), { textContent: "→", ariaHidden: "true" }));
  } else if (returnAction) {
    returnAction.hidden = false;
    returnAction.textContent = "Return to path →";
  }
}

function updateLessonGate() {
  if (!activeLesson) return;
  const lessonId = `${activeLesson.pathId}-${activeLesson.index + 1}`;
  const complete = progress.has(lessonId);
  const quizPassed = lessonQuizResults.length > 0 && lessonQuizResults.every(Boolean);
  const button = lessonDialog.querySelector(".complete-lesson");
  button.disabled = !(quizPassed && lessonArtifactSubmitted) || complete;
  const label = document.createTextNode(complete ? "Lesson complete " : "Complete lesson ");
  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "✓";
  button.replaceChildren(label, icon);
  lessonDialog.querySelector(".lesson-state").textContent = complete ? "Complete" : "In progress";
  updateLessonCompletionUI(complete, quizPassed);
}

function checkLessonAnswer() {
  if (!activeLesson) return;
  const guide = lessonGuides[activeLesson.pathId][activeLesson.index];
  const groups = lessonDialog.querySelectorAll(".quiz-group");
  let firstUnanswered = null;
  lessonQuizResults = guide.quiz.map((question, questionIndex) => {
    const selected = groups[questionIndex]?.querySelector("input:checked");
    const feedback = groups[questionIndex]?.querySelector(".quiz-feedback");
    if (!selected || !feedback) {
      if (!firstUnanswered) firstUnanswered = groups[questionIndex]?.querySelector("input");
      if (feedback) {
        feedback.className = "quiz-feedback is-incomplete";
        feedback.textContent = "Choose an answer to check this question.";
      }
      return false;
    }
    const correct = Number(selected.value) === question[2];
    feedback.className = `quiz-feedback ${correct ? "is-correct" : "is-incorrect"}`;
    const hint = guide.requestDemo ? "Revisit the principle above, then try again." : `${question[3]} Try again.`;
    feedback.textContent = correct ? `Correct — ${question[3]}` : `Not quite. ${hint}`;
    return correct;
  });
  updateLessonGate();
  if (firstUnanswered) requestAnimationFrame(() => firstUnanswered.focus({ preventScroll: false }));
}

function completeActiveLesson() {
  if (!activeLesson || !lessonQuizResults.every(Boolean) || !lessonArtifactSubmitted) return;
  const lessonId = `${activeLesson.pathId}-${activeLesson.index + 1}`;
  progress.add(lessonId);
  trackEvent("lesson_complete", { path: activeLesson.pathId, lesson: lessonId });
  updateProgressUI();
  if (progress.size === canonicalLessonIdList.length && !certificateAwardedAt) {
    const awardedAt = new Date().toISOString();
    if (writeStorage(certificateDateKey, awardedAt)) certificateAwardedAt = awardedAt;
  }
  renderStudio();
  renderLessonRail(activeLesson.pathId, activeLesson.index);
  updateLessonGate();
  const feedback = lessonDialog.querySelector("[data-completion-feedback]");
  if (feedback) feedback.textContent = "Lesson complete — nice work.";
  scrollLessonContent(lessonDialog.querySelector(".lesson-finish"));
}

function returnToPath() {
  if (!activeLesson) return;
  const { pathId } = activeLesson;
  flushPendingSaves();
  lessonDialog.close();
  activeLesson = null;
  commitNavigation({ type: "path", pathId }, "replace");
  openPath(pathId, true);
}

function closeLesson() {
  if (!activeLesson) return;
  const { pathId } = activeLesson;
  flushPendingSaves();
  lessonDialog.close();
  activeLesson = null;
  commitNavigation({ type: "path", pathId }, "replace");
  openPath(pathId, true);
}

function moveLesson(offset) {
  if (!activeLesson) return;
  const nextIndex = activeLesson.index + offset;
  if (nextIndex >= 0 && nextIndex < pathData[activeLesson.pathId].modules.length) {
    openLesson(activeLesson.pathId, nextIndex);
  }
}

function scrollLessonContent(target) {
  const reader = lessonDialog.querySelector(".lesson-reader");
  const nav = lessonDialog.querySelector(".lesson-section-nav");
  if (!target || !reader) return;
  // Scroll only the reading pane; scrolling every ancestor can hide the close controls.
  const top = reader.scrollTop + target.getBoundingClientRect().top - reader.getBoundingClientRect().top - (nav?.offsetHeight || 0) - 12;
  reader.scrollTo({ top: Math.max(0, top), behavior: reduceMotion.matches ? "instant" : "smooth" });
}

function focusLessonSection(section) {
  const selectors = {
    read: "#lesson-title",
    build: "#practice-title",
    check: "#check-title",
    notes: "#lesson-notes-title"
  };
  const heading = lessonDialog.querySelector(selectors[section]);
  if (!heading) return;
  scrollLessonContent(heading.closest("section, .lesson-hero"));
  requestAnimationFrame(() => heading.focus({ preventScroll: true }));
}

function updateDialogProgress(pathId) {
  const complete = [...progress].filter((id) => id.startsWith(`${pathId}-`)).length;
  pathDialog.querySelector(".dialog-complete-count").textContent = complete;
  pathDialog.querySelector(".dialog-progress .meter span").style.width = `${(complete / 6) * 100}%`;
}

function closePath(updateHash = true) {
  pathDialog.close();
  if (updateHash && navigationState.type === "path") commitNavigation({ type: "home" }, "replace");
  const target = pathDialogReturnFocus;
  if (target?.isConnected) setTimeout(() => target.focus({ preventScroll: true }), 0);
}

const searchSynonyms = {
  foundations: "beginner on-ramp first page html css javascript",
  platform: "web platform html css javascript browser APIs",
  ux: "product design research information architecture IA usability",
  accessibility: "a11y WCAG ARIA inclusive design assistive technology",
  search: "SEO GEO generative search discovery information quality",
  ai: "artificial intelligence agents RAG evals safety context tools"
};

function searchText(values) {
  return values.flat(Infinity).filter((value) => typeof value === "string").join(" ");
}

function normalizeSearchText(value) {
  return String(value || "")
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}

function lessonSearchText(pathId, index) {
  const guide = lessonGuides[pathId]?.[index];
  const mission = studioMissions[pathId]?.[index] || [];
  if (!guide) return "";
  return searchText([
    guide.objectives,
    guide.understand,
    guide.principle,
    guide.apply,
    guide.practice?.title,
    guide.practice?.facts,
    guide.edit,
    guide.extend,
    guide.steps,
    guide.quiz?.map(([question]) => question),
    mission
  ]);
}

function buildSearchIndex() {
  const entries = [];
  Object.entries(pathData).forEach(([pathId, path]) => {
    entries.push({
      title: path.title,
      type: "Path",
      detail: path.description,
      body: searchText([path.label, path.description, path.outcome, searchSynonyms[pathId]]),
      action: () => openPath(pathId)
    });
    path.modules.forEach(([title, detail], index) => {
      entries.push({
        title,
        type: `${path.title} · lesson`,
        detail,
        body: lessonSearchText(pathId, index),
        action: () => openLesson(pathId, index)
      });
    });
  });
  featureSearchData.forEach(([title, type, detail, target]) => {
    entries.push({
      title,
      type,
      detail,
      body: searchText([type, detail]),
      action: () => {
        searchDialog.close();
        if (target === "placement") {
          openPlacement();
        } else if (target === "changelog") {
          openChangelog();
        } else if (target === "about") {
          openAbout();
        } else {
          document.querySelector(target)?.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
        }
      }
    });
  });
  return entries;
}

const searchIndex = buildSearchIndex();

function searchScore(item, query) {
  const normalizedQuery = normalizeSearchText(query);
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  if (!tokens.length) return 0;
  const title = normalizeSearchText(item.title);
  const detail = normalizeSearchText(item.detail);
  const body = normalizeSearchText(item.body);
  let score = 0;
  for (const token of tokens) {
    if (title.includes(token)) score += 300;
    else if (detail.includes(token)) score += 100;
    else if (body.includes(token)) score += 25;
    else return -1;
  }
  if (title.includes(normalizedQuery)) score += 120;
  else if (detail.includes(normalizedQuery)) score += 45;
  return score - (title.length / 1000);
}

function renderSearchResults(query = "") {
  const results = document.querySelector(".search-results");
  const normalized = normalizeSearchText(query);
  const matches = normalized
    ? searchIndex
      .map((item, index) => ({ item, score: searchScore(item, normalized), index }))
      .filter(({ score }) => score >= 0)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .map(({ item }) => item)
    : searchIndex.filter((item) => item.type === "Path");
  const count = document.querySelector(".search-count");

  results.replaceChildren();
  if (!matches.length) {
    count.textContent = `No results for “${query.trim()}”.`;
    const empty = document.createElement("p");
    empty.className = "empty-search";
    empty.textContent = "Try a shorter phrase, a concrete topic, or start with a path below.";
    const suggestions = document.createElement("div");
    suggestions.className = "empty-search-suggestions";
    searchIndex.filter((item) => item.type === "Path").forEach((item) => {
      const suggestion = document.createElement("button");
      suggestion.type = "button";
      suggestion.className = "button button-ghost";
      suggestion.textContent = item.title;
      suggestion.addEventListener("click", () => {
        searchDialog.close();
        item.action();
      });
      suggestions.append(suggestion);
    });
    results.append(empty, suggestions);
    return;
  }
  count.textContent = normalized
    ? `${matches.length} result${matches.length === 1 ? "" : "s"}.`
    : `${matches.length} paths to explore.`;

  const template = document.querySelector("#search-result-template");
  matches.forEach((item) => {
    const fragment = template.content.cloneNode(true);
    const button = fragment.querySelector(".search-result");
    fragment.querySelector(".result-type").textContent = item.type;
    fragment.querySelector(".result-title").textContent = item.title;
    fragment.querySelector(".result-detail").textContent = item.detail;
    button.addEventListener("click", () => {
      searchDialog.close();
      item.action();
    });
    results.append(fragment);
  });

  applySearchHighlight(normalized);
}

function applySearchHighlight(query) {
  if (!CSS.highlights) return;
  CSS.highlights.delete("search-hit");
  const tokens = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return;

  const ranges = [];
  document.querySelectorAll(".result-title, .result-detail").forEach((element) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.textContent.toLocaleLowerCase();
      tokens.forEach((token) => {
        let start = text.indexOf(token);
        while (start !== -1) {
          const range = new Range();
          range.setStart(node, start);
          range.setEnd(node, start + token.length);
          ranges.push(range);
          start = text.indexOf(token, start + token.length);
        }
      });
    }
  });
  if (ranges.length) CSS.highlights.set("search-hit", new Highlight(...ranges));
}

function openSearch() {
  if (!searchDialog.open) searchDialog.showModal();
  const input = document.querySelector("#site-search");
  renderSearchResults(input.value);
  requestAnimationFrame(() => input.focus());
}

function initializeCapabilities() {
  const tests = [
    ["startViewTransition" in document, "View transitions"],
    [CSS.supports("anchor-name: --learnweb") && CSS.supports("position-anchor: --learnweb") && CSS.supports("position-area: block-start"), "Anchor position"],
    ["highlights" in CSS, "CSS highlights"],
    ["navigation" in window, "Navigation API"]
  ];
  document.querySelectorAll("[data-capabilities] div").forEach((row, index) => {
    const [supported, label] = tests[index];
    const output = row.querySelector("strong");
    row.querySelector("span").textContent = label;
    output.textContent = supported ? "ready" : "fallback";
    output.dataset.supported = String(supported);
  });
}

const starterCode = {};
let playgroundStatusTimer;

function setEditorMode(enabled) {
  editorInsertMode = enabled;
  document.querySelectorAll("[data-editor-mode]").forEach((button) => {
    button.setAttribute("aria-pressed", String(enabled));
    button.textContent = enabled ? "Tab: spaces (Esc exits)" : "Tab: navigate";
  });
}

function initializePlayground() {
  document.querySelectorAll("[data-editor]").forEach((editor) => {
    starterCode[editor.dataset.editor] = editor.value;
    applyInputLimit(editor, CODE_INPUT_LIMIT, "Maximum 500,000 characters.");
    editor.addEventListener("keydown", (event) => {
      if (event.key === "Tab" && editorInsertMode) {
        event.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.setRangeText("  ", start, end, "end");
      }
      if (event.key === "Escape" && editorInsertMode) {
        setEditorMode(false);
        event.stopPropagation();
      }
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") runCode();
    });
  });
  document.querySelectorAll("[data-editor-mode]").forEach((button) => {
    button.addEventListener("click", () => setEditorMode(button.getAttribute("aria-pressed") !== "true"));
  });
  const retry = makeElement("button", "button button-ghost retry-code", "Retry preview");
  retry.type = "button";
  retry.hidden = true;
  retry.addEventListener("click", runCode);
  document.querySelector(".editor-actions")?.append(retry);
  const frame = document.querySelector(".lab-frame");
  if (frame) frame.dataset.runnerState = "idle";
  setEditorMode(false);
}

function runCode() {
  const html = document.querySelector('[data-editor="html"]').value;
  const css = document.querySelector('[data-editor="css"]').value;
  const js = document.querySelector('[data-editor="js"]').value;
  const frame = document.querySelector(".lab-frame");
  const status = document.querySelector(".run-status");
  const retry = document.querySelector(".retry-code");
  clearTimeout(playgroundStatusTimer);
  if (retry) retry.hidden = true;
  status.textContent = "Loading preview…";
  postPreviewState(frame, { html, css, js }, {
    onReady: () => {
      if (retry) retry.hidden = true;
      status.textContent = "Rendered";
      playgroundStatusTimer = setTimeout(() => { status.textContent = "Ready"; }, 1200);
    },
    onError: (message) => {
      if (retry) retry.hidden = false;
      status.textContent = `${message} Retry preview.`;
    }
  });
}

function stopCode() {
  clearPreviewState(document.querySelector(".lab-frame"));
  clearTimeout(playgroundStatusTimer);
  const retry = document.querySelector(".retry-code");
  if (retry) retry.hidden = true;
  document.querySelector(".run-status").textContent = "Stopped";
}

function resetCode() {
  Object.entries(starterCode).forEach(([name, value]) => {
    document.querySelector(`[data-editor="${name}"]`).value = value;
  });
  runCode();
}

function initializeNavigationState() {
  if (location.hash && location.hash !== "#paths") {
    navigateFromHash();
  }
}

document.querySelector(".theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "ink" ? "paper" : "ink";
  runTransition(() => setTheme(next));
});

document.querySelectorAll("[data-open-path]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!plainActivation(event)) return;
    event.preventDefault();
    pathDialogReturnFocus = link;
    openPath(link.dataset.openPath);
  });
});
document.querySelector("[data-home-primary]")?.addEventListener("click", (event) => {
  if (!plainActivation(event)) return;
  const target = event.currentTarget;
  const pathId = target.dataset.homePath;
  const index = Number(target.dataset.homeIndex);
  if (!pathData[pathId]?.modules[index]) return;
  event.preventDefault();
  openLesson(pathId, index);
});

pathDialog.querySelector(".dialog-close").addEventListener("click", closePath);
["changelog-dialog", "certificate-dialog", "about-dialog"].forEach((id) => {
  document.querySelector(`#${id} .dialog-close`)?.addEventListener("click", () => document.querySelector(`#${id}`).close());
});
pathDialog.addEventListener("click", (event) => {
  if (event.target === pathDialog) closePath();
});
pathDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePath();
});

document.querySelector(".lesson-back").addEventListener("click", returnToPath);
document.querySelector(".lesson-close").addEventListener("click", closeLesson);
applyInputLimit(document.querySelector("#lesson-note"), TEXT_INPUT_LIMIT, "Maximum 100,000 characters.");
lessonDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  returnToPath();
});
lessonDialog.addEventListener("close", () => {
  if (!lessonDialog.open) {
    lessonDialog.querySelectorAll("iframe").forEach((frame) => frame._learnwebStopPreview?.());
  }
});
requestDemo?.querySelector("button").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  if (button.getAttribute("aria-disabled") === "true") return;
  const status = requestDemo.querySelector('[role="status"]');
  const icon = requestDemo.querySelector("img");
  button.setAttribute("aria-disabled", "true");
  icon.hidden = true;
  status.textContent = "Requesting /icon.svg…";
  const start = performance.now();
  try {
    const response = await fetch("/icon.svg", { signal: AbortSignal.timeout(10000) });
    if (!response.ok) {
      status.textContent = `Status ${response.status} · The icon didn’t load. Try again or inspect another page below.`;
      return;
    }
    const file = await response.blob();
    const elapsed = Math.round(performance.now() - start);
    const url = URL.createObjectURL(file);
    try {
      icon.src = url;
      await icon.decode();
      icon.hidden = false;
      status.textContent = `Status ${response.status} · ${file.size} bytes · ${elapsed || "<1"} ms. Your browser received the icon.`;
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    status.textContent = "The icon didn’t load. Try again or inspect another page below.";
  } finally {
    button.textContent = icon.hidden ? "Try again" : "Load again";
    button.removeAttribute("aria-disabled");
  }
});
document.querySelector(".check-answer").addEventListener("click", checkLessonAnswer);
document.querySelector(".complete-lesson").addEventListener("click", completeActiveLesson);
document.querySelector(".lesson-prev").addEventListener("click", () => moveLesson(-1));
document.querySelector(".lesson-next").addEventListener("click", () => moveLesson(1));
document.querySelectorAll("[data-lesson-section-nav] [data-lesson-section]").forEach((button) => {
  button.addEventListener("click", () => focusLessonSection(button.dataset.lessonSection));
});
document.querySelector("[data-next-lesson-action]")?.addEventListener("click", (event) => {
  if (!plainActivation(event) || !activeLesson) return;
  event.preventDefault();
  const { pathId } = activeLesson;
  const nextIndex = pathData[pathId].modules.findIndex((_, index) => !progress.has(`${pathId}-${index + 1}`));
  if (nextIndex >= 0) openLesson(pathId, nextIndex);
});
document.querySelector("[data-return-path-action]")?.addEventListener("click", returnToPath);
document.querySelector("#lesson-note").addEventListener("input", (event) => {
  if (!activeLesson) return;
  const lessonId = `${activeLesson.pathId}-${activeLesson.index + 1}`;
  pendingNoteLessonId = lessonId;
  pendingNoteValue = event.currentTarget.value;
  lessonDialog.querySelector(".note-status").textContent = "Saving…";
  clearTimeout(noteSaveTimer);
  noteSaveTimer = setTimeout(() => {
    lessonNotes[pendingNoteLessonId] = pendingNoteValue;
    pendingNoteLessonId = null;
    pendingNoteValue = null;
    const saved = writeStorage(notesKey, lessonNotes);
    lessonDialog.querySelector(".note-status").textContent = saved ? "Saved locally" : "Save failed — storage unavailable";
    renderStudio();
  }, 350);
});
async function copyExample(button, code) {
  try {
    await navigator.clipboard.writeText(code);
    button.textContent = "Copied";
    setTimeout(() => { button.textContent = "Copy"; }, 1200);
  } catch {
    button.textContent = "Select code to copy";
  }
}
document.querySelector(".copy-example").addEventListener("click", (event) => {
  copyExample(event.currentTarget, lessonDialog.querySelector(".lesson-example code").textContent);
});

document.querySelectorAll(".search-trigger").forEach((button) => button.addEventListener("click", openSearch));
document.querySelector(".search-close").addEventListener("click", () => searchDialog.close());
const searchInput = document.querySelector("#site-search");
searchInput.addEventListener("input", (event) => renderSearchResults(event.currentTarget.value));
searchInput.addEventListener("keydown", (event) => {
  const resultButtons = [...searchDialog.querySelectorAll(".search-result")];
  if (event.key === "ArrowDown") {
    event.preventDefault();
    resultButtons[0]?.focus();
  } else if (event.key === "Enter") {
    const first = resultButtons[0];
    if (first) {
      event.preventDefault();
      first.click();
    }
  }
});
searchDialog.addEventListener("keydown", (event) => {
  // A search input may consume Escape to clear its value before the native
  // dialog handles it. Here Escape always closes and preserves the query.
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    searchDialog.close();
    return;
  }
  const current = event.target.closest?.(".search-result");
  if (!current) return;
  const resultButtons = [...searchDialog.querySelectorAll(".search-result")];
  const index = resultButtons.indexOf(current);
  if (event.key === "ArrowDown") {
    event.preventDefault();
    resultButtons[(index + 1) % resultButtons.length]?.focus();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    if (index === 0) searchInput.focus();
    else resultButtons[index - 1]?.focus();
  }
});
searchDialog.addEventListener("close", () => {
  CSS.highlights?.delete("search-hit");
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLocaleLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
});

let resetSnapshot = null;
let resetUndoTimer = null;

function refreshOpenDialogsAfterReset() {
  if (pathDialog.open) {
    const pathId = navigationState.type === "path" ? navigationState.pathId : location.hash.replace("#path-", "");
    if (pathData[pathId]) openPath(pathId, true);
  }
  if (lessonDialog.open && activeLesson) {
    lessonQuizResults = lessonGuides[activeLesson.pathId][activeLesson.index].quiz.map(() => false);
    lessonArtifactSubmitted = false;
    openLesson(activeLesson.pathId, activeLesson.index, true);
  }
}

document.querySelector(".reset-progress").addEventListener("click", () => {
  if (progress.size === 0 && !certificateAwardedAt) return;
  if (!confirm("Reset all lesson progress? Your notes and artifacts stay. You can undo this for the next 10 seconds.")) return;
  resetSnapshot = {
    progress: [...progress],
    certificateAwardedAt
  };
  progress.clear();
  certificateAwardedAt = null;
  writeStorage(certificateDateKey, null);
  updateProgressUI();
  renderStudio();
  refreshOpenDialogsAfterReset();
  const undo = document.querySelector("[data-undo-reset]");
  if (undo) undo.hidden = false;
  clearTimeout(resetUndoTimer);
  resetUndoTimer = setTimeout(() => {
    resetSnapshot = null;
    if (undo) undo.hidden = true;
  }, 10000);
});

document.querySelector("[data-undo-reset]")?.addEventListener("click", () => {
  if (!resetSnapshot) return;
  resetSnapshot.progress.forEach((id) => progress.add(id));
  certificateAwardedAt = resetSnapshot.certificateAwardedAt;
  writeStorage(storageKey, [...progress]);
  writeStorage(certificateDateKey, certificateAwardedAt);
  resetSnapshot = null;
  clearTimeout(resetUndoTimer);
  const undo = document.querySelector("[data-undo-reset]");
  if (undo) undo.hidden = true;
  updateProgressUI();
  renderStudio();
  refreshOpenDialogsAfterReset();
});

function bindTablist(tabs, activate) {
  const list = () => [...tabs.querySelectorAll('[role="tab"]')];
  let current = list()[0];
  const paint = (tab) => {
    list().forEach((item) => {
      const active = item === tab;
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
    });
  };
  paint(current); // initial state without any side effects or focus
  const select = (tab, focusTab = false) => {
    if (tab !== current) {
      activate(tab);
      current = tab;
    }
    paint(tab);
    if (focusTab) tab.focus();
  };
  tabs.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) select(tab, true);
  });
  tabs.addEventListener("keydown", (event) => {
    const currentTab = event.target.closest('[role="tab"]');
    if (!currentTab) return;
    const items = list();
    const index = items.indexOf(currentTab);
    let next = null;
    if (event.key === "ArrowRight") next = items[(index + 1) % items.length];
    else if (event.key === "ArrowLeft") next = items[(index - 1 + items.length) % items.length];
    else if (event.key === "Home") next = items[0];
    else if (event.key === "End") next = items[items.length - 1];
    if (next) {
      event.preventDefault();
      select(next, true);
    }
  });
  return select;
}

bindTablist(document.querySelector(".editor-tabs"), (tab) => {
  const name = tab.dataset.editorTab;
  document.querySelectorAll("[data-editor]").forEach((editor) => {
    const active = editor.dataset.editor === name;
    editor.classList.toggle("is-active", active);
  });
  document.querySelectorAll("[data-editor-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.editorPanel !== name;
  });
});

document.querySelectorAll("[data-preview-size]").forEach((button) => {
  button.addEventListener("click", () => {
    const size = button.dataset.previewSize;
    document.querySelector("[data-playground]").dataset.size = size;
    document.querySelectorAll("[data-preview-size]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  });
});

document.querySelector(".run-code").addEventListener("click", runCode);
document.querySelector(".stop-code").addEventListener("click", stopCode);
document.querySelector(".reset-code").addEventListener("click", resetCode);

// ——— Placement check ———
function openPlacement() {
  const dialog = document.querySelector("#placement-dialog");
  if (!dialog) return;
  const container = dialog.querySelector("[data-placement-questions]");
  const result = dialog.querySelector("[data-placement-result]");
  container.replaceChildren();
  result.hidden = true;
  placementQuiz.forEach((item, questionIndex) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "placement-question";
    const legend = document.createElement("legend");
    legend.textContent = `${questionIndex + 1}. ${item.question}`;
    fieldset.append(legend);
    item.options.forEach(([label, pathId]) => {
      const option = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `placement-${questionIndex}`;
      input.value = pathId;
      const copy = document.createElement("span");
      copy.textContent = label;
      option.append(input, copy);
      fieldset.append(option);
    });
    container.append(fieldset);
  });
  if (!dialog.open) dialog.showModal();
  focusDialogTarget(dialog, ".placement-question input");
}

function scorePlacement() {
  const votes = {};
  pathOrder.forEach((pathId) => { votes[pathId] = 0; });
  let answered = 0;
  document.querySelectorAll("#placement-dialog .placement-question").forEach((fieldset) => {
    const selected = fieldset.querySelector("input:checked");
    if (selected) {
      votes[selected.value] += 1;
      answered += 1;
    }
  });
  const result = document.querySelector("[data-placement-result]");
  if (answered < placementQuiz.length) {
    result.hidden = false;
    result.className = "placement-result";
    result.textContent = `Answer all ${placementQuiz.length} questions to get a recommendation.`;
    return;
  }
  const best = [...pathOrder].sort((a, b) => votes[b] - votes[a])[0];
  const path = pathData[best];
  result.hidden = false;
  result.className = "placement-result is-ready";
  result.replaceChildren();
  result.append(
    Object.assign(document.createElement("strong"), { textContent: `Start with ${path.title}.` }),
    document.createTextNode(` ${path.description} `)
  );
  const open = document.createElement("button");
  open.className = "button button-primary";
  open.type = "button";
  open.textContent = "Open this path ↗";
  open.addEventListener("click", () => {
    document.querySelector("#placement-dialog").close();
    openPath(best);
  });
  result.append(open);
}

// ——— Changelog ———
function openChangelog() {
  const dialog = document.querySelector("#changelog-dialog");
  if (!dialog) return;
  const list = dialog.querySelector("[data-changelog-list]");
  list.replaceChildren();
  changelog.forEach((entry) => {
    const item = document.createElement("article");
    item.className = "changelog-entry";
    const date = document.createElement("time");
    date.dateTime = entry.date;
    date.textContent = entry.date;
    const heading = document.createElement("h3");
    heading.textContent = entry.title;
    const body = document.createElement("p");
    body.textContent = entry.body;
    item.append(date, heading, body);
    list.append(item);
  });
  if (!dialog.open) dialog.showModal();
}

function openAbout() {
  const dialog = document.querySelector("#about-dialog");
  if (dialog && !dialog.open) dialog.showModal();
}

// ——— My Studio ———
function submittedArtifacts() {
  return Object.entries(lessonWorkspaces).filter(([, state]) => state.submitted);
}

function artifactLesson(lessonId) {
  const match = lessonId.match(/^([a-z]+)-([1-9])$/);
  if (!match) return null;
  const [pathId, index] = [match[1], Number(match[2]) - 1];
  if (!pathData[pathId]?.modules[index]) return null;
  return { pathId, index };
}

function artifactShareText(pathId, index, title) {
  return `I finished "${title}" on learn.web — a free, project-based field guide to the modern web. Try it: ${siteUrl}${lessonUrl(pathId, index)}`;
}

function workspaceHasDraft(lessonId, state) {
  if (!state || state.submitted) return false;
  const parts = lessonParts(lessonId);
  if (!parts) return false;
  if (state.type === "code") {
    const starter = codeStarters[parts.pathId]?.[parts.index];
    return Boolean(starter && !matchesStarter(state, starter) && !matchesStarter(state, starter.previous));
  }
  return state.responses.some((response) => response.trim().length > 0);
}

function draftLessons() {
  const ids = new Set([
    ...Object.keys(lessonWorkspaces),
    ...Object.keys(lessonNotes).filter((lessonId) => lessonNotes[lessonId].trim())
  ]);
  return [...ids].map((lessonId) => {
    const parts = lessonParts(lessonId);
    const state = lessonWorkspaces[lessonId];
    const hasNote = Boolean(lessonNotes[lessonId]?.trim());
    if (!parts || state?.submitted || (!workspaceHasDraft(lessonId, state) && !hasNote)) return null;
    return {
      lessonId,
      pathId: parts.pathId,
      index: parts.index,
      title: pathData[parts.pathId].modules[parts.index][0]
    };
  }).filter(Boolean).sort((a, b) => lessonOrder.get(a.lessonId) - lessonOrder.get(b.lessonId));
}

function renderHomePrimaryAction() {
  const primary = document.querySelector("[data-home-primary]");
  if (!primary) return;

  let pathId = "foundations";
  let index = 0;
  let label = "Start learning";
  const last = lessonParts(lastOpenedLessonId);
  if (last) {
    pathId = last.pathId;
    index = last.index;
    const modules = pathData[pathId].modules;
    if (!progress.has(lastOpenedLessonId)) {
      label = "Continue learning";
    } else {
      const nextIndex = modules.findIndex((_, moduleIndex) => !progress.has(`${pathId}-${moduleIndex + 1}`));
      if (nextIndex >= 0) {
        index = nextIndex;
        label = "Continue learning";
      } else {
        label = "Review lesson";
      }
    }
    label += `: ${modules[index][0]}`;
  }

  primary.href = lessonUrl(pathId, index);
  primary.dataset.homePath = pathId;
  primary.dataset.homeIndex = String(index);
  const lesson = document.querySelector("[data-home-lesson]");
  const path = pathData[pathId];
  const [title, , time] = path.modules[index];
  if (homeIntro) homeIntro.textContent = last ? studioMissions[pathId][index][0] : newLearnerIntro;
  if (lesson) lesson.textContent = last
    ? `${path.title} · Lesson ${index + 1} of ${path.modules.length} · ${time}`
    : `Lesson 1 · ${title} · ${time}`;
  primary.replaceChildren(document.createTextNode(label), document.createTextNode(" "), Object.assign(document.createElement("span"), { textContent: "↘", ariaHidden: "true" }));
}

function renderStudio() {
  const mount = document.querySelector("[data-studio]");
  if (!mount) return;
  renderHomePrimaryAction();
  const total = totalLessonCount();
  const completeCount = progress.size;
  const artifacts = submittedArtifacts();
  const drafts = draftLessons();
  mount.querySelector("[data-studio-complete]").textContent = completeCount;
  mount.querySelector("[data-studio-total]").textContent = total;
  mount.querySelector("[data-studio-artifacts]").textContent = artifacts.length;

  mount.querySelector(".studio-resume")?.remove();
  if (lastOpenedLessonId && lessonParts(lastOpenedLessonId)) {
    const { pathId, index } = lessonParts(lastOpenedLessonId);
    const resume = makeElement("div", "studio-resume");
    const copy = makeElement("p", "", progress.has(lastOpenedLessonId) ? "Review your last lesson" : "Resume your last lesson");
    const title = makeElement("strong", "", pathData[pathId].modules[index][0]);
    const action = makeElement("button", "button button-ghost", progress.has(lastOpenedLessonId) ? "Review lesson" : "Resume lesson");
    action.type = "button";
    action.addEventListener("click", () => openLesson(pathId, index));
    resume.append(copy, title, action);
    mount.querySelector(".studio-tools")?.after(resume);
  }

  const list = mount.querySelector("[data-studio-list]");
  mount.querySelector(".studio-draft-count")?.remove();
  if (drafts.length) {
    const draftCount = makeElement(
      "p",
      "studio-draft-count",
      `${drafts.length} draft${drafts.length === 1 ? "" : "s"} in progress.`
    );
    draftCount.setAttribute("role", "status");
    draftCount.setAttribute("aria-live", "polite");
    list?.before(draftCount);
  }

  list.replaceChildren();
  const draftsByLesson = new Map(drafts.map((draft) => [draft.lessonId, draft]));
  Object.entries(pathData).forEach(([pathId, path]) => {
    const section = document.createElement("section");
    section.className = "studio-path";
    section.append(Object.assign(document.createElement("h3"), { textContent: path.title }));
    let any = false;
    path.modules.forEach(([title], index) => {
      const lessonId = `${pathId}-${index + 1}`;
      const state = lessonWorkspaces[lessonId];
      const draft = draftsByLesson.get(lessonId);
      if (!state?.submitted && !draft) return;
      any = true;
      const row = document.createElement("div");
      row.className = `studio-artifact${draft ? " is-draft" : ""}`;
      row.append(Object.assign(document.createElement("strong"), { textContent: title }));
      const actions = document.createElement("div");
      actions.className = "studio-artifact-actions";
      const openButton = makeElement("button", "", draft ? "Continue" : "Open");
      openButton.type = "button";
      openButton.addEventListener("click", () => openLesson(pathId, index));
      actions.append(openButton);
      if (!draft) {
        const exportButton = makeElement("button", "", "Export");
        exportButton.type = "button";
        exportButton.addEventListener("click", () => exportWorkspaceArtifact(lessonId, pathId, index, state));
        const shareButton = makeElement("button", "", "Copy share text");
        shareButton.type = "button";
        shareButton.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(artifactShareText(pathId, index, title));
            shareButton.textContent = "Copied";
            setTimeout(() => { shareButton.textContent = "Copy share text"; }, 1200);
          } catch {
            shareButton.textContent = "Copy failed";
          }
        });
        actions.append(exportButton, shareButton);
      }
      row.append(actions);
      section.append(row);
    });
    if (any) list.append(section);
  });
  if (!list.children.length) {
    list.append(Object.assign(document.createElement("p"), {
      className: "studio-empty",
      textContent: "Your drafts and submitted exercises will appear here."
    }));
  }

  mount.querySelector("[data-studio-certificate]").hidden = completeCount < total || !certificateAwardedAt;
}

// ——— Backups ———
function exportBackup() {
  flushPendingSaves();
  const payload = {
    app: "learnweb",
    version: 2,
    exportedAt: new Date().toISOString(),
    progress: [...progress],
    notes: lessonNotes,
    workspaces: lessonWorkspaces,
    certificateAwardedAt,
    lastLessonId: lastOpenedLessonId
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `learnweb-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function hasExistingWork() {
  return progress.size > 0
    || Object.keys(lessonNotes).length > 0
    || Object.keys(lessonWorkspaces).length > 0
    || Boolean(certificateAwardedAt)
    || Boolean(lastOpenedLessonId)
    || (typeof pendingNoteValue === "string" && pendingNoteValue.length > 0);
}

function importStorageValues(normalized) {
  return new Map([
    [storageKey, [...normalized.progress]],
    [notesKey, normalized.notes],
    [workspacesKey, normalized.workspaces],
    [certificateDateKey, normalized.certificateAwardedAt],
    [lastLessonKey, normalized.lastLessonId]
  ]);
}

function commitImportedBackup(normalized) {
  const previousMemory = snapshotMemoryState();
  const previousStorage = snapshotStorage();
  const values = importStorageValues(normalized);
  const writtenKeys = [];

  try {
    for (const [key, value] of values) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        writtenKeys.push(key);
      } catch {
        markStorageUnavailable();
        throw new Error("The backup could not be saved because browser storage is unavailable.");
      }
    }

    progress.clear();
    normalized.progress.forEach((id) => progress.add(id));
    replaceObject(lessonNotes, normalized.notes);
    replaceObject(lessonWorkspaces, cloneWorkspaces(normalized.workspaces));
    certificateAwardedAt = normalized.certificateAwardedAt;
    lastOpenedLessonId = normalized.lastLessonId;
    clearTimeout(noteSaveTimer);
    clearTimeout(workspaceSaveTimer);
    pendingNoteLessonId = null;
    pendingNoteValue = null;

    // updateProgressUI normally persists progress. Import has already written
    // every key transactionally, so rendering must not create a new write that
    // could mask a failed rollback.
    updateProgressUI({ persist: false });
    renderStudio();
  } catch (error) {
    restoreMemoryState(previousMemory);
    const rolledBack = restoreStorageSnapshot(previousStorage, writtenKeys);
    try {
      updateProgressUI({ persist: false });
      renderStudio();
    } catch {
      // Preserve the original storage error; rendering should never hide it.
    }
    if (!rolledBack) {
      throw new Error("Backup restore failed and browser storage could not be fully restored. Do not close this tab until storage is available again.");
    }
    throw error instanceof Error ? error : new Error("Backup restore failed; your previous work was kept.");
  }
}

function importBackup(file, scope) {
  const status = scope?.querySelector("[data-backup-status]") || document.querySelector("[data-backup-status]");
  const announce = (message, persistent = false) => {
    if (!status) return;
    status.textContent = message;
    if (!persistent) {
      clearTimeout(status._learnwebClearTimer);
      status._learnwebClearTimer = setTimeout(() => {
        if (status.textContent === message) status.textContent = "";
      }, 5000);
    }
  };
  const reader = new FileReader();
  reader.onload = () => {
    try {
      let payload;
      try {
        payload = JSON.parse(reader.result);
      } catch {
        throw new Error("The backup file is not valid JSON.");
      }
      const normalized = validateBackupPayload(payload);
      if (hasExistingWork() && !confirm("Replace the work currently saved in this browser with this backup?")) {
        announce("Backup restore canceled.");
        return;
      }
      commitImportedBackup(normalized);
      announce("Backup restored ✓");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Backup restore failed; your previous work was kept.", true);
    }
  };
  reader.onerror = () => announce("Could not read that backup file. Try selecting it again.", true);
  try {
    reader.readAsText(file);
  } catch {
    announce("Could not read that backup file. Try selecting it again.", true);
  }
}

// ——— Certificate ———
function openCertificate() {
  const dialog = document.querySelector("#certificate-dialog");
  if (!dialog) return;
  const nameInput = dialog.querySelector("[data-certificate-name-input]");
  nameInput.value = readStorage("learnweb-certificate-name", "");
  renderCertificate(nameInput.value);
  if (!dialog.open) dialog.showModal();
}

function renderCertificate(name) {
  const display = document.querySelector("[data-certificate-name]");
  if (!display) return;
  display.textContent = name.trim() || "Your name";
  const date = certificateAwardedAt
    ? new Date(certificateAwardedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : "Completion date unavailable";
  document.querySelector("[data-certificate-date]").textContent = date;
  document.querySelector("[data-certificate-count]").textContent = progress.size;
}

function saveCertificateName() {
  const input = document.querySelector("[data-certificate-name-input]");
  if (!input) return;
  writeStorage("learnweb-certificate-name", input.value);
  renderCertificate(input.value);
}

function closePlacement() {
  const dialog = document.querySelector("#placement-dialog");
  if (dialog?.open) dialog.close();
  const target = placementDialogReturnFocus;
  if (target?.isConnected) setTimeout(() => target.focus({ preventScroll: true }), 0);
}

document.querySelectorAll("[data-open-placement]").forEach((button) => button.addEventListener("click", () => {
  placementDialogReturnFocus = button;
  openPlacement();
}));
document.querySelector("#placement-dialog .dialog-close")?.addEventListener("click", closePlacement);
document.querySelector("#placement-dialog")?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePlacement();
});
document.querySelectorAll("[data-placement-submit]").forEach((button) => button.addEventListener("click", scorePlacement));
document.querySelectorAll("[data-open-changelog]").forEach((button) => button.addEventListener("click", openChangelog));
document.querySelectorAll("[data-open-about]").forEach((button) => button.addEventListener("click", openAbout));
document.querySelectorAll("[data-export-backup]").forEach((button) => button.addEventListener("click", exportBackup));
document.querySelectorAll("[data-import-trigger]").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.importTrigger)?.click());
});
document.querySelectorAll("[data-import-backup]").forEach((input) => {
  input.addEventListener("change", (event) => {
    const file = event.currentTarget.files?.[0];
    if (file) importBackup(file, event.currentTarget.closest(".popover-tools, .studio-tools"));
    event.currentTarget.value = "";
  });
});
document.querySelectorAll("[data-open-certificate]").forEach((button) => button.addEventListener("click", openCertificate));
document.querySelectorAll("[data-print-certificate]").forEach((button) => button.addEventListener("click", () => window.print()));
document.querySelector("[data-certificate-name-input]")?.addEventListener("input", saveCertificateName);

initializeTheme();
initializeCapabilities();
initializePlayground();
initializeNavigationState();
updateProgressUI();
renderStudio();

let updateBannerDismissed = false;
let updateRegistration = null;
let pendingUpdateReload = false;

function showUpdateBanner() {
  if (updateBannerDismissed) return;
  const banner = document.querySelector("[data-update-banner]");
  if (banner) banner.hidden = false;
}

function initializeServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(location.hostname)) return;

  const showIfControlled = () => {
    // Only prompt when an older worker is already controlling this page;
    // a first visit must never see the banner.
    if (navigator.serviceWorker.controller) showUpdateBanner();
  };

  addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" })
      .then((registration) => {
        updateRegistration = registration;
        if (registration.waiting || registration.installing) showIfControlled();
        registration.addEventListener("updatefound", () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener("statechange", () => {
            if (worker.state === "installed") showIfControlled();
          });
        });
      })
      .catch(() => {});
  }, { once: true });
}

document.querySelector(".update-banner-reload")?.addEventListener("click", () => {
  if (updateRegistration?.waiting) {
    pendingUpdateReload = true;
    updateRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
  } else {
    location.reload();
  }
});
document.querySelector(".update-banner-dismiss")?.addEventListener("click", () => {
  updateBannerDismissed = true;
  const banner = document.querySelector("[data-update-banner]");
  if (banner) banner.hidden = true;
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // Only apply the update when the user asked for it; ignore the browser's
    // own first-time activation and any unrelated worker changes.
    if (pendingUpdateReload) {
      pendingUpdateReload = false;
      location.reload();
    }
  });
}

initializeServiceWorker();

// The nav-details element starts open so desktop and no-JS users always see
// the links; on mobile the menu starts closed and the summary toggles it.
const navDetails = document.querySelector(".nav-details");
const navQuery = matchMedia("(max-width: 980px)");
const syncNavState = () => {
  if (!navDetails) return;
  if (navQuery.matches) navDetails.removeAttribute("open");
  else navDetails.setAttribute("open", "");
};
syncNavState();
navQuery.addEventListener?.("change", syncNavState);

addEventListener("pagehide", flushPendingSaves);
