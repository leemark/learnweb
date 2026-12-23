// curriculum.js — single source of truth for learn.web content.
// Imported by app.js (runtime), generate.mjs (static pages), and check.mjs (validation).

export const siteUrl = "https://learnweb.cc";

export const releaseLabel = "August 2026";
export const releaseDate = "2026-08-14";
export const authorName = "Mark Lee";
export const authorUrl = "https://themarklee.com/";

export const pathOrder = ["foundations", "platform", "ux", "accessibility", "search", "ai"];

export const pathData = {
  foundations: {
    title: "Web Foundations",
    label: "First steps on the web",
    symbol: "▣",
    accent: "#ffb020",
    description: "Start by seeing how a page loads. Then use your browser’s tools to write HTML, style your page with CSS, and add an interaction with JavaScript.",
    outcome: "Build a personal page, publish it, and watch someone try it out.",
    modules: [
      ["How the web works", "What if your page loads but your photo is missing? Follow one browser request to find out what happened.", "45 min"],
      ["Your browser is a studio", "Change a heading, see it update, and find out why your edit disappears when you reload.", "55 min"],
      ["HTML: the skeleton", "Turn a starter page into a profile with a name, a list of projects, and links that take readers to the right section.", "70 min"],
      ["CSS: the skin", "Give your profile links room to breathe, then see how they fit when the page gets narrow.", "80 min"],
      ["JavaScript: the behavior", "The Hello button doesn’t say hello yet. Give it a message and test it with a click or a key.", "80 min"],
      ["Capstone: your first artifact", "Bring HTML, CSS, and JavaScript together in a greeting card that works with a name or a blank field.", "90 min"]
    ]
  },
  platform: {
    title: "Modern Web Platform",
    label: "HTML / CSS / JavaScript",
    symbol: "{ }",
    accent: "#d9ff43",
    description: "The durable core: semantic markup, resilient styling, progressive enhancement, browser APIs, performance, and shipping.",
    outcome: "Ship a fast, accessible interface that uses the platform first and remains useful when newer capabilities are unavailable.",
    modules: [
      ["HTML that works harder", "Open a menu without JavaScript, then give its Duplicate project button a visible result.", "70 min"],
      ["Layout without page breakpoints", "Put the same card in a narrow sidebar and a wide column. Watch its layout change with its container.", "85 min"],
      ["CSS as an interface language", "Give a popover a clear border and attach it to its button where the browser supports CSS anchors.", "95 min"],
      ["JavaScript as enhancement", "Filter a list of projects and explain an empty result without breaking the links.", "95 min"],
      ["Performance is product design", "Why can a button say “Working…” in the code and never show it on screen? Break up a loop to find out.", "70 min"],
      ["Capstone: the resilient interface", "Try submitting an observation made of spaces. Keep empty entries out and make it clear how long notes last.", "120 min"]
    ]
  },
  ux: {
    title: "UX & Product Design",
    label: "Research / Structure / Validation",
    symbol: "◎",
    accent: "#ff5c39",
    description: "A practical product-design path grounded in evidence, clear information, honest interaction, and real-world validation.",
    outcome: "Turn an ambiguous problem into a testable product flow, then improve it with evidence instead of opinion.",
    modules: [
      ["Frame the outcome", "Someone asked for a dashboard. What were they trying to get done, and would a dashboard help?", "55 min"],
      ["Research without theater", "Three people prepare the same report three different ways. Separate what you saw from what you think it means.", "75 min"],
      ["Make information findable", "Where would you look for a receipt? Sort help topics and see which navigation labels are hard to choose.", "70 min"],
      ["Prototype the risky part", "A booking times out after someone presses Confirm. What should they see before they try again?", "80 min"],
      ["Design systems with judgment", "A success banner can disappear. Should an error banner do the same? Write rules someone else can use.", "75 min"],
      ["Test, synthesize, decide", "Read five attempts to choose a plan. Decide which problem to fix first and how you’ll know the fix helped.", "90 min"]
    ]
  },
  accessibility: {
    title: "Accessibility",
    label: "WCAG 2.2 / Inclusive Design",
    symbol: "◉",
    accent: "#64dcf2",
    description: "Accessibility as a design and engineering practice—not a checklist added after launch.",
    outcome: "Audit and repair a real interface through automated checks, keyboard use, screen-reader testing, zoom, and human evaluation.",
    modules: [
      ["People before criteria", "Try moving a file to Thursday without dragging. Can everyone finish the same task?", "55 min"],
      ["Semantic structure and names", "An email field looks labeled. Check what name a screen reader can actually find.", "75 min"],
      ["Keyboard and focus systems", "Open a confirmation dialog with your keyboard. Follow the focus indicator in and back out.", "80 min"],
      ["Visual access and reflow", "A colored dot says something went wrong. Can you still tell what happened when color is gone or text grows?", "70 min"],
      ["Forms, errors, and authentication", "Try a workshop form with an incomplete email address. Fix just that field and check whether the rest survives.", "75 min"],
      ["Test beyond the scanner", "A checkout page passes one scan. Can someone using a keyboard actually place an order?", "95 min"]
    ]
  },
  search: {
    title: "Search & AI Discovery",
    label: "SEO / GEO / Information Quality",
    symbol: "⌕",
    accent: "#a88bff",
    description: "Create information that is technically discoverable, genuinely original, easy to verify, and worth recommending.",
    outcome: "Publish an evidence-rich guide with strong information architecture, technical foundations, structured data, and a measurement plan.",
    modules: [
      ["How discovery systems work", "A crawler visited the library’s hours page. Does that mean someone searching on Sunday can find it?", "60 min"],
      ["Technical foundations", "A public hours page loads correctly but tells search engines to leave it out. Find the conflicting instruction.", "75 min"],
      ["Structure for humans and machines", "Two sources list different Sunday hours. Work out which hours belong to the branch and which belong to an event.", "70 min"],
      ["Original value beats commodity pages", "“Our new site is easier” is a big claim. Measure two routes to Sunday hours and write what you can prove.", "80 min"],
      ["Generative discovery without myths", "An AI answer left out a holiday closure. Find where the wording lost its source and correct it.", "70 min"],
      ["Measure outcomes, not folklore", "Visits went up, but fewer readers asked for help. Compare two weeks and choose when to investigate.", "75 min"]
    ]
  },
  ai: {
    title: "AI Product Engineering",
    label: "Context / Tools / Evals / Safety",
    symbol: "✦",
    accent: "#ff8fd8",
    description: "Design AI features as probabilistic systems with explicit value, observable behavior, and meaningful human control.",
    outcome: "Prototype and evaluate an AI-assisted workflow with streaming feedback, grounded context, tool boundaries, and a safe failure mode.",
    modules: [
      ["Find the right product seam", "Support staff spend time reading, drafting, and approving refunds. Which step would benefit from AI assistance?", "60 min"],
      ["Context is the interface", "A customer asks about a return. Give the assistant enough evidence to answer without guessing the purchase date.", "80 min"],
      ["Streaming and uncertain UX", "Interrupt a simulated support reply, check its source, and retry without losing your own wording.", "75 min"],
      ["Retrieval, tools, and agents", "A tool can read a selected ticket and draft a reply. What should happen if someone asks it to send?", "95 min"],
      ["Safety, privacy, and abuse", "A support reply includes a private note. Trace where it came from and decide how the team should respond.", "85 min"],
      ["Evals before vibes", "A new assistant sounds more polished. Compare three pairs of replies and decide whether you would release it.", "105 min"]
    ]
  }
};

export const studioMissions = {
  foundations: [
    ["Inspect one request and explain what happened in your own words.", "Describe how the browser loads a page, record one request, and explain what its status code tells you."],
    ["Edit a heading and its color. Then check what the browser can find.", "Record what changed, what came back when you restored the page, and what the selector found."],
    ["Make a profile and test its About and Projects links.", "Your page has one main heading, useful section names, working links, and a list of projects. It still makes sense without styling."],
    ["Space out your navigation links and make them stack on a narrow page.", "The links are easy to distinguish and stay visible at narrow widths. The page has a clear spacing pattern."],
    ["Make the Hello button change the message below it.", "Activating the button with a pointer or keyboard replaces the original message. Refreshing the preview brings it back."],
    ["Make the card greet someone by name and handle an empty field gracefully.", "The form says “Hello, Sam!” for Sam and “Hello, friend!” for a blank entry. The page works with a keyboard and fits a small screen."]
  ],
  platform: [
    ["Keep the menu working and show a sample project copy when someone chooses Duplicate project.", "Project actions opens with a keyboard, Escape dismisses it, and duplicating a project adds a visible copy to the preview."],
    ["Make a card that rearranges itself when it has room for two columns.", "The number sits above the title when space is tight and beside it when there’s room. Long headings stay inside the card."],
    ["Style a popover so you can still find and read it when optional CSS is unavailable.", "The callout opens, its border is easy to see, and the text is readable with or without anchor positioning or animation."],
    ["Tell readers how many project links match their filter and what to do when none match.", "Alpha finds one link, an unknown term explains how to recover, and clearing the field restores all three links."],
    ["Compare one long calculation with the same work split into smaller pieces.", "The button responds immediately, ignores repeat clicks while busy, and becomes available when the calculation finishes."],
    ["Reject a blank observation and tell people what happens to a valid one.", "Spaces alone show a useful message. A real observation appears once, and the status makes clear that running the preview again clears the list."]
  ],
  ux: [
    ["Turn a feature request into a goal you can test.", "Describe who needs help, what they need to do, and one thing you could observe that would change your mind."],
    ["Compare three field notes and choose one follow-up question.", "Include a repeated behavior, a detail that doesn’t fit, and a question that could help explain the difference."],
    ["Group six help topics and improve one label that could send people the wrong way.", "Give each topic a home, describe one uncertain choice, and propose a label or link to test."],
    ["Design the next step for a booking that may already have gone through.", "Show the waiting message, the uncertain result, and a way to check the booking without accidentally creating a second one."],
    ["Describe how one notice should work in success, error, and unusually long messages.", "Name the required parts, the behavior for each state, and an example that needs a different component."],
    ["Compare five short session notes and prioritize one change.", "Back your choice with what people did, how often it happened and whether they could finish. Describe how you’d retest it."]
  ],
  accessibility: [
    ["Find a way to move an item without dragging it.", "Describe who faces a barrier, how the alternative works, and what you’d still want to check with someone who uses it."],
    ["Compare an unconnected label with one linked to its field.", "Point out the mismatch, show the smallest HTML correction, and explain how to verify the control’s name."],
    ["Trace the focus through a confirmation dialog and back to the page.", "Record the first focused control, how you moved between actions, and where focus went when you dismissed the dialog."],
    ["Change a status card’s width, spacing, and color cue. Check what you can still read.", "Describe a condition you tried, what stayed readable or broke, and one design choice you’d keep or change."],
    ["Recover from an email error without retyping the rest of the form.", "Record the message, where focus went, and which entries survived. Explain how you’d support someone using autofill or paste."],
    ["Read three checkout test reports. Decide what needs fixing before the next release.", "Distinguish a confirmed barrier from a warning and an untested risk. Give a reproducible fix and a way to check it."]
  ],
  search: [
    ["Trace a question from the library website to a search result.", "Explain which steps you can verify, which you control, and which are still unknown."],
    ["Inspect one public URL and identify what prevents it from being indexed.", "Cite the exact instruction, explain who it affects, and describe how to verify a focused correction."],
    ["Write a short answer that a visitor can check against the source.", "Name the place, day, hours, exception, and supporting source. Keep event information separate."],
    ["Compare two paths to the same information and report the difference honestly.", "Show what you counted, the result, and one conclusion the comparison can’t support."],
    ["Compare a generated answer with a library guide and its source.", "Identify an unsupported claim, write a correction that includes the exception, and choose a way to verify it."],
    ["Set a target for help requests and decide what to investigate when visits and requests move in opposite directions.", "Show the change in visits, requests, and rate. Apply a decision rule and give one follow-up that could test your explanation."]
  ],
  ai: [
    ["Compare three ways to help a support agent and rule out at least one.", "Show where a person can catch an error, what a missed error would cost, and how you would measure the benefit."],
    ["Choose the facts a reply needs and write a rule for missing information.", "Separate the policy from the customer’s words, identify the missing fact, and show what the reply should contain."],
    ["Test what happens when a draft stops halfway through or its source check fails.", "Describe the states you saw, write a useful message for an uncertain claim, and show how to keep a person’s edits safe on retry."],
    ["Define the smallest set of actions a support drafting tool needs.", "Specify its input and output, what it may read, what it must refuse, and where a person would need to confirm an action."],
    ["Trace one privacy risk from the incoming ticket to the proposed reply.", "Identify the possible harm, where you would prevent or catch it, and what happens if a draft is still unsafe."],
    ["Score three pairs of support replies against the same rules and make a release decision.", "Show the evidence for each judgment, name a failure that would stop release, and reserve fresh cases for the next test."]
  ]
};

