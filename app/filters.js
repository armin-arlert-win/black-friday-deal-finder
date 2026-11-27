// filters.js — search, category / store / discount filters, and sorting.
// One job: take the full deal list plus the current control state and return
// the deals to show, in order. Also reads the starting state from the URL
// (?q=, ?cat=, ?store=, ?min=, ?sort=) so a view can be linked to.

import { discountPct } from "./render.js";

const VERDICT_RANK = { "NEW LOW": 0, STRONG: 1, ROUTINE: 2 };

export function readStateFromUrl() {
  const p = new URLSearchParams(location.search);
  return {
    q: p.get("q") || "",
    cat: p.get("cat") || "All",
    store: p.get("store") || "All",
    min: p.get("min") || "0",
    sort: p.get("sort") || "discount",
  };
}

export function applyFilters(all, state) {
  const q = state.q.trim().toLowerCase();
  let list = all.filter((d) => {
    if (q) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.cat !== "All" && d.category !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.min === "newlow") {
      if (d.verdict !== "NEW LOW") return false;
    } else if (Number(state.min) > 0) {
      if (discountPct(d) < Number(state.min)) return false;
    }
    return true;
  });
  list = list.slice();
  if (state.sort === "discount") {
    list.sort((a, b) => discountPct(b) - discountPct(a) || a.price - b.price);
  } else if (state.sort === "verdict") {
    list.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a));
  } else if (state.sort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sort === "saving") {
    list.sort((a, b) => b.was - b.price - (a.was - a.price));
  }
  return list;
}

export function gridTitle(state, count) {
  if (state.q) return 'Results for "' + state.q + '" — ' + count + " deal" + (count === 1 ? "" : "s");
  if (state.cat !== "All") return state.cat + " deals — " + count + " found";
  if (state.min === "newlow") return "New lows only — " + count + " deals";
  if (Number(state.min) > 0) return state.min + "% off or more — " + count + " deals";
  if (state.store !== "All") return "Deals at " + state.store + " — " + count + " found";
  return "All deals — biggest discount first";
}
