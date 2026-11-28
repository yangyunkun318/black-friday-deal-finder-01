// The deal finder: list, search, filters, sort and one page per deal.
//
// Routes:
//   #/                       the list (filters can be set in the hash:
//                            #/?category=TVs, #/?signal=real, #/?q=airpods)
//   #/deal/<id>              one deal
//
// The deals live in data.js, so the site needs no network to show them;
// each deal links out to its store. window.__shotReady is false while a
// page renders and true once it is on screen, so a screenshot script
// knows when to capture.

import { deals } from "./data.js";
import { deal, list, missing, rows, discountPct, saveAmount } from "./views.js";

const app = document.getElementById("app");

const CATEGORIES = [...new Set(deals.map((d) => d.category))].sort();
const STORES = [...new Set(deals.map((d) => d.store))].sort();

function stateFromHash() {
  const q = new URLSearchParams(location.hash.replace(/^#\/\??/, ""));
  const category = q.get("category") || "All categories";
  const store = q.get("store") || "All stores";
  const minDiscount = parseInt(q.get("min") || "0", 10) || 0;
  const signal = q.get("signal") || "all";
  const sort = q.get("sort") || "discount";
  return {
    q: q.get("q") || "",
    category: CATEGORIES.includes(category) ? category : "All categories",
    store: STORES.includes(store) ? store : "All stores",
    minDiscount: [0, 30, 50].includes(minDiscount) ? minDiscount : 0,
    signal: ["all", "real", "hide-routine"].includes(signal) ? signal : "all",
    sort: ["discount", "saving", "price-asc", "price-desc", "az"].includes(sort) ? sort : "discount",
  };
}

function applyFilters(all, s) {
  let out = all;
  if (s.q) {
    const needle = s.q.toLowerCase();
    // Match the title, store and category, and the signal note and source
    // too, so a search for "record low" or a deals site finds its deals.
    out = out.filter((d) =>
      (d.title + " " + d.store + " " + d.category + " " + d.note + " " + d.source)
        .toLowerCase().includes(needle));
  }
  if (s.category !== "All categories") out = out.filter((d) => d.category === s.category);
  if (s.store !== "All stores") out = out.filter((d) => d.store === s.store);
  if (s.minDiscount) out = out.filter((d) => discountPct(d) >= s.minDiscount);
  if (s.signal === "real") out = out.filter((d) => d.signal === "real");
  if (s.signal === "hide-routine") out = out.filter((d) => d.signal !== "routine");
  return out;
}

function applySort(all, sort) {
  const sorted = [...all];
  if (sort === "discount") sorted.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sort === "saving") sorted.sort((a, b) => saveAmount(b) - saveAmount(a));
  else if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  else if (sort === "az") sorted.sort((a, b) => a.title.localeCompare(b.title));
  return sorted;
}

function wireControls(state) {
  const q = app.querySelector("#q");
  const category = app.querySelector("#category");
  const store = app.querySelector("#store");
  const mindisc = app.querySelector("#mindisc");
  const signal = app.querySelector("#signal");
  const sort = app.querySelector("#sort");
  const grid = app.querySelector("#deals");
  const count = app.querySelector("#count");

  function refresh() {
    state.q = q.value;
    state.category = category.value;
    state.store = store.value;
    state.minDiscount = parseInt(mindisc.value, 10);
    state.signal = signal.value;
    state.sort = sort.value;
    const shown = applySort(applyFilters(deals, state), state.sort);
    grid.innerHTML = rows(shown);
    count.textContent = `Showing ${shown.length} of ${deals.length} deals.`;
    window.__shotReady = true;
  }

  q.addEventListener("input", refresh);
  category.addEventListener("change", refresh);
  store.addEventListener("change", refresh);
  mindisc.addEventListener("change", refresh);
  signal.addEventListener("change", refresh);
  sort.addEventListener("change", refresh);
  refresh();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Black Friday Deal Finder`;
    app.innerHTML = found ? deal(found) : missing();
    window.scrollTo(0, 0);
    window.__shotReady = true;
    return;
  }
  const state = stateFromHash();
  document.title = "Black Friday Deal Finder";
  app.innerHTML = list(deals, state, CATEGORIES, STORES);
  wireControls(state);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