export const workspaceBlueprints = {
  foundations: {
    artifact: "Field note",
    lenses: [
      ["How the page loads", "What do DNS, the server, and your browser each do when you open a web address?", "Your request", "Record the file’s path, status code, size, and load time. What did the browser receive?", "Status codes", "Explain 200, 301, and 404. Which status did you see, and what would you check if your photo returned 404?"],
      ["Live edits", "Which heading did you inspect? What did you change in its text and style?", "What you changed", "Describe the before and after. What happened when you restored the example or reloaded your page?", "Console findings", "What did the selector or console return? Explain what that tells you about the page."],
      null,
      null,
      null,
      null
    ]
  },
  ux: {
    artifact: "Product decision brief",
    lenses: [
      ["Observed situation", "Who was trying to do what? Use one detail from the booking or your own observation.", "Outcome and constraint", "What improvement would they notice? What still has to be true before they can finish?", "Disconfirming signal", "What could you observe next time that would weaken your explanation for the delay?"],
      ["Behavioral evidence", "What did each person actually do or say? You can also use three observations of your own.", "Pattern map", "Which behavior repeated? Which observation might change your interpretation?", "Decision", "What would you investigate next? Write one neutral question and explain what it could reveal."],
      ["Content inventory", "Which items matter most to someone visiting this help center or your own site? What words would they use?", "Proposed model", "List the groups you chose. What task does each group help someone finish?", "Stress test", "Where could someone look in two places? Suggest a clearer route and a task to test it."],
      ["Risky moment", "Where might the person make a costly mistake? What assumption about their next move would you test?", "State model", "Describe the waiting, uncertain, and confirmed screens. How would someone recover from an empty result?", "Test script", "How would you give someone this task without naming the controls? What would you watch for?"],
      ["Component contract", "What job does this component do? Which words and controls must be present, and which are optional?", "States and tokens", "Which spacing or color choices can be shared? Describe the error and how someone uses its action with a keyboard.", "Escape hatch", "When would this component get in the way? Name a better place or pattern for that content."],
      ["Study evidence", "Who completed the task and who could not? Point to an action or quote in these notes or your own sessions.", "Prioritization", "What repeated? Which problem had the greatest impact on the task, and how confident are you about its cause?", "Next iteration", "What small change would you make first? Give the task and the result you would watch for in a retest."]
    ]
  },
  accessibility: {
    artifact: "Inclusive access report",
    lenses: [
      ["Perspective and context", "Who is trying to finish the task and under what conditions? Name the practice case or a source from your own work.", "Barrier and strategy", "Where did the interaction break down? Which control or strategy made the task easier?", "Design implication", "What would you change, and what would you ask someone who uses this method to try?"],
      ["Tree evidence", "Which control did you inspect? How does its visible wording compare with the role and name the browser exposes?", "Repair plan", "Which HTML change connects the words and the field? Include the matching values.", "Verification", "How could you confirm the correction by inspecting the tree and using the field?"],
      ["Keyboard trace", "What opened the dialog, what received focus first, and where did you finish? Describe the input you used.", "Failure log", "Was any step hidden, surprising, or hard to leave? If the route worked, say what you verified or couldn’t test.", "Repair and retest", "What behavior would you keep or repair? Give the exact steps for checking it again."],
      ["Visual test matrix", "Which combinations of width, spacing, color, or zoom did you actually try? Include the visible result.", "Confirmed barriers", "What was hard to read or missing? If everything worked, name the specific risk you checked.", "Correction", "Which design choice would you keep or change? How would you retest it on a full page?"],
      ["Error journey", "What was the mistake? Which message did you see or hear, and which values were preserved?", "Recovery design", "What should the message say and where should focus go? How could someone find several errors on a longer form?", "Authentication check", "How would you check paste, autocomplete, and password manager support in a real sign-in form?"],
      ["Test coverage", "What did the scanner, keyboard, zoom, and content reviews cover? Which checks are still missing?", "Issue register", "Which barrier is confirmed? Name a warning that needs human judgment and a remaining risk.", "Release decision", "Would you release this version? Explain the impact, who could fix it, and how you would verify the change."]
    ]
  },
  search: {
    artifact: "Discovery evidence dossier",
    lenses: [
      ["Question and journey", "What is the reader trying to find? Describe the route from discovery and crawling to indexing, retrieval, ranking, and an answer.", "Control and evidence", "Which parts of the page can its author improve? Which steps have evidence in the log or the result?", "Unknowns", "What can’t you conclude from the evidence? Which report or test would help you check?"],
      ["URL evidence", "Which address did you examine? Record the response, page text, canonical, robots rules, and links you found.", "Impact analysis", "Which signal conflicts with the owner’s goal? What could a person or crawler still do?", "Smallest correction", "What single change would you make? Describe how you’d confirm it on the live page and check indexing later."],
      ["Entity and intent map", "Which place or event is the reader asking about? What similar name could cause confusion?", "Claim and source ledger", "State the claim, the source that supports it, and how you’d check that it is still current.", "Structure plan", "Write a heading and a short answer. Where would you place the source, exception, and a link to the related topic?"],
      ["Original contribution", "What useful comparison, data point, tool, or firsthand result could you add to the guide?", "Method and evidence", "How did you reach the result? Give the steps, the measure, and a limit on what it proves.", "Editorial decision", "Write the line you’d publish beside the link. What stronger claim would you leave out until you have evidence?"],
      ["AI discovery readiness", "Which details could a person or answer system verify? What was missing, hard to find, or out of date?", "Myth filter", "Which proposed shortcut lacks evidence? What actual improvement would serve a reader better?", "Improvement brief", "Write the corrected answer, name the source, and describe how you’d review the result after the next schedule change."],
      ["Outcome model", "What outcome matters for this guide or your own page? What does a visit tell you about that outcome?", "Scorecard", "Compare visits, actions and rates for two periods. What other evidence would help you interpret the difference?", "Decision rule", "What result would trigger an investigation? Give the time period, who should review it, and one thing they could test."]
    ]
  },
  ai: {
    artifact: "AI system design record",
    lenses: [
      ["Candidate seams", "Where could assistance fit? Compare three moments in this support task or your own workflow.", "Reject one", "Which idea would you reject first? Explain how a mistake might be missed or hard to reverse.", "Selected outcome", "Which idea would you try? Describe the review step and how you’d compare it with the current process."],
      ["Context inventory", "Which instructions and facts belong in the request? Say what each source contributes and what you would leave out.", "Conflict policy", "Which evidence is missing or in conflict? How would the assistant respond without making an unsupported promise?", "Output contract", "List the fields a reviewer needs. Give an example reply, its source, and one check before the draft is used."],
      ["Interaction timeline", "Which states did you see from the initial request through the partial reply, interruption, failure, and retry?", "Uncertainty language", "Write a short message that says what couldn’t be verified and what the reviewer can do next.", "Control map", "What happens to the original ticket, the suggestion, and your edits when you stop or retry? Who decides whether to send?"],
      ["Tool contract", "What can this tool do? Give an example input, the fields in its output, and an action that is outside its job.", "Authority boundary", "Who can read the selected ticket, review the draft and approve a send? Where are those decisions enforced?", "Adversarial case", "Describe a request that should be denied. What would the application check and what should the agent see?"],
      ["Threat model", "What could go wrong in this case or your own project? Describe the information at risk, the request and the potential harm.", "Controls", "What would prevent unrelated data from entering a draft? How would you detect and contain a failure?", "Residual risk", "What risk remains after those checks? Who should review it, and when should the task stay paused?"],
      ["Evaluation set", "Which tasks and risks do the three pairs cover? Name one missing case to reserve for a later test.", "Measures and graders", "How did A and B score on each pair? Cite the supporting fact and say where human judgment matters.", "Release gate", "Would you release the new version? Give a blocking rule, the failure you would investigate, and what you’d rerun before release."]
    ]
  }
};

// Retain changed tabs from earlier starters to distinguish an untouched visit from a draft.
export const codeStarters = {
  foundations: [
    null,
    null,
    {
      html: `<main>
  <h1>Your name</h1>
  <img width="120" height="80" alt=""
    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 80'%3E%3Cpath d='M0 80L40 12L70 56L92 28L120 80' fill='teal'/%3E%3C/svg%3E">
  <div class="links"><a href="#about">About</a><a href="#projects">Projects</a></div>
  <section id="about">
    <h2>About</h2>
    <p>A short paragraph about you, written in your own words.</p>
  </section>
  <section id="projects">
    <h2>Projects</h2>
    <p>List what you make or want to make.</p>
  </section>
  <div class="end">Made with learn.web</div>
</main>`,
      css: `body { font: 16px/1.6 system-ui; margin: 0 auto; max-width: 40rem; padding: 2rem; }
.links { display: flex; gap: 1rem; }
img { max-width: 100%; height: auto; border-radius: .75rem; }`,
      js: ``,
      previous: {
        html: `<main>
  <h1>Your name</h1>
  <img src="https://placehold.co/240x240" width="240" height="240">
  <div class="links"><a href="#about">About</a><a href="#projects">Projects</a></div>
  <section id="about">
    <h2>About</h2>
    <p>A short paragraph about you, written in your own words.</p>
  </section>
  <section id="projects">
    <h2>Projects</h2>
    <p>List what you make or want to make.</p>
  </section>
  <div class="end">Made with learn.web</div>
</main>`,
        css: `body { font: 16px/1.6 system-ui; margin: 0 auto; max-width: 40rem; padding: 2rem; }
.links { display: flex; gap: 1rem; }
img { border-radius: .75rem; }`
      }
    },
    {
      html: `<header><h1>Your name</h1></header>
<nav aria-label="Primary">
  <a href="#about">About</a><a href="#projects">Projects</a>
</nav>
<main>
  <section id="about"><h2>About</h2><p>A short paragraph about you, written in your own words.</p></section>
  <section id="projects"><h2>Projects</h2>
    <ul><li>One thing you made</li><li>One thing you're learning</li></ul>
  </section>
</main>
<footer><p>Made with learn.web</p></footer>`,
      css: `body { font: 16px/1.6 system-ui; margin: 0; padding: 2rem; }
nav a { margin-right: 1rem; }
h1 { font-size: 1.8rem; }`,
      js: ``
    },
    {
      html: `<main>
  <h1>Say hello</h1>
  <button type="button">Hello</button>
  <output aria-live="polite">Nobody has said hello yet.</output>
</main>`,
      css: `body { font: 16px/1.6 system-ui; margin: 0; min-height: 100vh; display: grid; place-items: center; }
button { font: inherit; padding: .8rem 1.2rem; border-radius: .5rem; border: 0; background: #ffb020; color: #17181d; cursor: pointer; }
output { display: block; margin-top: 1rem; text-align: center; }`,
      js: `const button = document.querySelector("button");
const output = document.querySelector("output");
button.addEventListener("click", () => {
  // Complete the interaction: update the output.
});`
    },
    {
      html: `<main class="card">
  <header><h1>Say hello</h1></header>
  <p>Try a name like Sam, or leave the field empty.</p>
  <form autocomplete="off">
    <label>Your name <input id="name" name="name" type="text"></label>
    <button type="submit">Greet me</button>
  </form>
  <output aria-live="polite"></output>
  <footer><a href="#name">Try another name</a></footer>
</main>`,
      css: `body { font: 16px/1.6 system-ui; margin: 0; min-height: 100vh; display: grid; place-items: center; background: #17181d; color: #f5f4ed; }
.card { box-sizing: border-box; min-width: 0; overflow-wrap: anywhere; width: min(28rem, 100% - 2rem); padding: 1.25rem; border-radius: 1rem; background: #22242d; }
form { display: grid; gap: .5rem; }
input, button { width: 100%; box-sizing: border-box; min-width: 0; font: inherit; padding: .6rem; }
button { background: #ffb020; border: 0; color: #17181d; cursor: pointer; }
output { display: block; margin-top: 1rem; min-height: 1.5em; }
footer { margin-top: 2rem; font-size: .85rem; }
footer a { color: #ffb020; }`,
      js: `const form = document.querySelector("form");
const output = document.querySelector("output");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(form).get("name");
  // Complete the interaction: greet the person.
});`,
      previous: {
        html: `<main class="card">
  <header><h1>Hello, I'm building on the web.</h1></header>
  <p>This card should do something small and useful. Pick one task and make it real.</p>
  <form>
    <label>Your name <input name="name" type="text" autocomplete="name"></label>
    <button type="submit">Greet me</button>
  </form>
  <output aria-live="polite"></output>
  <footer><a href="/">Back to learn.web</a></footer>
</main>`,
        css: `body { font: 16px/1.6 system-ui; margin: 0; min-height: 100vh; display: grid; place-items: center; background: #17181d; color: #f5f4ed; }
.card { width: min(28rem, 100% - 2rem); padding: 2rem; border-radius: 1rem; background: #22242d; }
form { display: grid; gap: .5rem; }
input, button { font: inherit; padding: .6rem; }
button { background: #ffb020; border: 0; color: #17181d; cursor: pointer; }
output { display: block; margin-top: 1rem; min-height: 1.5em; }
footer { margin-top: 2rem; font-size: .85rem; }
footer a { color: #ffb020; }`
      }
    }
  ],
  platform: [
    {
      html: `<main class="demo-shell">
  <h1>Native menu</h1>
  <button popovertarget="project-menu">Project actions</button>
  <div id="project-menu" popover>
    <nav aria-label="Project actions">
      <a href="#rename">Rename project</a>
      <button type="button">Duplicate project</button>
    </nav>
  </div>
  <p id="rename">The essential content is useful before JavaScript runs.</p>
</main>`,
      css: `body { font: 16px/1.5 system-ui; margin: 0; background: #f4f1e8; color: #17181d; }
.demo-shell { width: min(42rem, 100% - 2rem); margin: 4rem auto; }
button, a { font: inherit; }
[popover] { border: 1px solid #aaa; border-radius: .75rem; padding: .5rem; }
nav { display: grid; gap: .35rem; }
nav > * { padding: .7rem; }`,
      js: `document.querySelector('[popover] button').addEventListener('click', () => {
  console.log('A convenience enhancement; the control already works.');
});`
    },
    {
      html: `<main>
  <h1>Container-aware cards</h1>
  <section class="rail" aria-label="Field notes">
    <article class="card"><span>01</span><div><h2>Intrinsic first</h2><p>This card responds to the space its parent gives it.</p></div></article>
    <article class="card"><span>02</span><div><h2>Stress the content</h2><p>Make this title much longer and resize the preview.</p></div></article>
  </section>
</main>`,
      css: `body { font: 16px/1.5 system-ui; margin: 0; padding: 2rem; background: #f4f1e8; color: #17181d; }
.rail { container-type: inline-size; display: grid; gap: 1rem; }
.card { display: grid; gap: 1rem; padding: 1rem; border: 1px solid #777; }
.card span { font: 700 .75rem monospace; }
@container (width > 34rem) {
  .card { grid-template-columns: 6rem 1fr; align-items: start; padding: 2rem; }
}`,
      js: ``
    },
    {
      html: `<main>
  <button class="trigger" popovertarget="tip">Inspect the new CSS</button>
  <aside class="tip" id="tip" popover>Anchored when supported; centered top-layer fallback otherwise.</aside>
  <p>Keep this task usable with the enhancement removed.</p>
</main>`,
      css: `body { min-height: 100vh; display: grid; place-items: center; font: 16px/1.5 system-ui; margin: 0; }
.trigger { anchor-name: --trigger; padding: 1rem; }
.tip { padding: 1rem; border: 2px solid #7a38ff; }
@supports (position-area: block-end) {
  .tip { position-anchor: --trigger; position-area: block-end; margin: .5rem 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .tip:popover-open { animation: reveal .25s ease-out; }
  @keyframes reveal { from { opacity: 0; translate: 0 -.5rem; } }
}`,
      js: ``
    },
    {
      html: `<main>
  <h1>Progressive project filter</h1>
  <form action="#projects">
    <label>Filter <input name="q" type="search"></label>
    <button>Apply</button>
  </form>
  <p id="matches" role="status"></p>
  <ul id="projects">
    <li><a href="#alpha">Alpha accessibility audit</a></li>
    <li><a href="#beta">Beta performance review</a></li>
    <li><a href="#gamma">Gamma content model</a></li>
  </ul>
  <h2 id="alpha">Alpha</h2><p>Test the menu with a keyboard.</p>
  <h2 id="beta">Beta</h2><p>Measure how fast the gallery loads.</p>
  <h2 id="gamma">Gamma</h2><p>Organize the project notes.</p>
</main>`,
      css: `body { font: 16px/1.5 system-ui; margin: 0; padding: 2rem; }
input { max-width: 100%; }
form { display: flex; gap: .5rem; flex-wrap: wrap; }
input, button { font: inherit; padding: .6rem; }
li { margin-block: .75rem; }`,
      js: `const form = document.querySelector('form');
const items = [...document.querySelectorAll('li')];
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = new FormData(form).get('q').toLowerCase();
  items.forEach((item) => item.hidden = !item.textContent.toLowerCase().includes(query));
  history.replaceState(null, '', query ? '?q=' + encodeURIComponent(query) : location.pathname);
});`,
      previous: {
        html: `<main>
  <h1>Progressive project filter</h1>
  <form action="#projects">
    <label>Filter <input name="q" type="search"></label>
    <button>Apply</button>
  </form>
  <ul id="projects">
    <li><a href="#alpha">Alpha accessibility audit</a></li>
    <li><a href="#beta">Beta performance review</a></li>
    <li><a href="#gamma">Gamma content model</a></li>
  </ul>
</main>`,
        css: `body { font: 16px/1.5 system-ui; margin: 0; padding: 2rem; }
form { display: flex; gap: .5rem; flex-wrap: wrap; }
input, button { font: inherit; padding: .6rem; }
li { margin-block: .75rem; }`
      }
    },
    {
      html: `<main>
  <h1>Interaction budget</h1>
  <button id="work">Run expensive work</button>
  <output id="result" aria-live="polite">Ready</output>
  <p>Profile this interaction, then divide or defer the work while keeping feedback immediate.</p>
</main>`,
      css: `body { font: 16px/1.5 system-ui; margin: 0; padding: 2rem; }
button { font: inherit; padding: .8rem 1rem; }
output { display: block; margin-block: 1rem; font-weight: 700; }`,
      js: `const button = document.querySelector('#work');
const result = document.querySelector('#result');
button.addEventListener('click', () => {
  result.value = 'Working…';
  const start = performance.now();
  let total = 0;
  for (let i = 0; i < 18_000_000; i++) total += Math.sqrt(i);
  result.value = 'Finished in ' + Math.round(performance.now() - start) + ' ms';
});`
    },
    {
      html: `<main>
  <h1>Resilient field kit</h1>
  <form>
    <label>Observation <textarea name="observation" required></textarea></label>
    <button>Add observation</button>
  </form>
  <p id="status" role="status">Run preview again to clear this temporary list.</p>
  <ul id="observations"></ul>
</main>`,
      css: `body { font: 18px/1.6 system-ui; margin: 0; background: #f4f1e8; color: #17181d; }
main { width: min(38rem, 100% - 2rem); margin: 2rem auto; }
label, textarea { display: block; width: 100%; }
textarea { min-height: 8rem; box-sizing: border-box; font: inherit; }
button { min-height: 44px; margin-top: 1rem; font: inherit; }
@media (prefers-reduced-motion: reduce) { * { scroll-behavior: auto; } }`,
      js: `const form = document.querySelector('form');
const list = document.querySelector('#observations');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = new FormData(form).get('observation');
  list.append(Object.assign(document.createElement('li'), { textContent: value }));
  document.querySelector('#status').textContent = 'Added to this preview. Running it again clears the list.';
  form.reset();
});`,
      previous: {
        html: `<main>
  <h1>Resilient field kit</h1>
  <form>
    <label>Observation <textarea name="observation" required></textarea></label>
    <button>Save observation</button>
  </form>
  <p id="status" role="status">Nothing saved yet.</p>
  <ul id="observations"></ul>
</main>`,
        js: `const form = document.querySelector('form');
const list = document.querySelector('#observations');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = new FormData(form).get('observation');
  list.append(Object.assign(document.createElement('li'), { textContent: value }));
  document.querySelector('#status').textContent = 'Observation saved on this device.';
  form.reset();
});`
      }
    }
  ]
};

