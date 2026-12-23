// Short, optional experiments. Only the learner's existing workspace saves answers.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(text, onClick) {
  const control = el("button", "", text);
  control.type = "button";
  control.addEventListener("click", onClick);
  return control;
}

function field(labelText, input) {
  const label = el("label", "practice-field");
  label.append(el("span", "", labelText), input);
  return label;
}

function disclosure(summary, body) {
  const details = el("details", "practice-guide");
  details.append(el("summary", "", summary), body);
  return details;
}

// Let readers leave several sources open while they compare observations.
function comparisons(actions) {
  const sources = el("div", "practice-sources");
  for (const [label, result] of actions) {
    const source = el("details");
    source.append(el("summary", "", label), el("p", "", result));
    sources.append(source);
  }
  return sources;
}

function evidence(box, practice) {
  const facts = el("ul", "practice-facts");
  for (const fact of practice.facts) facts.append(el("li", "", fact));
  box.append(facts, comparisons(practice.actions));
}

function headingInspector(box) {
  const preview = el("div", "practice-surface heading-sample");
  const heading = el("h4", "title", "My projects");
  preview.append(heading);
  const title = el("input");
  title.maxLength = 60;
  title.value = heading.textContent;
  const color = el("select");
  for (const [name, hex] of [["Blue", "#2146a7"], ["Green", "#076345"], ["Plum", "#842461"]]) {
    color.add(new Option(name, hex));
  }
  const fields = el("div", "practice-fields");
  fields.append(field("Heading text", title), field("Heading color", color));
  const actions = el("div", "practice-actions");
  const result = el("p", "practice-result practice-inspection");
  result.setAttribute("role", "status");
  const update = () => {
    heading.textContent = title.value;
    preview.style.color = color.value;
    result.textContent = "";
  };
  const inspect = (selector) => {
    const match = preview.querySelector(selector);
    result.textContent = `querySelector("${selector}") → ${match ? match.outerHTML : "null (no match)"}`;
  };
  title.addEventListener("input", update);
  color.addEventListener("change", update);
  actions.append(
    button("Check .title", () => inspect(".title")),
    button("Check .subtitle", () => inspect(".subtitle")),
    button("Restore original", () => {
      title.value = "My projects";
      color.selectedIndex = 0;
      update();
      result.textContent = "Original text and color restored.";
    })
  );
  update();
  box.append(preview, fields, actions, result);
}

function scorecard(box, { facts }) {
  const table = el("table", "practice-table");
  table.append(el("caption", "sr-only", "Help requests from the library guide"));
  const titles = table.createTHead().insertRow();
  for (const label of ["Week", "Visits", "Requests", "Rate"]) {
    titles.append(Object.assign(el("th", "", label), { scope: "col" }));
  }
  const rows = table.createTBody();
  const weeks = [[100, 8], [120, 6]];
  weeks.forEach(([visits, requests], i) => {
    const row = rows.insertRow();
    row.append(Object.assign(el("th", "", i + 1), { scope: "row" }));
    for (const value of [visits, requests, (100 * requests / visits) + "%"]) row.insertCell().textContent = value;
  });
  const target = el("select");
  for (const n of [6, 7, 8, 9]) target.add(new Option(n + " requests", n));
  target.value = "8";
  const report = el("p", "practice-result");
  report.setAttribute("role", "status");
  const compare = () => {
    report.textContent = weeks.map(([, count], i) => {
      const missing = Number(target.value) - count;
      return `Week ${i + 1} ${missing > 0 ? "fell short by " + missing : "met the target"}.`;
    }).join(" ");
  };
  target.addEventListener("change", compare);
  compare();
  box.append(table, field("Weekly target", target), report, el("p", "", facts[2]));
}

