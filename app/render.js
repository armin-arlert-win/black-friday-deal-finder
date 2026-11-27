// render.js — turns deal objects into cards and the comparison table.
// One job: build the HTML for a deal and for the cross-store price check.

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, "");
}

function verdictClass(verdict) {
  if (verdict === "NEW LOW") return "v-newlow";
  if (verdict === "STRONG") return "v-strong";
  return "v-routine";
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const save = deal.was - deal.price;
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML =
    "<h3></h3>" +
    '<div class="store-row"><span class="store"></span><span class="cat"></span></div>' +
    '<div class="price-row"><span class="now"></span><span class="was"></span><span class="off"></span></div>' +
    '<p class="save"></p>' +
    '<p class="verdict"><span class="' + verdictClass(deal.verdict) + '"></span><span class="verdict-note"></span></p>' +
    '<p class="meta"></p>' +
    '<a class="go" target="_blank" rel="noopener">View at the store &rarr;</a>';
  el.querySelector("h3").textContent = deal.title;
  el.querySelector(".store").textContent = deal.store;
  el.querySelector(".cat").textContent = deal.category;
  el.querySelector(".now").textContent = money(deal.price);
  el.querySelector(".was").textContent = money(deal.was);
  el.querySelector(".off").textContent = pct + "% off";
  el.querySelector(".save").textContent = "You save " + money(save) + " vs the usual price.";
  el.querySelector(".verdict ." + verdictClass(deal.verdict)).textContent = deal.verdict;
  el.querySelector(".verdict-note").textContent = deal.verdictNote;
  el.querySelector(".meta").textContent =
    "Checked 27 Nov 2026, 10:00 UTC · " + deal.source + ".";
  const link = el.querySelector(".go");
  link.href = deal.url;
  link.textContent = "View at " + deal.store + " \u2192";
  return el;
}

export function renderGrid(gridEl, list) {
  gridEl.innerHTML = "";
  for (const deal of list) gridEl.appendChild(dealCard(deal));
}

export function renderComparison(tbodyEl, sourceEl, comparison) {
  const rows = comparison.rows;
  const cheapest = Math.min(...rows.map((r) => r.price));
  tbodyEl.innerHTML = "";
  for (const row of rows) {
    const tr = document.createElement("tr");
    if (row.price === cheapest) tr.className = "best";
    else if (row.price === Math.max(...rows.map((r) => r.price))) tr.className = "worst";
    const diff = row.price - cheapest;
    const against = diff === 0 ? "Cheapest — buy here" : "+" + money(diff) + " vs cheapest";
    tr.innerHTML = "<td></td><td></td><td></td>";
    tr.children[0].textContent = row.store;
    tr.children[1].textContent = money(row.price);
    tr.children[2].textContent = row.note + " · " + against;
    tbodyEl.appendChild(tr);
  }
  sourceEl.textContent = "Source: " + comparison.source + ".";
}