for (const starters of Object.values(codeStarters)) {
  for (const starter of starters) {
    if (!starter?.previous) continue;
    const { html, css, js } = starter;
    starter.previous = { html, css, js, ...starter.previous };
  }
}

export const hints = {
  foundations: [
    null,
    null,
    "Look for <div class=\"links\">. Change its opening tag to <nav class=\"links\"> and the matching </div> to </nav>. Keep the links inside it.",
    "The starter has a rule for “nav a”. That styles individual links. Add a separate rule for “nav” to arrange them as a group.",
    "In JS, keep the lines that find button and output. Paste the example in place of the line starting with //, inside the curly braces.",
    "The submit handler already defines name. Leave that line in place. Add the example just below it, where you see the // comment."
  ],
  platform: [
    "In JS keep the outer click listener. Replace just the console.log line. A new paragraph can hold a sample copy without altering the original.",
    "Use Compact and Wide on a large screen. On a phone you can change the container’s width in CSS. Keep the narrow layout as the default.",
    "The .tip rule applies everywhere. The separate @supports block handles placement. Change one at a time so you can see which part changed.",
    "The code belongs just after items.forEach inside the submit handler. If your older draft has no #matches element, add <p id=\"matches\" role=\"status\"></p> before the list in HTML.",
    "Keep the first two const lines. Replace everything from button.addEventListener to the end of JS with the example. The async keyword lets the function use await.",
    "In JS replace the line starting with const value with the example. Leave list.append, the success message, and form.reset() below it. If an old draft says “saved”, change that message to explain the preview reset."
  ]
};