function replySimulator(box, { facts }) {
  // Step through a simulated stream at the reader's pace, with no network or timer.
  const ticket = el("p", "", facts[0]);
  const draft = el("blockquote", "practice-surface");
  const report = el("p", "practice-result");
  report.setAttribute("role", "status");
  const notes = el("textarea");
  notes.rows = 3;
  notes.maxLength = 500;
  const actions = el("div", "practice-actions");
  const start = button("Start reply", () => {
    draft.textContent = "Thanks for asking about your refund. Your bank may…";
    status("Partial reply. The explanation hasn’t been checked.", true);
  });
  const stop = button("Stop", () => status("Stopped. The partial reply is unverified and unsent.", false));
  const check = button("Check source", () => {
    status("Check failed. The ticket gives no evidence about the bank.", false);
  });
  const retry = button("Retry with source", () => {
    draft.textContent = "Your refund is still pending. We don’t have a confirmed date yet.";
    status(notes.value.trim()
      ? "Based on ticket 1842. Your practice reply is unchanged. Compare it with the new suggestion."
      : "Based on ticket 1842. Review the suggestion before you use it.", false);
  });
  function status(message, streaming) {
    report.textContent = message;
    start.hidden = streaming;
    stop.hidden = check.hidden = !streaming;
    retry.hidden = streaming;
    (streaming ? stop : start).focus({ preventScroll: true });
  }
  draft.textContent = "No suggestion yet.";
  stop.hidden = check.hidden = retry.hidden = true;
  actions.append(start, stop, check, retry);
  box.append(ticket, draft, actions, report, field("Your practice reply (temporary, never sent)", notes));
}

function cardSort(box, { cards, groups, actions }) {
  const fields = el("div", "practice-fields");
  const report = el("p", "practice-result");
  const readout = el("ul", "practice-readout");
  report.setAttribute("role", "status");
  const selects = cards.map((name) => {
    const select = el("select");
    select.add(new Option("Choose a group", ""));
    for (const group of groups) select.add(new Option(group, group));
    select.addEventListener("change", update);
    fields.append(field(name, select));
    return select;
  });
  function update() {
    const placed = selects.filter((item) => item.value).length;
    report.textContent = `${placed} of ${cards.length} cards placed.`;
    readout.replaceChildren();
    for (const group of groups) {
      const names = cards.filter((_, i) => selects[i].value === group);
      if (names.length) {
        const item = el("li");
        item.append(el("strong", "", group), " · " + names.join(", "));
        readout.append(item);
      }
    }
  }
  const clear = button("Clear choices", () => {
    for (const select of selects) select.value = "";
    update();
  });
  const controls = el("div", "practice-actions");
  controls.append(clear, report);
  box.append(fields, controls, readout, comparisons(actions));
  update();
}

function archiveDialog(box) {
  let archived = false;
  const opener = button("Archive workshop notes", () => {
    if (archived) {
      archived = false;
      opener.textContent = "Archive workshop notes";
      report.textContent = "Three sample notes are active.";
      return;
    }
    dialog.showModal();
  });
  const report = el("p", "practice-result", "Three sample notes are active.");
  report.setAttribute("role", "status");
  const dialog = el("dialog");
  const title = el("h3", "", "Archive notes?");
  const description = el("p", "", "This removes the three sample notes from the active list.");
  title.id = "archive-dialog-title";
  description.id = "archive-dialog-description";
  dialog.setAttribute("aria-labelledby", title.id);
  dialog.setAttribute("aria-describedby", description.id);
  const actions = el("div", "practice-actions");
  const cancel = button("Cancel", () => dialog.close("cancel"));
  cancel.autofocus = true;
  actions.append(cancel, button("Archive", () => {
    archived = true;
    opener.textContent = "Restore sample notes";
    report.textContent = "Sample notes archived. No active notes remain.";
    dialog.close("archive");
  }));
  dialog.addEventListener("close", () => opener.focus());
  dialog.append(title, description, actions);
  box.append(opener, report, dialog);
}

