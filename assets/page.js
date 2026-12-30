// Preserve links to sections of the original tester guide.
if (["#the-beta", "#what-to-try", "#known-gaps", "#feedback-and-support"].includes(location.hash)) {
  location.replace("support/" + location.hash);
}

const $ = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const { slides, books, questions } = JSON.parse($("#data").textContent);
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
let current = 0,
  timer;
const rotate = (i) => {
  current = i;
  const s = slides[i];
  const change = (selector, text) => {
    const el = $(selector);
    if (!el) return;
    el.textContent = text;
    if (!reduce.matches)
      el.animate(
        [
          { opacity: 0, transform: "translateY(.18em)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 480, easing: "cubic-bezier(.2,.6,.3,1)" }
      );
  };
  change(".word em", s[1]);
  if (!reduce.matches)
    $(".mark").animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
      duration: 490,
      easing: "ease-out",
    });
  change(".topline", s[0]);
  all(".step").forEach((b, n) => b.setAttribute("aria-pressed", i === n));
};
const next = () => rotate((current + 1) % slides.length);

let playing = !reduce.matches;
function autoplay(on) {
  clearInterval(timer);
  playing = on;
  $(".motion").setAttribute("aria-label", on ? "Pause headlines" : "Play headlines");
  $(".pager").classList.toggle("paused", !on);
  if (on && !document.hidden) timer = setInterval(next, 5600);
}
autoplay(playing);
$(".motion").onclick = () => autoplay(!playing);
all(".step").forEach(
  (b, n) =>
    (b.onclick = () => {
      autoplay(false);
      rotate(n);
    })
);
reduce.addEventListener("change", () => autoplay(!reduce.matches));
document.addEventListener("visibilitychange", () => autoplay(playing));

all("[data-feature]").forEach(
  (button, n) =>
    (button.onclick = () => {
      all("[data-feature]").forEach((b, i) => {
        b.setAttribute("aria-expanded", i === n);
        b.nextElementSibling.hidden = i !== n;
        all("[data-panel]")[i].hidden = i !== n;
      });
    })
);
const input = $("input");
const browse = $("#browse");
const grid = $("#grid");
const resultsList = $(".results");
function setMode(mode) {
  all("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  $(".askbox").hidden = mode !== "ask";
  $(".matches").hidden = mode !== "search";
}
function setGrid(open) {
  browse.setAttribute("aria-expanded", open);
  browse.textContent = open ? "Search notes" : "Browse books";
  grid.hidden = !open;
  for (const el of [$(".matches label"), $(".suggest"), $("#summary"), resultsList]) el.hidden = open;
  if (open) grid.scrollTop = 0;
}
function showMatches(value) {
  setMode("search");
  setGrid(false);
  input.value = value;
  results();
}
function coverButton(index, withTitle) {
  const [title, author, art] = books[index];
  const b = document.createElement("button");
  b.innerHTML = art;
  b.title = title + " · " + author;
  b.setAttribute("aria-label", "Read sample notes for " + title + " by " + author);
  if (withTitle) {
    const name = document.createElement("span");
    name.textContent = title;
    b.append(name);
  }
  b.onclick = () => {
    showMatches(title);
    browse.focus({ preventScroll: true });
    $("#examples").scrollIntoView({ block: "start" });
  };
  return b;
}
function words(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}
function results() {
  setGrid(false);
  const terms = [...new Set(words(input.value))];
  const normalizedTitle = books.findIndex((b) => b[0].toLowerCase() === input.value.toLowerCase().trim());
  const hits = [];
  const foundBooks = new Set();
  for (const [id, [title, author, art, ...notes]] of books.entries()) {
    if (normalizedTitle >= 0 && id !== normalizedTitle) continue;
    const meta = words(title + " " + author);
    for (const note of notes) {
      const tokens = words(note);
      if (!terms.every((term) => [...tokens, ...meta].some((w) => w.startsWith(term)))) continue;
      foundBooks.add(id);
      hits.push({ title, author, art, note, rank: terms.filter((term) => tokens.includes(term)).length });
    }
  }
  hits.sort((a, b) => b.rank - a.rank);
  resultsList.replaceChildren();
  for (const { title, author, art, note } of hits) {
    const row = document.createElement("div");
    row.innerHTML = art + "<div><blockquote></blockquote><small></small></div>";
    const block = row.querySelector("blockquote");
    for (const part of note.split(/([\p{L}\p{N}]+)/u)) {
      if (words(part).some((w) => terms.some((term) => w.startsWith(term)))) {
        const mark = document.createElement("mark");
        mark.textContent = part;
        block.append(mark);
      } else block.append(part);
    }
    row.querySelector("small").textContent = title + " · " + author;
    resultsList.append(row);
  }
  $("#summary").textContent = hits.length
    ? hits.length +
      " note" +
      (hits.length === 1 ? "" : "s") +
      " in " +
      foundBooks.size +
      " book" +
      (foundBooks.size === 1 ? "" : "s")
    : "No matching notes. Try “attention” or “trust”.";
  resultsList.scrollTop = 0;
  all("[data-term]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.term === input.value.toLowerCase())
  );
}
books.forEach((_, i) => grid.append(coverButton(i, false)));
browse.onclick = () => setGrid(grid.hidden);
all("[data-term]").forEach((b) => (b.onclick = () => showMatches(b.dataset.term)));
input.oninput = results;
results();

function showAnswer(index) {
  const [, question, lead, comment, idea, related] = questions[index];
  all("[data-topic]").forEach((button, i) => button.setAttribute("aria-pressed", i === index));
  $(".answer").innerHTML =
    '<div class="prompt">' +
    question +
    "</div><h3>" +
    lead +
    "</h3><p>" +
    comment +
    '</p><p class="takeaway">' +
    idea +
    '</p><div class="related"></div>';
  related.forEach((id) => $(".related").append(coverButton(id, true)));
}
showAnswer(0);
all("[data-topic]").forEach((button, i) => (button.onclick = () => showAnswer(i)));
all("[data-mode]").forEach(
  (button) =>
    (button.onclick = () => {
      setMode(button.dataset.mode);
      if (button.dataset.mode === "search") {
        setGrid(false);
        input.focus({ preventScroll: true });
      }
    })
);
function openLibrary() {
  setMode("search");
  setGrid(true);
  browse.focus({ preventScroll: true });
}
$(".library-jump").onclick = openLibrary;
if (location.hash === "#search") openLibrary();
if ($(".slip"))
  $(".slip").onclick = () => {
    setMode("ask");
    showAnswer(0);
  };