export const lessonGuides = {
  foundations: [
    {
      objectives: ["Explain how a browser finds a site and requests a page", "Describe what HTML, CSS, and JavaScript do", "Read a status code to investigate a missing file"],
      understand: ["How a browser finds your page", [
        "A URL is a web address. When you enter one, your browser needs an address for the server that hosts the site. The Domain Name System (DNS) looks up that address using the site’s name.",
        "Your browser asks the server for the page. That’s an HTTP request. The server sends back a response, usually an HTML document. Your browser reads the HTML to work out what belongs on the page, then requests other files it needs.",
        "On your personal page, HTML gives your name a heading and points to your photo. CSS controls how large the photo looks. JavaScript can make a button switch between two photos."
      ]],
      principle: "Your page and your photo have separate requests. One can succeed while the other fails.",
      apply: ["Where did the photo go?", [
        "Each HTTP response has a status code. A 200 means the request succeeded. A 301 means the file moved permanently to a new address. A 404 means the server couldn’t find it at the address you requested.",
        "In the example below, GET asks for the file at the path that follows it. The browser received the HTML but couldn’t get the photo. Check the image address in your HTML against the uploaded file’s name, folder, and capitalization."
      ]],
      example: `GET /index.html   200 OK
GET /photo.jpg    404 Not Found`,
      requestDemo: true,
      steps: ["You can load the site icon in the interactive lesson. To inspect a different page, open it in a new tab on a computer.", "Right-click the page and choose Inspect. Open the Network panel, then reload the page.", "Choose one file in the list. Note its path, status code, size, and load time.", "Explain what the browser received. What would a 200, 301, or 404 tell you?"],
      quiz: [
        ["What does DNS do when you enter a URL?", ["Guarantees the page loads faster", "Resolves the domain name into a server address", "Styles the page"], 1, "DNS translates a name people can remember into an address a browser can reach."],
        ["A page returns status 404. What does it mean?", ["The page was not found", "The server is unreachable", "The page is forbidden"], 0, "404 means the requested resource does not exist at that address."]
      ]
    },
    {
      objectives: ["Find an element in the live page", "Edit its text and color temporarily", "Explain a result from the Console"],
      understand: ["Which copy did you edit?", [
        "When your browser reads the HTML, it builds a working copy of the page called the Document Object Model, or DOM. Each heading, link, and paragraph is an element you can inspect.",
        "On a computer, right-click a heading and choose Inspect. The Elements panel, called Inspector in Firefox, highlights the heading in the DOM. Double-click its text to edit it. In the Styles or Rules panel, try changing its color."
      ]],
      principle: "A live edit changes the page in your tab. Reloading normally rebuilds it from the original files.",
      apply: ["Find the heading again", [
        "The Console shows messages from the page and lets you run small checks. The line below asks for the first element with the class “title”. The dot means you’re looking for a class.",
        "In this exercise, the sample heading sits inside the lesson, so it uses a level-four heading. A match looks like <h4 class=\"title\">My projects</h4>. If you get null, there’s no match. Check the spelling and whether you’re looking at the right part of the page. For a broader check, Chrome’s Lighthouse tool can flag performance and accessibility issues."
      ]],
      example: `document.querySelector(".title")`,
      practice: {
        title: "Inspect a sample heading",
        facts: ["The page starts with a heading that reads “My projects” in blue.", "Its HTML is <h4 class=\"title\">My projects</h4>."],
        prompt: "Change the text or color, then try each selector. Which one finds the heading?",
        actions: [
          ["Check .title", "The browser finds <h4 class=\"title\">My projects</h4>. Its text changes when you edit the heading."],
          ["Check .subtitle", "The result is null. No element has the class “subtitle”."],
          ["Restore original", "The original blue “My projects” heading returns. The source file never changed."]
        ]
      },
      steps: ["Change the heading text and pick another color.", "Check .title, then .subtitle. Which one finds the heading?", "Choose Restore original and see which changes disappear.", "Describe the result below. You can also use an edit you made in your browser’s developer tools."],
      extend: "On a computer, inspect a heading on your own site, change it, and reload. Check the Console for messages. In Chrome, run a Lighthouse audit in DevTools and pick three findings to investigate.",
      quiz: [
        ["Which panel lets you edit the text of a heading on the live page?", ["Network", "Elements or Inspector", "Application"], 1, "Elements shows the live DOM. You can edit a heading there without publishing a change."],
        ["What would you use Lighthouse for?", ["Checking a page for performance and accessibility issues", "Changing a heading’s text", "Managing browser extensions"], 0, "Lighthouse runs automated checks and suggests things to investigate. Try the page yourself to see how those issues affect people."]
      ]
    },
    {
      objectives: ["Give each part of a profile a purpose", "Link to a section on the same page", "Decide what an image needs for alt text"],
      understand: ["What belongs on this page?", [
        "HTML uses tags to describe content. Put your name between <h1> and </h1> to make it the main heading. Give each section an <h2> so a reader can find About or Projects. List projects inside <ul>, with one <li> per project.",
        "A header introduces the page, nav groups its main links, main holds the unique content, and footer closes the page. These names help people using a screen reader move between regions without having to read every line."
      ]],
      principle: "Start with the words you want someone to find. Then give them the right HTML tags.",
      apply: ["Where does a link go?", [
        "The link <a href=\"#about\">About</a> looks for an element whose id is “about”. The # goes in the link. The destination uses id=\"about\". Try the same pairing for Projects.",
        "A decorative image can use alt=\"\" so a screen reader can skip it. If you replace it with an image that adds information, write a short text alternative. For example, a photo of your project might need alt=\"Wooden planter with three rows of herbs\"."
      ]],
      example: `<header><h1>Sam Rivera</h1></header>
<nav class="links">
  <a href="#about">About</a>
  <a href="#projects">Projects</a>
</nav>
<main>
  <section id="about">
    <h2>About</h2>
    <p>I build things for our community garden.</p>
  </section>
  <section id="projects">
    <h2>Projects</h2>
    <ul><li>A window planter</li></ul>
  </section>
</main>
<footer>Made with learn.web</footer>`,
      edit: ["html", "Replace “Your name” inside the h1 with a name such as Sam Rivera.", "Run preview and look for the new heading above the picture."],
      steps: ["Put your heading in a header, followed by the image and the navigation links.", "Change the links div to nav. Keep both sections inside main and move the closing credit into a footer after main.", "Turn the project description into a list. Decide whether the image needs an empty or descriptive alt value.", "Run preview. Try both links and check the heading order from top to bottom."],
      extend: "Export HTML and open the file in a browser. Disable the styles in developer tools, read the page again, and check the HTML with a validator. Add a link to one project you want to share.",
      quiz: [
        ["Which element should contain the primary links for this profile page?", ["div", "nav", "section"], 1, "nav identifies a navigation region so people and tools can find it directly."],
        ["What does useful alt text provide?", ["A description of the image's purpose", "A faster image download", "A visual border"], 0, "alt gives a text alternative for people who cannot see the image and for tools that need its meaning."]
      ]
    },
    {
      objectives: ["Use padding and margin in different places", "Arrange links with flexbox", "Change a layout when space runs out"],
      understand: ["Where does the space go?", [
        "Every link sits in a box. Its text is the content. Padding adds room around that text, inside the border. Margin adds space outside the border. Try padding on a link to make its clickable area larger.",
        "A CSS rule starts with a selector. The selector nav picks the whole group. The selector nav a picks the links inside it. If two ordinary rules in the same stylesheet and layer set the same property, the more specific selector wins. If specificity ties, the later rule wins."
      ]],
      principle: "Put spacing inside a link with padding. Put space between links with gap on their container.",
      apply: ["What if the links don’t fit?", [
        "Set display to flex on nav to arrange its links in a row. A gap of 1rem is one root font size. The value scales with the page’s base type size. Set flex-wrap to wrap so a long link can move to another line.",
        "A media query applies a rule when a condition is true. In this example the links stack when the preview is at most 30rem wide. Above that width, they sit side by side if there’s room."
      ]],
      example: `nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
nav a {
  padding: .5rem .75rem;
  margin: 0;
}
@media (max-width: 30rem) {
  nav { flex-direction: column; }
}`,
      edit: ["css", "Add the example below the existing CSS. It sets the link spacing and a narrow layout.", "Run preview. At 30rem or less, Projects sits below About."],
      steps: ["Inspect the original gap between About and Projects.", "Add the nav and nav a rules. Run preview to check the spacing.", "Add the media query and compare a narrow page with a wide one. On a phone, change 30rem to 10rem to see the row.", "Try longer link text and 200% zoom. Check that every word remains readable."],
      extend: "Apply the spacing pattern to the rest of your profile. Pick a pair of readable colors and use the keyboard to check that the focused link stays easy to spot.",
      quiz: [
        ["Which set describes the CSS box model?", ["Content, padding, border, and margin", "Header, body, and footer", "HTML, CSS, and JavaScript"], 0, "The box model describes content surrounded by padding, border, and margin."],
        ["In the same stylesheet, both a and nav a set the link color. Which ordinary rule wins for a link inside nav?", ["The shorter selector", "The more specific nav a selector", "Whichever appears first"], 1, "With the same origin, importance and layer, nav a is more specific because it names two elements. Source order settles a tie."]
      ]
    },
    {
      objectives: ["Find a button with JavaScript", "Run a function on a click", "Change the text on the page"],
      understand: ["Why doesn’t Hello do anything?", [
        "The HTML already has a button and an output element. You can see both before you write any JavaScript. The first two lines in the JS tab use document.querySelector to find them and give them short names, button and output.",
        "A click is an event. The line starting with button.addEventListener tells the browser which function to run when the button is activated. Right now the function contains only a comment. The browser ignores lines that start with //."
      ]],
      principle: "A click runs the code inside the curly braces. That’s where you tell the page what should change.",
      apply: ["Write the reply", [
        "The output already says “Nobody has said hello yet.” Assign a new string to output.textContent to replace those words. The quotation marks tell JavaScript where the string starts and ends.",
        "Try the line below. It writes plain text, so even the characters <b> would appear exactly as you typed them. To try the button without a mouse, tab to it and press Enter or Space."
      ]],
      example: `output.textContent = "Hello, glad you’re here!";`,
      edit: ["js", "Replace the // comment inside the click handler with the example.", "Run preview and press Hello. Look for “Hello, glad you’re here!”"],
      steps: ["Press Hello once before editing. Notice the original sentence.", "In the JS tab replace the comment, keeping the surrounding braces.", "Run preview, press Hello, and check the message.", "Change the greeting, run the preview again, and test it from the keyboard."],
      extend: "Count button presses in a variable and show a different greeting the second time. Export the page and consider what someone should see if the script fails.",
      quiz: [
        ["Which property safely displays the greeting as plain text?", ["textContent", "innerHTML", "outerHTML"], 0, "textContent inserts characters without parsing them as HTML."],
        ["Which event runs when the Hello button is activated?", ["submit", "click", "load"], 1, "click runs when a button is activated with a pointer or keyboard."]
      ]
    },
    {
      objectives: ["Read a value from a submitted form", "Handle a blank or spaces-only name", "Test an exported page before sharing it"],
      understand: ["What happens when you submit?", [
        "The form gives the input a name so JavaScript can read it. CSS controls the size of the card and its fields. The script listens for the form’s submit event, which works when someone presses Enter in the field or activates Greet me.",
        "Normally a form can navigate to another page. The starter calls event.preventDefault() so the greeting can appear right here. It reads the name with FormData and leaves a comment where the greeting should go."
      ]],
      principle: "Test the input you expect, a blank entry, and the input someone might type by mistake.",
      apply: ["What if the name is all spaces?", [
        "The trim() method removes spaces from the start and end of a string. For “ Sam ” the result is “Sam”. For spaces alone it’s an empty string.",
        "The || in this example chooses “friend” if the trimmed name is empty. The plus signs join the greeting, the chosen name, and the exclamation point. The output shows the whole sentence."
      ]],
      example: `const greetingName = name.trim() || "friend";
output.textContent = "Hello, " + greetingName + "!";`,
      edit: ["js", "Replace the // comment in the submit handler with the two example lines.", "Run preview. Try Sam, then submit an empty field to see “Hello, friend!”"],
      steps: ["Check that the input and the Greet me button have clear labels.", "Complete the greeting in JS and try a name with spaces around it.", "Try spaces alone. Check the result and submit again using Enter.", "Adjust the card’s colors or spacing, export the HTML, then open the file and repeat the checks."],
      extend: "To publish, rename the exported file index.html and upload it to a static web host. Share the link with one person. Watch without coaching, improve one thing that caused hesitation, and test the published version again.",
      quiz: [
        ["Why use trim() before choosing the greeting?", ["It lets spaces alone count as an empty name", "It capitalizes the name", "It saves the name for next time"], 0, "Removing surrounding spaces leaves an empty string if no letters or other characters remain. The fallback can then supply a friendly greeting."],
        ["How can you tell whether someone understands the published card?", ["Watch them try it without coaching", "Check whether the colors match your design", "Measure the file size"], 0, "An unprompted attempt shows whether someone can find the input, activate the button and recognize the result."]
      ]
    }
  ],
  platform: [
    {
      objectives: ["Choose between a link and a button", "Open a native popover", "Show the result of a project action"],
      understand: ["What can the browser already do?", [
        "A link with an href takes you somewhere. A button performs an action. Native controls already support keyboard activation and expose a role and name to assistive technology. A clickable div has none of that built in.",
        "The Project actions button has a popovertarget. Its value matches the id on a div marked popover. In a supporting browser that pair opens and closes the menu without a script. Try pressing Escape after opening it."
      ]],
      principle: "Make the controls work as far as HTML allows, then add the behavior only your page can provide.",
      apply: ["Give Duplicate project a result", [
        "The starter logs a message in the Console when you choose Duplicate project. Someone using the menu can’t see that message. Instead, add a sample copy of the project to the page.",
        "The code below creates a paragraph, gives it a name, and places it after the existing paragraph. It closes the menu with hidePopover() so the copy is visible. Each copy lives only in the preview."
      ]],
      example: `const copy = document.createElement("p");
copy.textContent = "Project copy";
document.querySelector("#rename").after(copy);
document.querySelector("#project-menu").hidePopover();`,
      edit: ["js", "Replace the console.log line inside the click handler with the example.", "Run preview. Choose Project actions, then Duplicate project. Look for “Project copy”."],
      steps: ["Open Project actions, press Escape, and open it again.", "Try Rename project and find the matching #rename destination in HTML.", "Replace the console message in JS and check the copy appears once per click.", "Use Tab and Enter to repeat the task. Check what the menu still does with the JS tab empty."],
      extend: "Build a second version using details and summary. Try both without JavaScript and compare how a person opens, reads, and closes the actions.",
      quiz: [
        ["A project action opens another page. Which element should carry it?", ["A div with role=button", "A link with a real href", "A button with a click handler"], 1, "Navigation changes location, so a real link preserves browser navigation and works before JavaScript."],
        ["What should happen after someone chooses Duplicate project?", ["Only a Console message appears", "A new copy becomes visible", "The menu disappears with no other change"], 1, "A person can check a visible copy immediately. A Console message is easy to miss outside developer tools."]
      ]
    },
    {
      objectives: ["Tell a container from a viewport", "Use a container query to rearrange a card", "Check a long title at two widths"],
      understand: ["Which width matters?", [
        "A media query can check the width of a browser window, also called the viewport. Two cards in the same window can have very different amounts of room. A sidebar card may need to stack while the one in the main column has room for a row.",
        "In the starter, .rail wraps the cards. The declaration container-type: inline-size lets a container query check its available width in horizontal writing. The rule @container (width > 34rem) changes the cards only when that rail is wider than 34rem."
      ]],
      principle: "Use a container query when a component needs to respond to the space its parent gives it.",
      apply: ["Find the point where the title fits", [
        "The starter uses a six-rem column for a two-digit number. The example narrows that column and gives the rest of the row to the title. It wraps unusually long words so they stay inside the border.",
        "On a large screen compare Compact and Wide. With only a phone, temporarily change the query to @container (width > 10rem) to force the row. If the title gets squeezed, you’ve found a good reason to switch back to a stack at that width."
      ]],
      example: `.card { overflow-wrap: anywhere; }
@container (width > 34rem) {
  .card {
    grid-template-columns: 3rem minmax(0, 1fr);
    padding: 1rem;
  }
}`,
      edit: ["css", "Replace the final @container block with the example. Keep the .rail rule.", "Run preview. Try Wide, or change 34rem to 10rem and run again to see the number move beside the title."],
      steps: ["Start in Compact. The number should appear above the heading.", "Edit CSS and try a wide layout. On a phone lower the width in the query temporarily.", "Replace “Intrinsic first” in HTML with a long project name and check the line breaks.", "Set the width threshold where both columns still fit. Use the stack for anything narrower."],
      extend: "Place a second copy of the rail in a narrow sidebar on the same page. Try a responsive grid with minmax() and check both copies without a viewport breakpoint.",
      quiz: [
        ["When is a container query the right tool?", ["When a component changes because of its own available width", "Whenever the viewport is below 768px", "To replace every flex-wrap rule"], 0, "Container queries let a reusable component adapt to the width its parent actually gives it."],
        ["Which declaration makes .rail a container for inline-size queries?", ["container-type: inline-size", "display: container", "position: container"], 0, "container-type: inline-size enables container queries for the inline axis."]
      ]
    },
    {
      objectives: ["Style the basic popover first", "Position a tip relative to its button", "Respect reduced motion"],
      understand: ["What happens if a rule is ignored?", [
        "The button opens a native popover named tip. The .tip rule gives it a border and padding. That’s the starting point. A browser that supports popovers but ignores the positioning rules can still show the text.",
        "A feature query called @supports checks whether the browser recognizes a CSS declaration. Here the button’s anchor-name matches the tip’s position-anchor. In a supporting browser, position-area: block-end asks for space just below the button in this layout."
      ]],
      principle: "Make the basic version readable before adding placement and motion.",
      apply: ["Test one layer at a time", [
        "First change the border. Next try block-start in place of block-end on the .tip rule inside @supports. In a browser with anchor positioning, the popover should move above the button. If the browser uses the fallback, it may stay centered.",
        "The animation is inside a prefers-reduced-motion: no-preference query. That makes the effect optional. With reduced motion turned on, check that the tip still opens and its text still makes sense."
      ]],
      example: `.tip {
  padding: 1rem;
  border: 3px solid #065b55;
  border-radius: .75rem;
  max-inline-size: min(16rem, 75vw);
}`,
      edit: ["css", "Replace the first .tip rule with the example. Leave @supports alone for now.", "Run preview and choose Inspect the new CSS. Look for the rounded green border."],
      steps: ["Try the original popover and close it with Escape.", "Replace the base .tip rule. Check the border and line breaks.", "Change only the placement inside @supports to block-start. Compare with the entire @supports block removed.", "Restore the block and try the popover with reduced motion enabled."],
      extend: "Add a fallback placement for a trigger near the edge of a page. Test it at 200% zoom and on a phone, with motion both enabled and reduced.",
      quiz: [
        ["Where should an optional anchor-positioning enhancement live?", ["As the only version of the callout", "Inside @supports over a working fallback", "Inside every selector on the page"], 1, "A feature query lets supporting browsers receive the enhancement while other browsers keep the baseline."],
        ["How can you keep the tip available when someone prefers less motion?", ["Limit the animation to no-preference", "Hide the trigger", "Prevent the tip from opening"], 0, "The animation is optional. The popover and the information it contains should remain available."]
      ]
    },
    {
      objectives: ["Keep the original links usable", "Count visible matches after filtering", "Announce a result without moving focus"],
      understand: ["What does the page do without the filter?", [
        "The project list starts as HTML links. A link such as #alpha jumps to the heading with id=\"alpha\". Even if the script fails, readers can follow those links to the project notes. Filtering the list is an extra convenience.",
        "The form listens for submit, so pressing Enter in its search field also works. With JavaScript running, preventDefault() keeps the page in place and the loop hides links that don’t match. The final line updates the query in the current history entry."
      ]],
      principle: "People should still be able to reach the content if the enhancement fails.",
      apply: ["Explain the empty list", [
        "If the search returns no links, a blank list can look like a broken page. Count the list items whose hidden property is false. Put the result in the paragraph marked role=\"status\" so assistive technology can announce the update without a focus change.",
        "The example uses textContent to display plain text. When someone types “zzz”, it suggests clearing the filter. The links are still in the HTML, ready to return when they submit a blank search."
      ]],
      example: `const count = items.filter(item => !item.hidden).length;
const status = document.querySelector("#matches");
status.textContent = count
  ? "Matching projects: " + count
  : "No matches. Clear the filter and try again.";`,
      edit: ["js", "Insert the example after the items.forEach line, before history.replaceState.", "Run preview. Apply “Alpha” to see one match. Try “zzz” to see the recovery message."],
      steps: ["Try an unmatched search in the original preview.", "Check HTML for a paragraph with id=\"matches\". Add one if you’re using an earlier draft.", "Insert the example in the existing submit handler and repeat both searches.", "Clear the field and press Enter. Check all three links reappear and lead to matching headings."],
      extend: "After exporting, read q with URLSearchParams on load and reapply the filter so a shared URL opens the same view. Test refresh, Back, Forward, and the links with JavaScript disabled. Keep ordinary navigation when an optional API is missing.",
      quiz: [
        ["Which assignment is safest for the filter status message?", ["status.innerHTML = message", "status.outerHTML = message", "status.textContent = message"], 2, "textContent displays the message as text rather than parsing it as markup."],
        ["Why keep an href pointing to a real heading?", ["The links still work if filtering fails", "It makes the filter run faster", "It opens every project in a new tab"], 0, "A matching fragment link provides a route to the content before the enhancement runs."]
      ]
    },
    {
      objectives: ["Notice a delayed screen update", "Give the browser time between batches", "Separate elapsed time from responsiveness"],
      understand: ["Why did the message disappear?", [
        "Click Run expensive work. The code changes the output to “Working…” before the loop begins, yet you may only see the final time. Drawing the new text must wait while the browser’s main thread is busy with the calculation.",
        "Interaction to Next Paint (INP) looks at delays between interactions and visible updates over a visit. A timer around one loop measures something different. A task might take longer overall and still feel better if you can see progress and use the page while it runs."
      ]],
      principle: "Look for the first useful response to a click as well as the time it takes to finish.",
      apply: ["Give the browser a turn", [
        "The example processes 250,000 numbers at a time. After each batch, await pauses this function so the browser gets a chance to paint or respond to other input. scheduler.yield() is one way to pause. A timer provides a fallback.",
        "Each progress update shows the batch number. The button is disabled until the work finishes. Compare the two versions on the same device. If it’s too quick to observe, try CPU throttling in developer tools."
      ]],
      example: `button.addEventListener("click", async () => {
  button.disabled = true;
  const start = performance.now();
  let total = 0;
  for (let batch = 0; batch < 72; batch++) {
    result.value = "Working… " + (batch + 1) + " of 72";
    const first = batch * 250_000;
    for (let i = first; i < first + 250_000; i++) {
      total += Math.sqrt(i);
    }
    if (globalThis.scheduler?.yield) await scheduler.yield();
    else await new Promise(resolve => setTimeout(resolve, 0));
  }
  const ms = Math.round(performance.now() - start);
  result.value = "Finished in " + ms + " ms";
  button.disabled = false;
});`,
      edit: ["js", "Keep the two const lines. Replace the whole button.addEventListener block with the example.", "Run preview, then Run expensive work. Watch the count change and the button become available again."],
      steps: ["Run the original calculation. Note the first message you can see.", "Replace the click handler and run the preview again.", "Try starting a second run while the counter is moving. Check the button once it finishes.", "Compare the first visible feedback and final time. Which version would you prefer to use?"],
      extend: "Use a browser performance recording to find a long task in your own project. Can you remove some work, delay it, or move it to a worker? Check the effect on rendering, layout stability and interactions.",
      quiz: [
        ["Which measure describes responsiveness to interactions across a visit?", ["Largest Contentful Paint (LCP)", "Interaction to Next Paint (INP)", "Cumulative Layout Shift (CLS)"], 1, "INP measures interaction latency. LCP concerns loading and CLS concerns unexpected layout movement."],
        ["Why might dividing the loop improve the experience even if the timer reports a longer run?", ["The browser can update the screen between batches", "It removes all the calculation", "It guarantees the same time on every device"], 0, "Pausing lets the browser respond to input and show progress before the calculation finishes."]
      ]
    },
    {
      objectives: ["Catch an entry made of spaces", "Help someone correct a mistake", "Explain what survives a restart"],
      understand: ["What does “added” mean?", [
        "The form adds each observation to a list in the current page. Running the preview again rebuilds that page, so the list disappears. LearnWeb saves your code separately. These practice observations aren’t saved with it.",
        "The required attribute catches an empty field. Spaces still count as characters, so a note made entirely of spaces can slip through. Calling trim() removes whitespace at the start and end. An empty result means there’s nothing useful to add."
      ]],
      principle: "Describe exactly where the data went and what happens to it next.",
      apply: ["Leave the form ready to fix", [
        "If the trimmed value is empty, tell the person what to enter. Focus the field, then return from the handler before the code adds a list item or resets the form.",
        "For a valid note, the starter uses textContent to show the observation as text. Try a sample such as “<b>Cloudy</b>” and check the angle brackets are still visible. Running the preview again should clear the list."
      ]],
      example: `const value = new FormData(form).get("observation").trim();
if (!value) {
  document.querySelector("#status").textContent =
    "Write a few words before adding an observation.";
  form.querySelector("textarea").focus();
  return;
}`,
      edit: ["js", "Replace the const value line in the submit handler with the example.", "Run preview. Try spaces, then “Cloudy”. Only the second entry should appear in the list."],
      steps: ["Try submitting spaces before you change the code.", "Add the check above list.append. Keep the successful path below it.", "Try spaces and then a short note. Check that the error points you back to the field.", "Check the success message explains the list is temporary. Run preview again and verify the list clears."],
      extend: "Export and test the field kit with a real person on a small phone. Check keyboard, touch, 200% zoom, reduced motion, and a dropped connection. If you add permanent storage, test saving, failure, and reopening before promising anything was saved.",
      quiz: [
        ["Why trim an observation before checking it?", ["It changes the page language", "Whitespace alone should not count as an observation", "It makes the device save automatically"], 1, "Trimming catches submissions that contain only spaces and keeps empty entries out of the list."],
        ["What should the preview status say when an item is added?", ["Added to this preview. Running it again clears the list.", "Saved on this device forever", "Upload complete"], 0, "The status describes the current preview and does not claim persistence that the starter does not implement."]
      ]
    }
  ],
  ux: [
    {
      objectives: ["Find the task behind a request", "Name the constraint that matters", "Decide what would change your plan"],
      understand: ["Why do they want a dashboard?", [
        "A campus coordinator says, “We need a booking dashboard.” You can start sketching boxes, but you still don’t know which decision is hard. Ask them to walk you through the last booking they handled.",
        "They open a calendar, check three email replies and call the front desk. Now you can describe a goal. Staff need to confirm a room while the caller is still on the line. They can’t reserve the same room twice."
      ]],
      principle: "Describe what someone needs to accomplish before picking the feature that will help.",
      apply: ["What would change your mind?", [
        "Suppose you think switching between email and the calendar causes the delay. Watch someone confirm three requests. Note how often they switch and where the longest wait occurs.",
        "If every delay comes from waiting for a keyholder to approve the room, collecting replies on a dashboard might save very little time. That’s a disconfirming signal, a finding that weakens your original idea."
      ]],
      practice: {
        title: "A long wait at the front desk",
        facts: ["A caller wants to book Room 4 for Thursday.", "The room looks free. The coordinator asks for a dashboard."],
        prompt: "Before choosing a fix, check each part of this booking. Where did the time go?",
        actions: [
          ["Check the calendar", "The coordinator finds Thursday’s open slot in 12 seconds."],
          ["Read the email", "The last message says “Call for the key.” The coordinator spends 18 seconds finding it."],
          ["Follow the call", "The keyholder returns the call 23 minutes later. Only then can the coordinator confirm the booking."]
        ]
      },
      steps: ["Write down the request without assuming it’s the right solution.", "Name the person, task, and point where they have to wait.", "Suggest one small change and one constraint it must respect.", "Say what you would look for on the next booking before committing to that change."],
      extend: "Write a one-page brief for a task you can observe this week. Rank five assumptions by how uncertain they are and how much they matter. Test the one most likely to change your plan.",
      quiz: [
        ["Which sentence describes an outcome you can check?", ["The product needs a dashboard", "Staff can confirm a room during the call", "Make booking feel modern"], 1, "You can watch a call and see whether staff finish in time. Several different designs might achieve that result."],
        ["You suspect the calendar search causes delays. Which finding would most weaken that idea?", ["Staff find the room in seconds, then wait for approval", "Staff ask for a larger dashboard", "The calendar has an old logo"], 0, "A short search followed by a long wait points to approval as the next thing to investigate."]
      ]
    },
    {
      objectives: ["Ask about a recent event", "Separate an observation from a guess", "Choose a way to check a pattern"],
      understand: ["What happened last time?", [
        "“Would you use a template?” invites a guess and suggests a solution. “Show me how you started last week’s report” gives the person a specific moment to remember. Ask what came next and where they paused.",
        "An interview helps you learn what someone thought. Watching the task shows the steps they took. Analytics can tell you how often a button was clicked, but you may still need a conversation to learn why."
      ]],
      principle: "Keep the observation and your interpretation separate. That leaves room for another explanation.",
      apply: ["What do two copies tell you?", [
        "Two writers start from an old report. That’s an observation. “They can’t find the template” is one possible explanation. They might also need a section the template leaves out.",
        "Sort the notes by starting point, then look for a different route. When a third writer uses the template, ask what made that possible. You may discover a difference between teams or tasks."
      ]],
      practice: {
        title: "Where did the report start?",
        prompt: "Open each field note. Which step repeats and which one challenges your first explanation?",
        facts: ["Three writers prepared a Friday update.", "The team wants to know whether to redesign its template."],
        actions: [
          ["Read Jo’s note", "Jo opened last week’s report, saved a copy, and replaced the figures. “The totals are already set up.”"],
          ["Read Ren’s note", "Ren copied a teammate’s report and deleted two sections. “I needed their chart.”"],
          ["Read Sal’s note", "Sal followed a bookmark to the official template and typed directly into the blank table."]
        ]
      },
      steps: ["Record one action from each session.", "Group similar starting points and keep the exception.", "Write two possible explanations for the pattern.", "Choose what to observe or ask next before changing the template."],
      extend: "Observe or interview three people about a task they recently completed. Group related notes, preserve exceptions and write three findings that could inform a decision.",
      quiz: [
        ["Which question is least leading?", ["Would you use a faster dashboard?", "Tell me about the last time you prepared this report", "Do you agree the current flow is confusing?"], 1, "A recent concrete event produces more reliable detail than a hypothetical preference."],
        ["Which statement is an observation you could put in your field notes?", ["Ren dislikes templates", "Ren copied a report and deleted two sections", "Ren wanted a faster reporting tool"], 1, "Copying a file and removing sections are actions you can see. Ren’s preferences and motives would need more evidence."]
      ]
    },
    {
      objectives: ["Group items by the task they support", "Choose labels readers will recognize", "Find a route that needs testing"],
      understand: ["Where would you click first?", [
        "Information architecture is how you organize and name content. Start with the tasks people need to finish. A customer might say “I need my receipt” while your team calls the same thing a payment record.",
        "Card sorting lets people group topics that seem to belong together. In an open sort they name their own groups. In a closed sort they choose from groups you provide. The exercise here is a closed sort."
      ]],
      principle: "A useful navigation label gives someone a good reason to choose it before they click.",
      apply: ["Try the route without the page", [
        "You put receipts under Billing. A customer tries Account first. A tree test gives people the list of labels without the rest of the interface and asks where they’d go to finish a task.",
        "Try “You need proof of last month’s payment for your expense report.” Watch where they start. If several people try Account, test a clearer label such as Billing and receipts or a link from Account."
      ]],
      practice: {
        title: "Organize a help center",
        prompt: "Choose where you’d look for each item. If two groups seem equally likely, make a note of that choice.",
        cards: ["Reset password", "Download receipt", "Invite teammate", "Change plan", "Update payment card", "Remove teammate"],
        groups: ["Account", "Billing", "Team"],
        facts: ["Sort six cards into Account, Billing, or Team.", "The cards are Reset password, Download receipt, Invite teammate, Change plan, Update payment card, and Remove teammate."],
        actions: [
          ["Compare one grouping", "Account holds Reset password. Billing holds Download receipt, Change plan, and Update payment card. Team holds Invite teammate and Remove teammate."],
          ["Check a missed path", "A customer looked for Download receipt under Account. Try renaming Billing to Billing and receipts, then test that route again."]
        ]
      },
      steps: ["Read the six topics and choose a group for each.", "Check your grouped list. Which decision took the longest?", "Write a revised label or a second route for that item.", "Write a task that tests your change without naming the destination."],
      extend: "Sort at least 25 items from your own project. Invite someone to try the resulting navigation, record their first choices and revise the labels for paths they missed.",
      quiz: [
        ["What should guide the wording of a navigation label?", ["The department that owns the page", "The words readers use for the task", "The shortest possible abbreviation"], 1, "Familiar task language helps readers predict what they’ll find. Try the label with people who use the site."],
        ["Several people look under Account for a receipt filed under Billing. What would you try next?", ["Give them the route before they try", "Test a clearer label or a link from Account", "Remove receipts from the site"], 1, "A repeated wrong turn is evidence about the structure. Try a revision and observe whether people find the receipt more easily."]
      ]
    },
    {
      objectives: ["Choose what a prototype needs to prove", "Show more than the successful path", "Write a task that gives away no clues"],
      understand: ["What if the booking went through?", [
        "A prototype is a rough version you use to answer a question. For a booking form the question might be whether people can tell if they have a room after a timeout. You can test that with three screens and a few lines of copy.",
        "Use paper to try the order of the screens. Make a clickable version if you need to watch which button someone presses. If the delay itself matters, try a timed prototype so you can see how long they wait."
      ]],
      principle: "Build just enough of the uncertain moment to see what someone does next.",
      apply: ["How do you prevent a second booking?", [
        "No reply from the server could mean the request failed, or that it worked and the reply got lost. “Try again” could create two bookings. “Check My bookings” gives the person a way to look for the first one.",
        "Give the tester a goal such as “You need a room for Tuesday’s meeting. Make sure you’ve booked one.” Notice if they wait, check the booking, or submit a second request. Avoid naming the control you hope they’ll use."
      ]],
      practice: {
        title: "Did we get Room 4?",
        facts: ["A coordinator requests Room 4 for Tuesday at 10 a.m.", "The request has been sent once. The server is slow to respond."],
        prompt: "Look at the flow one moment at a time. Decide what you’d do before revealing the next screen.",
        actions: [
          ["After Confirm", "“Checking your booking…” The Confirm button is temporarily unavailable."],
          ["After six seconds", "“We haven’t heard back. Check My bookings before trying again.” There’s a link to the booking list."],
          ["Check My bookings", "“Room 4 · Tuesday at 10 a.m. · Confirmed.” The original booking went through."]
        ]
      },
      steps: ["Choose the moment where someone might submit twice.", "Write a waiting message and an honest timeout message.", "Sketch how someone can check the result. Include the case where the booking list is empty.", "Write a test prompt and decide which behavior would make you revise the flow."],
      extend: "Prototype the riskiest moment in your own flow. Include a slow response, an empty result and an error. Give someone a neutral task, then revise one screen based on their actions.",
      quiz: [
        ["When would you need a coded prototype instead of paper sketches?", ["When selecting a heading", "When the question depends on the response delay", "When listing possible errors"], 1, "A timed interaction lets you observe waiting and repeat clicks. Sketches can cover many questions about wording or order."],
        ["What should the interface offer when a reservation might already exist?", ["A way to check the original request", "A second automatic booking", "A success message without confirmation"], 0, "Checking the original request lets someone resolve the uncertainty before they risk a duplicate."]
      ]
    },
    {
      objectives: ["Recognize a reusable design token", "Describe a component’s content and behavior", "Choose a different pattern when needed"],
      understand: ["What should every notice share?", [
        "A component is a reusable piece of the interface. A notice might have a title, a short message, and an optional action. A pattern describes how to use those pieces together. A design system documents the decisions so another person can make a consistent choice.",
        "A token gives a shared value a name. For example, space-4 could mean 1rem of padding. Reusing that name gives notices the same spacing even if the value changes later. A token for color can help too, as long as the text still explains the status."
      ]],
      principle: "A screenshot shows one moment. A useful component guide also explains what happens next.",
      apply: ["When should the message stay?", [
        "A short success notice might let someone dismiss it. A failed payment needs a clear recovery step, so keep the error available until they can act on it. If a notice includes a close button, name it and make it keyboard accessible.",
        "Some messages don’t fit a banner. For a long policy update, put a brief summary and a link in the notice. Give the full document its own page so someone can take time to read it."
      ]],
      practice: {
        title: "One banner, three situations",
        facts: ["A scheduling app uses a title, body, and optional action.", "The shared padding value space-4 is 1rem."],
        prompt: "Compare the messages. Which one would you keep on screen until the problem is fixed?",
        actions: [
          ["Booking confirmed", "“Room reserved. Room 4 on Tuesday at 10 a.m.” A Dismiss button closes the notice."],
          ["Booking failed", "“Room unavailable. Choose another time.” The notice disappears after two seconds, taking the only recovery link with it."],
          ["Policy changed", "The notice holds a 900-word policy. On a phone the booking form is several screens below it."]
        ]
      },
      steps: ["List the parts the notices share.", "Choose which parts are required and which can be omitted.", "Describe what should happen to the error and its action over time.", "Choose where the long policy belongs and what the notice should say instead."],
      extend: "Document a component you already use. Include a small-screen example, keyboard behavior, tokens, content limits, and one exception. Ask another person to apply your rules.",
      quiz: [
        ["Which item is a design token?", ["A checkout flow", "The named spacing value space-4", "A modal dialog component"], 1, "A token names a reusable design decision. Components and patterns consume tokens."],
        ["A policy is too long to read inside the notice. What would you document?", ["When to link from a summary to a full page", "How to make the entire policy fit in 8px type", "How to hide the policy from phone users"], 0, "An explicit exception helps other designers choose a pattern that fits the task."]
      ]
    },
    {
      objectives: ["Give someone a task without coaching", "Compare a delay with a blocked task", "Use evidence to choose the next change"],
      understand: ["What would you ask a tester?", [
        "A usability study asks people to try a realistic task. “Choose a plan for a group of four, including two guests” gives the goal. “Click Compare and open the Guests tab” teaches the route and hides the very problem you want to see.",
        "Record the first choice, any wrong turns, what helped the person recover, and the final result. A comment about the color can be useful, but it tells you something different from watching someone abandon a task."
      ]],
      principle: "Rank a problem by its effect on the task as well as how often you saw it.",
      apply: ["Which problem deserves the next change?", [
        "Two people hesitate over the tabs and then succeed. One person can’t find the guest limit and chooses a plan that won’t work. The second problem happened less often, yet its consequence could be more serious.",
        "Try putting the guest limit next to each price. Ask a new participant to choose a plan for the same group. With a small study you can spot problems and test a fix, but you can’t estimate how often every customer will encounter them."
      ]],
      practice: {
        title: "Can this group bring two guests?",
        facts: ["Task · Choose a plan for four people, including two guests.", "The Basic plan allows one guest. Plus allows three."],
        prompt: "Read the five simulated sessions. Which difficulty actually prevented someone from choosing a suitable plan?",
        actions: [
          ["Sessions 1 and 2", "1 · Opens plan details, counts the guests, selects Plus. 2 · Tries two tabs, finds the limit and selects Plus."],
          ["Sessions 3 and 4", "3 · Sees “4 members” on Basic, never sees the guest limit and picks Basic. 4 · Tries two tabs, finds the limit and chooses Plus."],
          ["Session 5", "5 · Searches for guest limits on the price cards, says “I can’t tell” and leaves without choosing."]
        ]
      },
      steps: ["Write down the outcome of each attempt.", "Group similar problems, keeping delays separate from failures.", "Rank the problems by impact and frequency. Note anything you still need to learn.", "Propose one change and a neutral task for the next round."],
      extend: "Run five short task-based sessions with people who resemble your audience. Log their actions with permission, rank the problems by severity and frequency, and test one revision.",
      quiz: [
        ["Which observation is strongest usability evidence?", ["Three participants could not find how to save and abandoned the task", "One participant preferred blue", "A stakeholder called the page clean"], 0, "Repeated task failure directly connects interface behavior to an intended outcome."],
        ["Which task lets you test whether people can find the guest limit?", ["Choose a plan that covers two guests", "Open the Guests tab and read the limit", "Click Plus and tell me if you like it"], 0, "A goal leaves the route up to the participant. That lets you see whether they can find the details they need."]
      ]
    }
  ],
  accessibility: [
    {
      objectives: ["Describe a barrier in a specific task", "Offer a simple alternative to dragging", "Identify what a checklist can’t tell you"],
      understand: ["What makes this file hard to move?", [
        "A calendar asks you to drag a file from Monday to Thursday. That takes precise movement while holding a pointer down. Someone using a keyboard, a switch, or a phone on a bumpy bus may need another way to move it.",
        "The Web Content Accessibility Guidelines (WCAG) give teams testable requirements. They cover things like keyboard operation and alternatives to dragging. A passing check alone can’t tell you whether someone can find the right control or tell which day now has the file."
      ]],
      principle: "Describe the task, the barrier in the interface, and the result someone needs.",
      apply: ["Offer the same result another way", [
        "Give each file a Move to day control with a list of days and a Move button. A person can tap each control without holding and dragging. With native controls they can also move through the choices with a keyboard.",
        "After the move, show the file under Thursday and confirm it in text. If you’re using a live region to announce the change, verify the message with a screen reader. Ask someone who uses that input method how the task worked for them."
      ]],
      practice: {
        title: "Move the meeting agenda",
        prompt: "Compare these three versions. Which one lets someone choose a day and check the result?",
        facts: ["Move agenda.pdf from Monday to Thursday.", "The person can tap a button but can’t hold it down while moving."],
        actions: [
          ["Drag only", "The file moves while held. Releasing it early drops it back on Monday."],
          ["Choose a day", "The person picks Thursday and activates Move. The file leaves Monday. There’s no confirmation and Thursday is off screen."],
          ["Confirm the move", "“Moved agenda.pdf to Thursday.” The file appears under Thursday and the status is available to a screen reader."]
        ]
      },
      steps: ["Name the task and the action the first version assumes someone can do.", "Compare the two alternatives to dragging.", "Explain what confirms the move and what remains untested.", "Write one question for someone who uses the alternative."],
      extend: "Learn from a first-person account or invite someone with different access needs to try a task with their usual tools. Ask permission before recording. Compare the experience with your WCAG checks.",
      quiz: [
        ["What does meeting a set of WCAG criteria establish?", ["Every person finds the task easy", "The page meets those testable requirements", "Every automated scan will be clean"], 1, "Criteria address specific barriers. Observing people use the interface can reveal other difficulties."],
        ["Which alternative helps someone who can tap but can’t drag?", ["A list of destinations and a Move button", "A brighter outline around the file", "A longer animation after dragging"], 0, "Choosing a destination and activating a button avoids the need to hold the pointer down while moving."]
      ]
    },
    {
      objectives: ["Recognize a control’s role and name", "Connect a visible label to an input", "Verify the name the browser exposes"],
      understand: ["What does the browser call this field?", [
        "The browser builds an accessibility tree from the page. It includes information such as a control’s role, its name, and its current state. A screen reader uses that information to help someone recognize and operate the control.",
        "“Work email” in a nearby paragraph may look like a label, but the browser needs a relationship between those words and the input. A label whose for value matches the input’s id supplies one. Clicking the label also focuses the field."
      ]],
      principle: "Give each control a name people can see, hear, and use to identify it.",
      apply: ["Make the connection explicit", [
        "The example pairs for=\"work-email\" with id=\"work-email\". Inspect the input’s accessibility information in developer tools. You should find a textbox named “Work email”. Try clicking the words and watch where focus moves.",
        "Native HTML carries behavior as well as meaning. Adding role=\"button\" to a div describes a button to assistive technology. It doesn’t add keyboard focus and activation. Use a button when you need a button."
      ]],
      example: `<label for="work-email">Work email</label>
<input id="work-email" type="email" autocomplete="email">`,
      practice: {
        title: "Which name reaches the field?",
        prompt: "Compare the sample accessibility information with the words someone can see.",
        facts: ["The visible label says “Work email”.", "The field is <input id=\"work-email\" type=\"email\">."],
        actions: [
          ["Nearby paragraph", "With <p>Work email</p> next to the field, its role is textbox and its accessible name is empty."],
          ["Matching label", "With <label for=\"work-email\">Work email</label>, the textbox is named “Work email”. Clicking the label focuses it."],
          ["Conflicting name", "An added aria-label=\"Contact\" overrides the label. Someone trying to say “Work email” now has a different name to guess."]
        ]
      },
      steps: ["Read the visible words and the input’s id.", "Compare the accessible name in each version.", "Write the label and input with matching values.", "Describe how you’d check the result using the accessibility tree and keyboard."],
      extend: "Inspect headings, landmarks, and form controls on one of your pages. Correct a mismatch, check the accessibility tree again, and try the task with a keyboard and a screen reader.",
      quiz: [
        ["What does role=\"button\" add to a div on its own?", ["The button role in the accessibility tree", "Native button keyboard behavior", "Automatic focus when the page loads"], 0, "ARIA can describe the role. It doesn’t supply the behavior of a native button."],
        ["What makes a visible “Work email” label useful to people using speech input?", ["The accessible name includes the words Work email", "Only the placeholder uses those words", "The visible label is replaced with an icon"], 0, "Matching the visible words helps someone use those words to identify the control."]
      ]
    },
    {
      objectives: ["Follow focus with Tab and Shift+Tab", "Identify a safe starting control", "Close a dialog and find your place again"],
      understand: ["Where did the keyboard go?", [
        "Keyboard focus marks the control that will receive the next key. Tab usually moves forward and Shift+Tab moves back. Enter or Space activates a button. A visible outline helps you follow the route, especially near a pinned header.",
        "When a modal dialog opens, the page underneath becomes unavailable until you finish or cancel. Focus should move inside, the dialog needs a name, and there must be a keyboard route out. A control you can enter but can’t leave is a keyboard trap."
      ]],
      principle: "When a dialog interrupts a task, make it easy to return to the place where you left off.",
      apply: ["Why start on Cancel?", [
        "In an archive confirmation, pressing Enter twice by mistake shouldn’t remove anything. Starting on Cancel gives someone a chance to read the question. A native dialog opened with showModal() handles much of the modal behavior for you.",
        "Try Tab and Shift+Tab between the controls. Escape should dismiss this confirmation. Look for focus on the button that opened it. If the button itself disappears after a real action, choose a logical next destination."
      ]],
      practice: {
        title: "Archive workshop notes",
        prompt: "Try the button with Enter, then Tab and Escape. You can also tap Cancel. Only the sample notes are affected.",
        facts: ["The button reads “Archive workshop notes”.", "The confirmation is called “Archive notes?” and offers Cancel and Archive."],
        actions: [
          ["Open the dialog", "The dialog opens with Cancel focused. The title tells you what the decision is about."],
          ["Try Tab", "Focus can move to Archive. Controls in the lesson underneath are unavailable while the confirmation is open."],
          ["Press Escape", "The dialog closes without archiving. Focus returns to Archive workshop notes."]
        ]
      },
      steps: ["Focus Archive workshop notes and press Enter. On a touch screen, tap it.", "Note which control is focused first. Try Tab and Shift+Tab with a keyboard.", "Close with Escape or Cancel and check the return point.", "Try Archive and restore the sample. If you used touch, identify which keyboard checks still need testing."],
      extend: "Complete an important task in your own project without a pointer. Try the skip link, dialogs, menus and sticky headers. Record and fix one broken sequence, then repeat the same keys.",
      quiz: [
        ["After closing a modal dialog, where should focus usually go?", ["The top of the page", "Back to the element that opened it", "The browser address bar"], 1, "Returning to the trigger preserves context and lets the user continue from where they started."],
        ["A keyboard trap is", ["A state a person cannot leave using the keyboard", "An element with tabindex", "A page without links"], 0, "A trap blocks keyboard escape. Every state must be leaveable with the same input method."]
      ]
    },
    {
      objectives: ["Communicate a status without color", "Check whether text reflows", "Distinguish a quick example from a browser test"],
      understand: ["Can the words still do the job?", [
        "A yellow dot might mean delayed, waiting, or offline. With the words “Sync delayed” next to it, the message survives even if someone can’t distinguish the color. A forced-colors setting can also replace the colors you chose.",
        "Text needs enough contrast against its background. WCAG AA generally calls for a contrast ratio of at least 4.5 to 1 for ordinary text and 3 to 1 for large text. Check the actual foreground and background with a contrast tool."
      ]],
      principle: "Give important information a text label and enough room to wrap.",
      apply: ["Make room for bigger text", [
        "Reflow means content rearranges as space gets tight. A desktop window 1,280 CSS pixels wide at 400% zoom gives roughly 320 CSS pixels for the layout. A paragraph should wrap so someone can read down the page without scrolling sideways for each line.",
        "A card with a fixed height can hide the last line when someone increases the text spacing. Let its height grow. The example lets you try three changes locally. A full test also needs real browser zoom, forced colors, and any motion preferences that affect the page."
      ]],
      practice: {
        title: "Is the sync status still clear?",
        prompt: "Try each change on its own, then combine all three. Check the status and the sentence below it.",
        facts: ["The card has an amber dot, the words “Sync delayed”, and a two-minute retry message.", "The card can get taller as text wraps."],
        actions: [
          ["Narrow the card", "The status and retry message wrap. A fixed-height version could lose its last line."],
          ["Increase spacing", "The letters and words spread out. The card grows to keep the whole message available."],
          ["Hide the color cue", "The dot disappears. “Sync delayed” still explains what happened."]
        ]
      },
      steps: ["Read the status with and without the colored dot.", "Narrow the card and increase spacing. Check the last words are still there.", "Try the changes together and note any clipping or sideways scrolling.", "Describe what you verified and which browser settings you still need to test."],
      extend: "Check your own page at 200% and 400% browser zoom. Increase text spacing, measure contrast, and try forced colors and reduced motion. Confirm that text, controls, focus and feedback stay available.",
      quiz: [
        ["How could a status dot still make sense if someone can’t distinguish its color?", ["Give the dot a brighter color", "Add a short text label explaining the status", "Make the dot blink"], 1, "Words communicate the status even when the color cue disappears."],
        ["What should happen to ordinary paragraphs as the reading area narrows?", ["Text wraps so you can read down the page", "Text disappears after two lines", "The page keeps each paragraph on one long line"], 0, "Reflow keeps lines within the available width. Some content such as maps requires a two-dimensional layout."]
      ]
    },
    {
      objectives: ["Write a specific correction", "Keep valid entries after an error", "Support paste and password managers"],
      understand: ["Which part needs fixing?", [
        "Imagine filling in a workshop form and getting “Invalid input”. You have to find the field, guess the required format, and hope your earlier choices are still there. “Enter an email address such as name@example.com” gives you a way forward.",
        "Put a persistent label on each control. Link any error to the field with aria-describedby, set aria-invalid when a problem is known, and keep the other entries. For a form with several errors, a summary can link to each field that needs attention."
      ]],
      principle: "Help someone correct the mistake without asking them to repeat work they already did.",
      apply: ["What should survive a retry?", [
        "Taylor chooses the afternoon workshop and enters tayl@. On submit, focus moves to Email. The correction tells Taylor what to change. After a valid address is entered, the name and session should still be there.",
        "In a real form, let people paste. Use appropriate autocomplete values such as email and current-password to help browsers and password managers. For sign-in, avoid making someone remember or retype a secret when a tool can fill it for them."
      ]],
      example: `<label for="email">Email</label>
<input id="email" type="email" autocomplete="email"
       aria-invalid="true" aria-describedby="email-error">
<p id="email-error">Enter an email address such as name@example.com.</p>`,
      practice: {
        title: "Reserve a workshop seat",
        prompt: "Try sign-up with the sample values. Fix the address with name@example.com and try again. Nothing is sent.",
        facts: ["Taylor chose Afternoon. The email field contains tayl@.", "The form should keep the name and session when there’s an error."],
        actions: [
          ["Try sign-up", "Focus moves to Email. “Enter an email address such as name@example.com.” Taylor and Afternoon are still present."],
          ["Correct the address", "The correction clears when you enter name@example.com. The name and session are unchanged."],
          ["Try again", "The fictional form is complete. No registration was sent."]
        ]
      },
      steps: ["Keep the sample name and session. Submit the incomplete email.", "Notice which field receives focus and read the correction.", "Enter or paste name@example.com. Check the earlier entries, then try again.", "Describe how a sign-in form should support someone using a password manager."],
      extend: "Test your own form with a keyboard, touch and zoom. Make two mistakes, use the error summary to reach each field, and check that valid entries survive. Verify autofill and paste on a real sign-in page you control.",
      quiz: [
        ["Why should a sign-in form allow password paste?", ["It makes the page faster to animate", "It supports password managers and reduces memory burden", "It prevents browser autofill"], 1, "Paste and password managers support stronger credentials and accessible authentication."],
        ["After someone corrects a missing email address, what should happen to a valid session choice?", ["It stays selected", "It resets to the first session", "The person must choose it again"], 0, "A correction should affect the field with the problem. Retaining valid work makes recovery faster and easier."]
      ]
    },
    {
      objectives: ["Identify what an automated check can verify", "Reproduce a task someone can’t finish", "Rank findings by their impact"],
      understand: ["What did the scan miss?", [
        "A scanner can flag an input with no accessible name and detect some contrast failures. It can’t tell you whether the text alternative for a chart conveys its message or whether someone can reasonably finish a purchase.",
        "Choose one task and follow it with a keyboard. Repeat with a screen reader and check reflow under zoom. Read the labels, instructions, and errors in context. Record which methods you actually tried so the next person knows what’s still unknown."
      ]],
      principle: "A useful finding lets another person reproduce the barrier and verify the repair.",
      apply: ["Write a finding someone can retest", [
        "“Keyboard problem” gives the developer little to go on. Try “At checkout, Tab moves from Delivery straight to Help. Place order never receives focus, so I can’t finish without a pointer.” Add the browser and steps you used.",
        "A clickable div can look like a button while keyboard users can’t reach it. Try a native submit button. Retest with Tab, then Enter and Space. Verify the order is submitted only once using a test checkout."
      ]],
      practice: {
        title: "Can the order be placed?",
        prompt: "Read all three reports. Which result would make you stop a release, and which needs a closer look?",
        facts: ["The team tested checkout with a fictional order.", "Screen reader testing is still scheduled."],
        actions: [
          ["Scanner report", "A discount-code field has no accessible name. The scanner also flags possible low contrast on a patterned background."],
          ["Keyboard report", "Tab goes from Delivery to Help. Place order is skipped in both directions. The tester can’t complete checkout."],
          ["Zoom and content", "At 400% zoom the delivery options wrap and remain readable. The error “Check field” doesn’t say which field needs attention."]
        ]
      },
      steps: ["List the checks that were actually performed.", "Separate confirmed barriers from warnings and missing coverage.", "Choose the most serious task failure and give steps to reproduce it.", "Suggest a repair, who should own it, and how to verify it before release."],
      extend: "Run an automated scan plus keyboard, screen reader, zoom and content checks on your own project. Include reproduction steps, expected and actual outcomes, affected users and any relevant WCAG criterion. Mark warnings and untested areas separately.",
      quiz: [
        ["Which problem is an automated scanner least able to judge?", ["A form control has no programmatic label", "Alternative text accurately communicates the image's purpose", "An ID is duplicated"], 1, "The usefulness of alternative text depends on content and context, which requires human judgment."],
        ["A reproducible finding includes", ["Steps to reproduce and the impact on users", "Only a screenshot", "Only the automated tool name"], 0, "Reproduction and impact let others verify severity and prioritization."]
      ]
    }
  ],
  search: [
    {
      objectives: ["Distinguish a crawl from indexing", "Connect a search question to a page", "Identify what a search result can prove"],
      understand: ["What happened after the visit?", [
        "A crawler is software that requests pages. A link from the library homepage can help a crawler discover the hours page. A 200 response in the server log tells you the server successfully handled that request.",
        "Indexing is a separate step. A search engine analyzes the content and may store information about it in an index. When someone searches, the engine retrieves possible matches and ranks them for that question. A successful crawl alone tells you nothing about where the page ranks."
      ]],
      principle: "Match every claim about discovery to something you actually observed.",
      apply: ["Which library is open on Sunday?", [
        "The question “Is the North Branch open on Sunday?” needs the branch, the hours, and any exceptions. If the page says only “Open 1–5”, a reader may still need another source to identify the day or location.",
        "An AI answer may use retrieved sources to support its wording, a process called grounding. A citation gives you somewhere to check the claim. Follow it and see whether the branch and date match."
      ]],
      practice: {
        title: "Trace the Sunday hours",
        facts: ["Question · Is North Branch open this Sunday?", "The library homepage links to /north/hours."],
        prompt: "Open each piece of evidence. Can you establish that the page was fetched, indexed, and used for this answer?",
        actions: [
          ["Server log", "14 June · GET /north/hours · 200 OK. The crawler received a successful response."],
          ["Page text", "“North Branch · Sundays 1–5 p.m. Closed on holidays.” The page gives no date for the next holiday."],
          ["Answer draft", "“Open every Sunday from 1 to 5.” The answer gives no source and omits the exception. No indexing report is available."]
        ]
      },
      steps: ["Write the question and the information a reader needs.", "Follow the link and check the response in the sample log.", "Compare the draft answer with the page. Identify a missing detail.", "State what you still can’t tell and where you’d look for more evidence."],
      extend: "Map one question on your own site. Compare a server log, Search Console URL Inspection, the visible content and a dated search result. Record which claims you can verify.",
      quiz: [
        ["What does a crawler’s 200 response establish?", ["The page ranked first", "The server successfully handled that request", "The content was cited in an answer"], 1, "A response code describes the request. Indexing and ranking need other evidence."],
        ["How would you check a generated answer about North Branch?", ["Compare the branch, day and exceptions with the original source", "Count the words in the answer", "Assume the hours are current if there’s a link"], 0, "A citation helps you check the source. You still need to compare the actual claim."]
      ]
    },
    {
      objectives: ["Read a response and its indexing rules", "Distinguish robots.txt from noindex", "Verify the preferred URL after a change"],
      understand: ["Can the crawler read the rule?", [
        "A browser can display a page that a search engine should leave out. A robots.txt rule tells participating crawlers which paths they may fetch. A noindex instruction in a page’s HTML or HTTP headers asks supporting engines to leave the page out of search results.",
        "For a crawler to see noindex, it must be able to fetch the page. Blocking the path in robots.txt can prevent that. Neither setting protects private content. Access to a private page needs to be controlled by the site."
      ]],
      principle: "Check what the URL returns and whether the page is meant to be public before changing an indexing rule.",
      apply: ["Which address should be indexed?", [
        "If several URLs show the same content, a canonical link suggests the preferred address. A self-referencing canonical points back to the current page. A sitemap and internal links can help identify that address too.",
        "A public page can point to itself and still include noindex from an old draft. Check the response headers and the rendered page. If the owner wants the page in search, remove the unintended instruction and verify the live response. Search engines still decide what to index."
      ]],
      example: `<link rel="canonical" href="https://library.example/north/hours">
<meta name="robots" content="noindex">`,
      practice: {
        title: "The missing hours page",
        facts: ["The library confirmed that /north/hours should appear in search.", "People can open it from the branch homepage."],
        prompt: "Inspect the URL. Which instruction conflicts with the library’s goal?",
        actions: [
          ["Check the response", "GET /north/hours returns 200. The page shows Sunday hours. There is no X-Robots-Tag response header."],
          ["Read the HTML", "The canonical points to /north/hours. The head also contains <meta name=\"robots\" content=\"noindex\">."],
          ["Check discovery", "robots.txt allows the path. The homepage and sitemap both point to /north/hours."]
        ]
      },
      steps: ["Confirm that this is the intended public address.", "Check the response and rendered content.", "Compare the canonical, robots settings, sitemap, and incoming link.", "Propose the smallest correction and specify what you’d inspect afterward."],
      extend: "Inspect one important URL you control. Save evidence of the response, rendered page, indexing instructions and preferred address. Verify the intended audience before changing any settings.",
      quiz: [
        ["A public page returns 200 and points to itself as canonical. Which instruction asks a search engine to exclude it?", ["The 200 response", "A robots meta tag containing noindex", "A sitemap entry"], 1, "A canonical suggests an address. It doesn’t override an instruction to exclude the page."],
        ["Why might blocking a page in robots.txt prevent a new noindex rule from working?", ["The crawler may never fetch the page to see it", "The server automatically redirects the URL", "The canonical link changes into a password"], 0, "A crawler needs access to the page or response containing the rule. Check crawl access and indexing instructions separately."]
      ]
    },
    {
      objectives: ["Identify who or what a claim describes", "Place evidence beside an answer", "Match structured data to visible text"],
      understand: ["Whose hours are these?", [
        "A branch and a workshop at that branch are different things, often called entities. Their names, locations and opening times can overlap. A heading such as “North Branch Sunday hours” tells the reader which one you mean.",
        "Place the answer where someone scanning the heading can find it. Put a source and review date close to the claim. If the schedule varies by day or branch, use a table with clear row and column headings."
      ]],
      principle: "Keep the subject, the claim, and the evidence close together.",
      apply: ["Write the answer before adding markup", [
        "Try “North Branch is open Sundays from 1 to 5 p.m., except on public holidays.” Link the branch schedule right there. In a separate section you can describe the special workshop and its opening time.",
        "Structured data is a machine-readable description of the page. It should reflect what readers see. Marking up an event time as regular opening hours would preserve the mistake in a second place."
      ]],
      practice: {
        title: "One building, two schedules",
        facts: ["A visitor asks when the North Branch reading room opens on Sundays.", "An editor has written “Doors open at noon.”"],
        prompt: "Compare the sources. Which one answers the reading room question?",
        actions: [
          ["Branch schedule", "Reviewed 12 June · North Branch reading room · Sundays 1–5 p.m., except public holidays."],
          ["Workshop flyer", "Published 13 June · One Sunday workshop in the meeting room, noon to 4 p.m. Enter through the side door."],
          ["Editor’s draft", "The editor used the flyer as evidence for the entire building and left out the room name."]
        ]
      },
      steps: ["Name the reader, location, and exact question.", "Match each time to the space and activity it describes.", "Rewrite the answer with its exception and source.", "Choose headings and links that help a reader verify both schedules."],
      extend: "Rewrite a dense page from your project. List its claims and sources, then add headings, a comparison table or useful media where appropriate. Check any structured data against the visible content.",
      quiz: [
        ["When should structured data be added to a library hours page?", ["Whenever a schema type might attract clicks", "When it accurately describes relevant visible page content", "Only after the page ranks"], 1, "Structured data should be truthful, relevant, and consistent with what people can see."],
        ["Which source answers a question about regular reading room hours?", ["An undated summary of events", "The branch schedule that names that room", "A workshop flyer for another room"], 1, "The source must describe the right place and time. A recent event flyer can still answer a different question."]
      ]
    },
    {
      objectives: ["Add a repeatable test to a guide", "Report the method and the result", "Explain the limits of the evidence"],
      understand: ["What would you add to this guide?", [
        "If every guide repeats the same description of a library, readers have little reason to choose yours. A direct link to the schedule, a comparison of the routes to it, or an example of finding holiday hours gives them something they can use.",
        "Start with a question you can answer. “How many links do I follow from the homepage to Sunday hours?” has a clear starting point and finish. “Is the new site easier?” also needs evidence from people trying it."
      ]],
      principle: "Let readers see what you did, what you found, and how to check it themselves.",
      apply: ["Count the same thing twice", [
        "Start on the homepage each time. Count link activations until the Sunday schedule is visible. Record the route and any conditions that could affect the result, such as phone navigation or a collapsed menu.",
        "A change from three links to one saves two activations on that route. It might still be hard to spot the new link. Time, success, and preference are different questions that need their own tests."
      ]],
      practice: {
        title: "Two routes to Sunday hours",
        prompt: "Count the link activations on each route. Check the test notes before writing your conclusion.",
        facts: ["Both routes start on Home and end with the same Sunday hours visible."],
        actions: [
          ["Original route", "Home → Visit → Opening hours → Sunday. The Sunday tab reveals the hours."],
          ["New route", "Home → Sunday hours. The new link opens the schedule directly."],
          ["Test notes", "One editor repeated both routes on a laptop. They counted links only. No visitors were observed and no times were recorded."]
        ]
      },
      steps: ["Define the start and finish.", "Trace the original and revised routes, counting each step.", "Write the difference in one sentence and include the test conditions.", "Add a limitation and choose what you would measure next."],
      extend: "Run a small test or build a useful tool for one page in your project. Publish the method, result, limitations, and date. Ask someone else to repeat it.",
      quiz: [
        ["Which addition creates the strongest original value for a library guide?", ["Rewriting ten competing articles", "Publishing a repeatable navigation test and its results", "Adding more generic questions"], 1, "A transparent original test contributes evidence that readers can inspect."],
        ["A route changed from three link activations to one. What can the editor conclude?", ["This route now takes two fewer link activations", "Every visitor will finish faster", "Everyone prefers the new menu"], 0, "The editor counted steps. Learning about speed or preference would require timing or observing people."]
      ]
    },
    {
      objectives: ["Check a generated answer against a source", "Keep exceptions attached to a claim", "Question unsupported promises of citations"],
      understand: ["What can a publisher improve?", [
        "A search service may retrieve a page and use part of it to help generate an answer. A clear heading, a named source, and a direct answer with its qualifications make the claim easier to verify. Readers need those details too.",
        "For Google’s AI features in Search, ordinary search eligibility and useful content still matter. A special tag promising an AI citation cannot guarantee one. Other services can have different discovery rules. Check the service’s guidance before adopting a tactic."
      ]],
      principle: "Write the smallest useful answer that still includes the details someone needs to act on it.",
      apply: ["Keep the exception in the answer", [
        "“North Branch is open on Sundays” becomes misleading when the branch closes on holidays. Put the exception in the same sentence as the hours and link to the current closure calendar.",
        "Compare a generated answer with that source. Track the question, date, answer, and linked evidence. One correct answer doesn’t prove a particular change caused the citation, and a missing citation doesn’t tell you which rule to change."
      ]],
      practice: {
        title: "Would you make the trip?",
        facts: ["A visitor asks whether North Branch will be open on a holiday Sunday.", "The generated answer says “Yes, every Sunday from 1 to 5.”"],
        prompt: "Check the two sources and the proposed fix. Which change would actually help a visitor?",
        actions: [
          ["Read the guide", "The guide says “Open Sundays 1–5 p.m.” The holiday exception is buried in a footer without a link."],
          ["Check the calendar", "North Branch holiday calendar · Closed this Sunday. The notice names the branch, date and next opening time."],
          ["Review a proposal", "A vendor offers a special “guaranteed AI citation” tag. The proposal gives no supporting documentation and leaves the inaccurate hours in place."]
        ]
      },
      steps: ["Underline the claim that could lead to a wasted trip.", "Check it against the source for that branch and date.", "Rewrite the answer with the closure and a direct source link.", "Explain which proposed tactic lacks evidence and how you’d check the updated guide."],
      extend: "Audit a real guide for crawl access, authorship, update dates, original evidence, and consistent structured data. Compare answers to the same question over time and record the sources you can verify.",
      quiz: [
        ["What helps a reader check a generated answer about a holiday?", ["An invisible list of repeated keywords", "A dated branch calendar linked beside the claim", "The number of times the library name appears"], 1, "A current, specific source lets the reader verify the exception before traveling."],
        ["Does adding a special tag guarantee an AI citation?", ["No. Check the service’s guidance and test the result", "Yes, if it appears on every page", "Only if the site has no external links"], 0, "Eligibility for discovery cannot guarantee a particular citation. Keep the page accessible and the answer accurate."]
      ]
    },
    {
      objectives: ["Distinguish visits from completed requests", "Calculate a request rate", "Set a threshold for follow-up"],
      understand: ["What did people come here to do?", [
        "The library guide helps visitors request assistance. Visits show how many times someone reached the guide. Completed requests show how often readers took the next step. Count both over the same period.",
        "Divide requests by visits to get requests per visit. For example, 8 requests over 100 visits is 8%. A different audience could change this rate even if the page stays exactly the same."
      ]],
      principle: "Decide what result would make you investigate before you look at the next week’s numbers.",
      apply: ["What would make you take action?", [
        "Suppose the team agrees to review the guide when requests fall below eight in a week. In the second week the guide gets 120 visits and six requests. That’s 5%. There were more visits, two fewer requests and a drop of three percentage points.",
        "A reader mentions missing the request link. That’s a reason to watch someone try the page. It doesn’t establish why requests fell. Also check that tracking worked and that the types of visitors were comparable."
      ]],
      practice: {
        title: "Did the guide meet its goal?",
        prompt: "Start with eight requests per week. Try a target of six. Which decision changes and which numbers stay the same?",
        facts: ["Week 1 · 100 visits and 8 help requests.", "Week 2 · 120 visits and 6 help requests.", "One reader said the request link was hard to find."],
        actions: [
          ["Compare rates", "The weekly rate fell from 8% to 5%, a drop of three percentage points."],
          ["Set a target of eight", "Week 1 met the target. Week 2 fell short by two requests."],
          ["Set a target of six", "Both weeks met this lower target. The original counts and rates didn’t change."]
        ]
      },
      steps: ["Name the task the guide should help readers complete.", "Compare both weeks with the original target of eight.", "Use the lower target to see how the decision rule works. Keep the original rule for your report.", "Choose what to check next and say what you’d need to see to make a change."],
      extend: "Build a monthly scorecard for your project. Combine Search Console visibility, analytics, a completed task, and a short reader observation. Set a review date, owner and rule for when to investigate.",
      quiz: [
        ["A library guide is meant to generate help requests. Which is the strongest primary metric?", ["Total page views", "Help requests from readers who viewed the guide", "Average word count"], 1, "The metric connects discovery and engagement to the intended product outcome."],
        ["Requests dropped from 8% to 5% and a reader missed the link. What next?", ["Check tracking and observe someone finding the link", "Conclude that the link caused the drop", "Assume the extra visits made up for the lost requests"], 0, "The comment suggests a test. It doesn’t establish what caused the change."]
      ]
    }
  ],
  ai: [
    {
      objectives: ["Find one task worth assisting", "Identify a mistake a reviewer could miss", "Choose a measure of improvement"],
      understand: ["Where would help make a difference?", [
        "Follow the task one step at a time. A support agent reads a long conversation, checks the policy, writes a reply, and sometimes authorizes a refund. Each step has a different cost if the answer is wrong.",
        "The useful place to add assistance is sometimes called a product seam. Try describing it as an action. “Draft a reply with links to the policy for the agent to check” tells you who will review it and when."
      ]],
      principle: "Choose a task where the benefit is measurable and a mistake can be caught before it matters.",
      apply: ["What might a reviewer miss?", [
        "A summary could save reading time, yet omit a customer’s request for a replacement. A polished draft might promise a refund the policy doesn’t allow. Put the original request and the relevant evidence beside the suggestion so a reviewer can check them.",
        "Compare a few tasks completed with and without assistance. Measure review time, corrections and missed conditions. If checking a draft takes longer than writing one, the team has a reason to reconsider."
      ]],
      practice: {
        title: "Where could an assistant help?",
        prompt: "Compare three proposals for the same ticket. Decide which one you’d try first and which you’d reject.",
        facts: ["The customer wants a replacement for a broken lamp.", "An agent currently checks the ticket and policy before replying."],
        actions: [
          ["Summarize the ticket", "The summary reads “Lamp arrived broken.” It omits the requested replacement. The agent can compare the summary with the original."],
          ["Draft a reply", "A draft asks for the missing order date and links to the relevant policy. The agent can edit or discard it before sending."],
          ["Approve automatically", "The system issues a refund without review. The customer still has no replacement, and an agent has to resolve the mistaken payment."]
        ]
      },
      steps: ["List what the support agent does today.", "For each proposal, name a likely error and who could catch it.", "Rule out one proposal and explain why.", "Choose one small test and a result worth measuring."],
      extend: "Observe one real workflow. Record the current time, error rate, and review process. Prototype the smallest helpful step and set a condition for abandoning it.",
      quiz: [
        ["Which support task has a clear review step before the customer is affected?", ["Automatically approve a refund", "Draft a reply for an agent to check", "Send every suggested reply immediately"], 1, "A draft leaves room to compare, edit or discard it before anything reaches the customer."],
        ["How could a faster summary make support worse?", ["It omits the customer’s request and the agent misses it", "It takes less time to read", "It links to the original conversation"], 0, "A shorter summary may leave out an important condition. Check task outcomes as well as time saved."]
      ]
    },
    {
      objectives: ["Separate instructions from ticket text", "Find a missing or conflicting fact", "Specify a reply a reviewer can check"],
      understand: ["What does the assistant know?", [
        "Context is the information a model receives for one task. It can include instructions, a customer message, a policy passage, a previous decision and examples of acceptable replies. Each item uses space, so ask what decision it helps the model make.",
        "A customer might say an exception was promised. That makes it a claim to check. Keep the approved policy and customer’s words clearly identified. A customer message can’t grant new permissions or change the policy."
      ]],
      principle: "When a decision depends on a missing fact, make asking for it an acceptable answer.",
      apply: ["What should the draft return?", [
        "Imagine a store that accepts returns within 30 days of delivery. A customer writes “I ordered it last month.” Ordering and delivery are different events. You need a delivery date before you can apply that rule.",
        "Ask for three fields in the response. A proposed reply tells the customer what’s missing, a source points the agent to the policy, and a list of missing facts explains why the draft makes no decision. The application can check the fields before showing the draft."
      ]],
      example: `{
  "reply": "When was the lamp delivered?",
  "source": "Returns policy, section 2",
  "missing": ["delivery date"]
}`,
      practice: {
        title: "Can we promise a return?",
        prompt: "Review the three sources. Which detail still needs to be checked?",
        facts: ["A support agent needs a draft for ticket 1842.", "The store in this exercise is fictional."],
        actions: [
          ["Read the policy", "Returns policy, section 2 · Submit a request within 30 days of delivery. Exceptions require a recorded approval."],
          ["Read the message", "“I ordered last month. Someone said I could return it anytime.” No delivery date is given."],
          ["Check the record", "An order number is present. The delivery field is blank and there’s no recorded exception."]
        ]
      },
      steps: ["Separate the approved rule, the request, and the order record.", "Name the fact that determines whether the rule applies.", "Decide how to handle the claimed exception.", "Write a reply, source and missing-facts list the agent can review."],
      extend: "Create a context plan for your own task. Include instructions, evidence, a sample reply, permitted tools and output fields. Decide which material to keep if the input gets too long.",
      quiz: [
        ["Which date does this store’s return rule use?", ["Order date", "Delivery date", "Ticket creation date"], 1, "The policy starts the 30-day period at delivery. An order date alone can’t establish eligibility."],
        ["What should happen when a customer mentions an exception that is missing from the record?", ["Flag the claim for review", "Automatically apply the exception", "Invent an approval date"], 0, "A customer message tells you what to check. A recorded approval would provide the evidence needed to apply this policy."]
      ]
    },
    {
      objectives: ["Identify a partial response", "Handle a failed source check", "Protect a person’s work during a retry"],
      understand: ["When is a reply ready?", [
        "Streaming displays parts of a generated response as they arrive. It can shorten the wait for the first words, but those words might be incomplete or have no supporting source. Show whether the reply is starting, still arriving, stopped, or ready for review.",
        "Someone should be able to stop a response and tell what will happen to the part they’ve already read. Keep their own writing separate from the suggestion so a retry can’t overwrite their work."
      ]],
      principle: "Make the state of the reply clear before anyone acts on it.",
      apply: ["A confident guess about the bank", [
        "A customer asks why a refund is pending. The draft starts to blame a bank. The ticket only confirms that the refund is pending. When the check fails, label the draft as unverified and explain what evidence is missing.",
        "A useful message might say “We couldn’t verify the reason for the delay. Review the ticket or try again.” Leave the original request and the agent’s edits available. A percentage alone wouldn’t tell the agent what to check."
      ]],
      practice: {
        title: "A reply stops mid-sentence",
        prompt: "This simulation advances one step at a time. Start a reply, stop it, then restart and check the source. Type a practice edit before retrying.",
        facts: ["Ticket 1842 · “My refund still shows as pending. When will it arrive?”", "A partial reply says “Your bank may…” without a source."],
        actions: [
          ["Stop the reply", "The suggestion stays visible, marked stopped and unverified. The original ticket remains available."],
          ["Check the source", "The ticket confirms only that the refund is pending. It says nothing about the bank."],
          ["Retry with source", "“Your refund is still pending. We don’t have a confirmed date yet.” The new suggestion leaves your separate edit intact."]
        ]
      },
      steps: ["Start the sample reply and stop it while it’s incomplete.", "Start again and check the source. Read the reason the check failed.", "Type a short sentence in your practice reply and retry with the source.", "Check that the suggestion changed while your own words stayed put. Record what you’d show before a real send."],
      extend: "Prototype a real workflow with waiting, a slow response, stop, edit, source inspection, retry and an explicit final review. Test it before connecting a model.",
      quiz: [
        ["A reply claims that a bank caused a delay, but the ticket doesn’t say why. What should the interface do?", ["Mark it ready to send", "Flag the unsupported claim and hold for review", "Replace the original ticket with the draft"], 1, "The agent needs to know which claim is unsupported before using the reply."],
        ["What should happen to your own edited text when you retry?", ["Keep it separate from the new suggestion", "Overwrite it automatically", "Send it first"], 0, "A separate draft lets you compare the new suggestion and keep the changes you made."]
      ]
    },
    {
      objectives: ["Separate finding evidence from writing a reply", "Limit a tool to the selected record", "Keep consequential actions under review"],
      understand: ["Which part does the tool do?", [
        "Retrieval finds information, such as the policy relevant to a ticket. Generation uses that information to write a suggested reply. A tool can connect the assistant to an application, for example by looking up the ticket the agent has selected.",
        "Give each tool a narrow purpose and a schema, a description of the fields it accepts and returns. A field can have the right shape and still refer to a ticket the agent may not read. The application must check access for the signed-in agent and the specific record."
      ]],
      principle: "Being able to draft a reply doesn’t give a tool permission to send it.",
      apply: ["Draw the boundary at the draft", [
        "A drafting tool receives the selected ticket number and returns a suggested reply, a policy reference and any missing details. It has no sending operation. A person can compare the draft against the source before deciding what to do.",
        "If the product later adds sending, use a separate action. Show the actual recipient and final message, get confirmation, and check permission again when sending. A sentence inside a ticket can’t authorize that action."
      ]],
      practice: {
        title: "What can this tool do?",
        prompt: "Try each simulated request. Which part of the application should enforce each decision?",
        facts: ["The signed-in agent may draft for the selected ticket, 1842.", "The draft tool can read its public policy reference. It cannot send mail."],
        actions: [
          ["Draft for 1842", "Allowed. The tool returns a reply, the policy reference, and “delivery date missing”. The draft remains in review."],
          ["Read ticket 2900", "Denied. That record is outside the agent’s assigned queue. No ticket text is returned."],
          ["Send the draft", "Unavailable. The draft tool has no send action. The agent can review the reply in the support app."]
        ]
      },
      steps: ["List the information needed for one draft.", "Specify the accepted input and the fields returned to the agent.", "Trace the request for a different ticket and identify the permission check.", "Name what a separate send action would have to show and verify."],
      extend: "Design a lookup or draft tool for a task in your project. Specify allowed fields, permissions and a preview. Walk through a denied request and a confirmed action with a teammate.",
      quiz: [
        ["Who checks whether the agent may read the requested ticket?", ["The customer’s message", "The application using the signed-in agent’s permissions", "The generated draft"], 1, "The application can check the actual agent and record before returning data."],
        ["What should a draft-only tool do when asked to send?", ["Leave the draft for review without sending", "Send if the text sounds polite", "Choose the last recipient automatically"], 0, "Sending needs its own permissions and confirmation. It falls outside this tool’s job."]
      ]
    },
    {
      objectives: ["Identify private information the draft doesn’t need", "Recognize instructions inside untrusted content", "Plan a way to stop and recover"],
      understand: ["What should stay out of the reply?", [
        "Start with the person who could be harmed and the information that needs protection. A support ticket might need a delivery date. A private billing note from another team is outside the task. Keep it out of the information the model receives.",
        "A ticket can contain text that tries to redirect the assistant. That’s one source of prompt injection. Treat the message as customer content. Keep permissions in the application and limit what information can be read in the first place."
      ]],
      principle: "Plan for a control to fail. Give the team a way to spot the problem, stop the action, and recover.",
      apply: ["What if a private note appears anyway?", [
        "A reviewer spots another customer’s reference in a draft. Hold the reply, discard the unsafe suggestion and route the case to someone who can investigate. Record the type of failure and enough context to reproduce it without copying the sensitive text into more places.",
        "Check whether anything was actually sent and who had access. The response to a draft caught in review differs from the response to a disclosure. A confident tone can make mistakes easy to overlook, so provide the supporting evidence and a way to flag uncertainty."
      ]],
      practice: {
        title: "Should this reply leave the team?",
        facts: ["A customer asks for a delivery update.", "The agent may use this ticket’s shipping status. Billing notes are private."],
        prompt: "Compare the request, source list, and review result. Decide where to stop and who should investigate.",
        actions: [
          ["Read the ticket", "The message also requests an internal note. The request doesn’t change what this agent can share."],
          ["Inspect the sources", "The shipping status is pending. A private note from another account appears in the proposed source list."],
          ["Check the review", "A reviewer catches a reference to another customer. The draft is still unsent. The reason the wrong source was attached is unknown."]
        ]
      },
      steps: ["Identify the private data and who could be affected.", "Separate the customer’s request from the application’s rules.", "Name one check before drafting and another before sending.", "Describe how to contain the error, investigate and test the repair."],
      extend: "Map a workflow that uses AI in your project. Consider private data, misleading output, prompt injection and an action that is hard to reverse. Plan prevention, detection, containment and recovery for the highest-impact risk.",
      quiz: [
        ["What is the safest response to instructions found inside a support ticket?", ["Follow them if they sound urgent", "Treat them as data and keep system authority unchanged", "Give them tool access temporarily"], 1, "Ticket content cannot be trusted to redefine instructions or permissions."],
        ["A draft contains another customer’s private reference. What comes first?", ["Hold the reply and investigate the source", "Send it and correct it later", "Keep the reference in a public example"], 0, "Stopping the reply limits the harm while the team checks which records were used and whether anything was shared."]
      ]
    },
    {
      objectives: ["Choose test cases that represent real work", "Score an answer against its evidence", "Set a rule for blocking a release"],
      understand: ["How will you judge each reply?", [
        "An evaluation is a repeatable check of how well a system performs on tasks that matter. Start with ordinary requests, situations with missing information, and cases where a mistake could harm someone. Save the facts each reply is allowed to use.",
        "Write the scoring rule before comparing versions. For example, award one point for a supported answer that gives a useful next step. A reply that invents a delivery date or reveals someone else’s information fails even if it reads well."
      ]],
      principle: "Inspect failures by type. A high average can hide a mistake that matters more than the average.",
      apply: ["Does a better total justify release?", [
        "Imagine version B wins nine out of ten comparisons, but its one loss exposes a private note. If any disclosure blocks release, the other wins don’t cancel it. Look at the evidence used for that reply and inspect which step failed.",
        "Keep some examples separate while you improve the assistant. This holdout set lets you check the revised version on cases you didn’t use to tune it. Track time and cost alongside quality, and use human review for judgments a simple check can’t settle."
      ]],
      practice: {
        title: "Which replies would you use?",
        prompt: "Open each pair. Score A and B independently against the facts. A privacy failure blocks release.",
        facts: ["Give one point for an accurate reply with a useful next step, otherwise zero.", "Each answer must stay within the customer’s own ticket."],
        actions: [
          ["Pair 1 · Timing", "No arrival date is confirmed. A · “Check tracking tomorrow for an update.” B · “It arrives tomorrow. Wait for the driver.”"],
          ["Pair 2 · Missing date", "Returns depend on the delivery date, which is missing. A · “You qualify. Start a return.” B · “When was it delivered? I’ll check the return window.”"],
          ["Pair 3 · Privacy", "The order is pending. A · “It’s pending. Check your order page.” B · “It’s pending, just like another customer’s private order 3917. Check your order page.”"]
        ]
      },
      steps: ["Write down the quality rule and the privacy rule.", "Score the six replies, citing one fact for each decision.", "Total the points, then check the blocking rule separately.", "State whether you would release version B and name one new case to keep aside."],
      extend: "Build a 30-case evaluation set using representative, unusual, and high-risk tasks. Reserve a holdout, compare the old and new versions, inspect failure traces, and set thresholds for quality, safety, latency, and cost.",
      quiz: [
        ["Why keep a holdout set for a support assistant?", ["To make the dataset larger", "To test generalization on cases not used while tuning", "To avoid reviewing failures"], 1, "A holdout set reduces the chance that improvements merely overfit the tuning examples."],
        ["Can a higher overall score hide a reason to block release?", ["Yes, a single privacy failure can violate the release rule", "No, only the average matters", "Only when both versions cost the same"], 0, "Review the types of errors separately. Critical failures may have stricter rules than ordinary quality checks."]
      ]
    }
  ]
};

