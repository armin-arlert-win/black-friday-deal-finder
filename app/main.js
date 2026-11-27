// main.js — bootstrap for Bargain Beacon.
// One job: wire the controls to the deal list and render the first view.

import { deals, comparisons, CHECKED_LABEL } from "./deals.js";
import { renderGrid, renderComparison } from "./render.js";
import { readStateFromUrl, applyFilters, gridTitle } from "./filters.js";

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const title = document.getElementById("grid-title");
const count = document.getElementById("result-count");
const search = document.getElementById("search");
const chips = document.getElementById("cat-chips");
const storeSel = document.getElementById("store-filter");
const discSel = document.getElementById("discount-filter");
const sortSel = document.getElementById("sort");

const state = readStateFromUrl();

// Fill the board summary from the data itself.
document.getElementById("stat-deals").textContent = deals.length;
document.getElementById("stat-stores").textContent = new Set(deals.map((d) => d.store)).size;
document.getElementById("stat-cats").textContent = new Set(deals.map((d) => d.category)).size;
document.getElementById("stat-newlow").textContent = deals.filter((d) => d.verdict === "NEW LOW").length;

// The cross-store price check.
renderComparison(
  document.getElementById("compare-body"),
  document.getElementById("compare-source"),
  comparisons[0],
);

function refresh() {
  const list = applyFilters(deals, state);
  renderGrid(grid, list);
  empty.hidden = list.length > 0;
  title.textContent = gridTitle(state, list.length);
  count.textContent =
    "Showing " + list.length + " of " + deals.length + " deals · checked " + CHECKED_LABEL + ".";
  for (const chip of chips.querySelectorAll(".chip")) {
    chip.classList.toggle("active", chip.dataset.cat === state.cat);
  }
}

search.value = state.q;
storeSel.value = state.store;
discSel.value = state.min;
sortSel.value = state.sort;

search.addEventListener("input", () => {
  state.q = search.value;
  refresh();
});
chips.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  state.cat = chip.dataset.cat;
  refresh();
});
storeSel.addEventListener("change", () => {
  state.store = storeSel.value;
  refresh();
});
discSel.addEventListener("change", () => {
  state.min = discSel.value;
  refresh();
});
sortSel.addEventListener("change", () => {
  state.sort = sortSel.value;
  refresh();
});

refresh();

// Deep link: ?view=compare jumps to the cross-store price check (used for
// the comparison screenshot, and handy for anyone linking to it).
if (new URLSearchParams(location.search).get("view") === "compare") {
  document.getElementById("compare").scrollIntoView();
}
