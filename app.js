// ==========================================================================
// app.js: the only JavaScript in the kit. Read it top to bottom.
// It does three things:
//   1. remembers which items were actioned (in this browser only)
//   2. fills each page with data from data.js
//   3. handles the form on the confirm page
// ==========================================================================

// --- 1. Memory: localStorage keeps data in this browser, nowhere else -----
const STORE = "m40707-my-" + APP.serviceName.toLowerCase().replace(/\W+/g, "-");

function loadDone() {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; }
  catch (e) { return {}; }            // private windows can block storage
}
function saveDone(id, record) {
  const all = loadDone();
  all[id] = record;
  try {
    localStorage.setItem(STORE, JSON.stringify(all));
    return true;
  } catch (e) {
    return false;
  }
}

// --- Small helpers ---------------------------------------------------------
const $ = (sel) => document.querySelector(sel);
const params = new URLSearchParams(location.search);
const findItem = (id) => ITEMS.find((i) => i.id === id);
const setText = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
const makeReference = () => APP.serviceName.split(/\s+/).map((w) => w[0]).join("").toUpperCase() + "-" + Math.floor(10000 + Math.random() * 90000);

// --- 2. Fill each page -----------------------------------------------------
const page = document.body.dataset.page;
document.querySelectorAll("[data-service]").forEach((el) => (el.textContent = APP.serviceName));
// Every element with data-text="key" shows APP[key] from data.js
document.querySelectorAll("[data-text]").forEach((el) => { const v = APP[el.dataset.text]; if (v) el.textContent = v; });

if (page === "list") {
  document.title = APP.listTitle + " · " + APP.serviceName;
  const done = loadDone();
  const list = $("#items");
  const tpl = $("#item-template");
  ITEMS.forEach((item) => {
    const card = tpl.content.cloneNode(true);
    const link = card.querySelector("a");
    link.href = "item.html?id=" + item.id;
    card.querySelector(".title").textContent = item.title;
    card.querySelector(".when").textContent = item.when;
    card.querySelector(".where").textContent = item.where;
    const tag = card.querySelector(".tag");
    if (done[item.id]) { tag.textContent = APP.statusDone; tag.classList.add("cancelled"); }
    else { tag.textContent = APP.statusOpen; }
    list.appendChild(card);
  });
  if (!ITEMS.length) list.innerHTML = '<p class="empty">' + APP.emptyList + '</p>';
}

if (page === "item" || page === "confirm" || page === "done") {
  const item = findItem(params.get("id"));
  if (!item) {
    $("#content").innerHTML = '<h1>We could not find that expense</h1><p><a href="index.html">Back to my expenses</a></p>';
  } else {
    document.title = item.title + " · " + APP.serviceName;
    setText("#title", item.title);
    setText("#when", item.when);
    setText("#where", item.where);
    setText("#detail", item.detail);
    setText("#payment", item.payment);
    document.querySelectorAll("[data-id-link]").forEach((a) => (a.href = a.getAttribute("data-id-link") + "?id=" + item.id));

    const record = loadDone()[item.id];
    if (page === "item" && record) {
      $("#action").hidden = true;              // already recorded: no button
      $("#already").hidden = false;
      setText("#already-ref", record.ref);
    }

    if (page === "confirm" && record) {
      location.replace("done.html?id=" + item.id);
    }

    if (page === "confirm" && !record) {
      const box = $("#reasons");
      APP.reasons.forEach((r, i) => {
        box.insertAdjacentHTML("beforeend",
          '<label class="radio"><input type="radio" name="reason" value="' + r + '" id="r' + i + '"> ' + r + "</label>");
      });
      // --- 3. The form: the moment the user's job gets done -------------
      $("#confirm-form").addEventListener("submit", (e) => {
        e.preventDefault();
        // A second tab may have recorded the expense since this form opened.
        if (loadDone()[item.id]) {
          location.replace("done.html?id=" + item.id);
          return;
        }

        const reason = (new FormData(e.target)).get("reason") || "";
        const ref = makeReference();
        if (!saveDone(item.id, { ref, reason, at: new Date().toISOString() })) {
          const error = $("#save-error");
          error.hidden = false;
          error.textContent = APP.saveError;
          return;
        }
        location.href = "done.html?id=" + item.id;
      });
    }

    if (page === "done" && !record) {
      location.replace("item.html?id=" + item.id);
    }

    if (page === "done" && record) {
      setText("#done-title", APP.doneMessage);
      setText("#reference", record.ref);
      const ul = $("#next");
      APP.nextSteps.forEach((s, i) => ul.insertAdjacentHTML("beforeend", "<li" + (i === 0 ? ' class="done"' : "") + ">" + s + "</li>"));
      $("#done-title").focus();                // screen readers announce the result
    }
  }
}

// Reset link in the footer, handy when you test with someone else
const reset = $("#reset");
if (reset) reset.addEventListener("click", (e) => { e.preventDefault(); try { localStorage.removeItem(STORE); } catch (x) {} location.href = "index.html"; });