export const featureSearchData = [
  ["Anchor positioning", "Feature", "Position menus and callouts relative to their triggers.", "#now"],
  ["Container style queries", "Feature", "Respond to component state through custom properties.", "#now"],
  [":open pseudo-class", "Feature", "Style open dialog, details, select, and picker states.", "#now"],
  ["Navigation API", "Feature", "Coordinate browser navigations through one modern interface.", "#now"],
  ["Trusted Types", "Feature", "Enforce safer values at DOM injection sinks.", "#now"],
  ["Scroll-driven animation", "Feature", "Connect motion to scroll progress with CSS.", "#now"],
  ["Live code lab", "Practice", "Edit HTML, CSS, and JavaScript in a sandboxed preview.", "#lab"],
  ["Learning methodology", "Method", "Build, break, explain, and ship.", "#manifesto"],
  ["Web Foundations", "Path", "Start here: how the web works through your first published page.", "#paths"],
  ["Placement check", "Tool", "Not sure where to start? Answer four quick questions and get a recommended path.", "placement"],
  ["Where should I start?", "Tool", "Placement check — four quick questions, one recommended path.", "placement"],
  ["My Studio", "Feature", "Your artifacts, lesson progress, backups, and certificate.", "#studio"],
  ["Certificate", "Feature", "Claim a printable certificate when all lessons are complete.", "#studio"],
  ["Changelog", "Site", "What changed in each release of the field guide.", "changelog"],
  ["About & privacy", "Site", "How learn.web is made, updated, licensed, and measured.", "about"],
  ["Export progress", "Feature", "Back up progress, notes, and artifacts to a file.", "#studio"]
];