function reflowCard(box) {
  const card = el("div", "practice-surface practice-status-card");
  const status = el("strong");
  const cue = el("span", "practice-status-cue", "● ");
  cue.setAttribute("aria-hidden", "true");
  status.append(cue, "Sync delayed");
  card.append(status, el("p", "", "Your latest changes are still on this device. We’ll retry in two minutes."));
  const actions = el("div", "practice-actions");
  for (const [name, toggle] of [
    ["Narrow card", () => card.classList.toggle("is-narrow")],
    ["Increase spacing", () => card.classList.toggle("is-spaced")],
    ["Hide color cue", () => { cue.hidden = !cue.hidden; }]
  ]) {
    const control = button(name, () => {
      toggle();
      control.setAttribute("aria-pressed", String(control.getAttribute("aria-pressed") !== "true"));
    });
    control.setAttribute("aria-pressed", "false");
    actions.append(control);
  }
  box.append(card, actions);
}

function signupForm(box) {
  const form = el("form");
  form.noValidate = true;
  // Keep the fictional entries separate from the learner’s real contact details.
  form.autocomplete = "off";
  const fields = el("div", "practice-fields");
  const name = el("input");
  name.value = "Taylor";
  const email = el("input");
  email.type = "email";
  email.required = true;
  email.value = "tayl@";
  const session = el("select");
  for (const label of ["Morning", "Afternoon", "Evening"]) session.add(new Option(label, label));
  session.selectedIndex = 1;
  const error = el("p", "practice-error");
  error.id = "signup-email-error";
  error.setAttribute("role", "alert");
  email.setAttribute("aria-describedby", error.id);
  const report = el("p", "practice-result");
  report.setAttribute("role", "status");
  const submit = el("button", "", "Try sign-up");
  submit.type = "submit";
  const emailField = el("div");
  emailField.append(field("Email (required)", email), error);
  fields.append(field("Name", name), emailField, field("Session", session));
  form.append(fields, submit, report);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!email.validity.valid) {
      error.textContent = "Enter an email address such as name@example.com.";
      email.setAttribute("aria-invalid", "true");
      email.focus();
      return;
    }
    report.textContent = "The sample form is complete. Nothing was sent.";
  });
  form.addEventListener("input", () => {
    report.textContent = "";
    if (email.validity.valid) {
      error.textContent = "";
      email.removeAttribute("aria-invalid");
    }
  });
  box.append(form);
}

const activities = {
  "foundations-2": headingInspector,
  "ux-3": cardSort,
  "accessibility-3": archiveDialog,
  "accessibility-4": reflowCard,
  "accessibility-5": signupForm,
  "search-6": scorecard,
  "ai-3": replySimulator
};

export function renderPractice(section, guide, steps, lessonId, returning) {
  const demo = section.querySelector("[data-request-demo]");
  const proof = section.querySelector(".definition-done");
  // Keep the original directions element when moving between lessons.
  proof.before(steps);
  section.querySelectorAll(".practice-case, .practice-guide").forEach((node) => node.remove());
  if (guide.requestDemo && demo) {
    demo.querySelector("details").append(steps);
    return;
  }
  if (guide.practice) {
    const box = el("div", "practice-case");
    box.setAttribute("role", "group");
    box.setAttribute("aria-labelledby", "practice-case-title");
    const title = el("h3", "", guide.practice.title);
    title.id = "practice-case-title";
    box.append(el("p", "practice-label", "Practice example"), title, el("p", "practice-prompt", guide.practice.prompt));
    const activity = activities[lessonId] || evidence;
    activity(box, guide.practice);
    steps.before(returning ? disclosure("Review the practice example", box) : box);
  }
  if (guide.practice || guide.edit) {
    const directions = disclosure("Step-by-step directions", steps);
    directions.open = lessonId === "foundations-2" && !returning;
    proof.before(directions);
  }
  if (guide.extend) section.append(disclosure("Take it further", el("p", "", guide.extend)));
}