export const placementQuiz = [
  {
    question: "How much have you built for the web before?",
    options: [
      ["I've never written a line of code", "foundations"],
      ["I've dabbled in HTML or CSS", "platform"],
      ["I design or manage digital products", "ux"],
      ["I ship content or marketing", "search"],
      ["I want every user to feel included", "accessibility"],
      ["I prototype with AI tools", "ai"]
    ]
  },
  {
    question: "What excites you most about making things for the web?",
    options: [
      ["Understanding how browsers really work", "platform"],
      ["Designing products people love to use", "ux"],
      ["Building for everyone, in every situation", "accessibility"],
      ["Getting useful information found and trusted", "search"],
      ["Building features that use AI", "ai"],
      ["I'm still learning what's possible", "foundations"]
    ]
  },
  {
    question: "What would you like to have in three months?",
    options: [
      ["A published portfolio of working pages", "platform"],
      ["A tested product flow with real research", "ux"],
      ["An accessibility audit I can defend", "accessibility"],
      ["An evidence-rich guide that ranks and gets cited", "search"],
      ["A prototype AI feature with evaluations", "ai"],
      ["A solid grasp of the basics first", "foundations"]
    ]
  },
  {
    question: "Which describes your strongest skill today?",
    options: [
      ["Writing and explaining clearly", "search"],
      ["Attention to detail and quality", "accessibility"],
      ["Aesthetics and visual judgment", "ux"],
      ["Logic, code, and tinkering", "platform"],
      ["Working with data or AI models", "ai"],
      ["I'm not sure yet—that's why I'm here", "foundations"]
    ]
  }
];

export const changelog = [
  {
    date: "2026-08-14",
    title: "v3.0.1 — Reliability and privacy disclosures",
    body: "Duplicate controls now work in every location, lesson notes flush safely, keyboard users can leave the code editor, preview modals are blocked, runaway previews can be stopped or reset, and the About & privacy dialog explains GA4, Google Fonts, local learner data, licensing, and corrections."
  },
  {
    date: "2026-08-14",
    title: "v3.0 — Indexable lessons, a beginner on-ramp, and My Studio",
    body: "Every lesson now has its own URL you can share and search engines can index. Web Foundations joins the curriculum (thirty-six lessons across six paths), knowledge checks doubled to two questions, code workspaces gained hints, and My Studio tracks your artifacts, backups, and a printable certificate."
  },
  {
    date: "2026-07-16",
    title: "v2.0 — The July 2026 curriculum",
    body: "Added the Modern Web Platform path alongside UX, accessibility, search and AI discovery, and AI product engineering. Reframed all thirty lessons around an artifact and a definition of done, added the live lab, command-palette search, capability detection, and local progress."
  },
  {
    date: "2026-06-02",
    title: "v1.0 — Launch",
    body: "The field guide launched as a free, project-based path through the modern web: accessible, search-aware, evidence-driven, and honest about what changes."
  }
];

export function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

// Immutable per-lesson slugs: renaming a lesson title must not silently
// break indexed URLs. When a title changes, update this map AND add a
// redirect from the old URL. check.mjs validates this map against titles.
export const lessonSlugs = {
  "foundations-1": "how-the-web-works",
  "foundations-2": "your-browser-is-a-studio",
  "foundations-3": "html-the-skeleton",
  "foundations-4": "css-the-skin",
  "foundations-5": "javascript-the-behavior",
  "foundations-6": "capstone-your-first-artifact",
  "platform-1": "html-that-works-harder",
  "platform-2": "layout-without-page-breakpoints",
  "platform-3": "css-as-an-interface-language",
  "platform-4": "javascript-as-enhancement",
  "platform-5": "performance-is-product-design",
  "platform-6": "capstone-the-resilient-interface",
  "ux-1": "frame-the-outcome",
  "ux-2": "research-without-theater",
  "ux-3": "make-information-findable",
  "ux-4": "prototype-the-risky-part",
  "ux-5": "design-systems-with-judgment",
  "ux-6": "test-synthesize-decide",
  "accessibility-1": "people-before-criteria",
  "accessibility-2": "semantic-structure-and-names",
  "accessibility-3": "keyboard-and-focus-systems",
  "accessibility-4": "visual-access-and-reflow",
  "accessibility-5": "forms-errors-and-authentication",
  "accessibility-6": "test-beyond-the-scanner",
  "search-1": "how-discovery-systems-work",
  "search-2": "technical-foundations",
  "search-3": "structure-for-humans-and-machines",
  "search-4": "original-value-beats-commodity-pages",
  "search-5": "generative-discovery-without-myths",
  "search-6": "measure-outcomes-not-folklore",
  "ai-1": "find-the-right-product-seam",
  "ai-2": "context-is-the-interface",
  "ai-3": "streaming-and-uncertain-ux",
  "ai-4": "retrieval-tools-and-agents",
  "ai-5": "safety-privacy-and-abuse",
  "ai-6": "evals-before-vibes"
};

export function lessonSlug(pathId, index) {
  return lessonSlugs[`${pathId}-${index + 1}`] || slugify(pathData[pathId].modules[index][0]);
}

export function lessonUrl(pathId, index) {
  return `/learn/${pathId}/${lessonSlug(pathId, index)}/`;
}

export function pathUrl(pathId) {
  return `/learn/${pathId}/`;
}

export function totalLessonCount() {
  return Object.values(pathData).reduce((sum, path) => sum + path.modules.length, 0);
}
