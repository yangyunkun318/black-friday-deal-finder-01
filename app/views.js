// Rendering for the deal finder: the list page, deal cards, the detail page,
// and the small helpers that keep every number honest. Every percentage and
// saving shown is computed from the deal's two prices here, never typed.

export function money(n) {
  // Whole dollars read cleaner ($149); keep cents only when they exist.
  if (Number.isInteger(n)) return "$" + n.toLocaleString("en-US");
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function discountPct(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saveAmount(d) {
  return d.was - d.price;
}

export function signalLabel(v) {
  return { real: "REAL DEAL", strong: "Strong price", routine: "Routine sale" }[v] || v;
}

export function signalHint(v) {
  return {
    real: "A true low or a deep cut — record low, lowest tracked, or 40%+ off.",
    strong: "A genuine saving, but not a record low.",
    routine: "A real saving, yet a modest cut that recurs often.",
  }[v] || "";
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function checkedLabel(d) {
  const t = new Date(d.checked);
  return t.toLocaleString("en-US", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
    hour12: false, timeZone: "UTC",
  }) + " UTC";
}

export function card(d) {
  const pct = discountPct(d);
  const save = saveAmount(d);
  return `
  <article class="card">
    <div class="card-top">
      <span class="store">${d.store}</span>
      <span class="cat">${d.category}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <h3><a href="#/deal/${d.id}">${d.title}</a></h3>
    <div class="price-row">
      <span class="price">${money(d.price)}</span>
      <span class="was">was ${money(d.was)}</span>
      <span class="save">save ${money(save)}</span>
    </div>
    <div class="signal signal-${d.signal}" title="${signalHint(d.signal)}">${signalLabel(d.signal)}</div>
    <p class="note">${d.note}</p>
    <p class="checked">Checked ${checkedLabel(d)} · ${d.source}</p>
    <a class="go" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </article>`;
}

export function rows(list) {
  if (!list.length) return `<p class="empty">No deals match these filters. Try clearing the search or a filter.</p>`;
  return list.map(card).join("\n");
}

export function list(deals, state, cats, stores) {
  const totalSave = deals.reduce((s, d) => s + saveAmount(d), 0);
  const realCount = deals.filter((d) => d.signal === "real").length;
  const catOpts = ["All categories", ...cats].map((c) =>
    `<option value="${c}"${state.category === c ? " selected" : ""}>${c}</option>`).join("");
  const storeOpts = ["All stores", ...stores].map((s) =>
    `<option value="${s}"${state.store === s ? " selected" : ""}>${s}</option>`).join("");
  return `
  <section class="hero">
    <h1>Black Friday Deal Finder</h1>
    <p class="sub">Real Black Friday and Cyber Monday deals, found and checked by hand.
    Every price was read at a named store and is dated below the deal — no made-up
    prices, no inflated "was" prices.</p>
    <div class="stats">
      <div class="stat"><b>${deals.length}</b><span>deals</span></div>
      <div class="stat"><b>${realCount}</b><span>real deals</span></div>
      <div class="stat"><b>${money(totalSave)}</b><span>total savings</span></div>
      <div class="stat"><b>${stores.length}</b><span>stores</span></div>
    </div>
  </section>
  <section class="controls" aria-label="Search and filter">
    <input id="q" type="search" placeholder="Search a product, store or category&hellip;" value="${esc(state.q)}" aria-label="Search deals">
    <select id="category" aria-label="Category">${catOpts}</select>
    <select id="store" aria-label="Store">${storeOpts}</select>
    <select id="mindisc" aria-label="Minimum discount">
      <option value="0"${state.minDiscount === 0 ? " selected" : ""}>Any discount</option>
      <option value="30"${state.minDiscount === 30 ? " selected" : ""}>30% off or more</option>
      <option value="50"${state.minDiscount === 50 ? " selected" : ""}>50% off or more</option>
    </select>
    <select id="signal" aria-label="Signal">
      <option value="all"${state.signal === "all" ? " selected" : ""}>All signals</option>
      <option value="real"${state.signal === "real" ? " selected" : ""}>Real deals only</option>
      <option value="hide-routine"${state.signal === "hide-routine" ? " selected" : ""}>Hide routine sales</option>
    </select>
    <select id="sort" aria-label="Sort">
      <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest discount</option>
      <option value="saving"${state.sort === "saving" ? " selected" : ""}>Biggest saving ($)</option>
      <option value="price-asc"${state.sort === "price-asc" ? " selected" : ""}>Lowest price</option>
      <option value="price-desc"${state.sort === "price-desc" ? " selected" : ""}>Highest price</option>
      <option value="az"${state.sort === "az" ? " selected" : ""}>A to Z</option>
    </select>
  </section>
  <p class="count" id="count"></p>
  <section class="deals" id="deals">${rows(deals)}</section>
  <p class="method"><b>How to read a signal.</b> REAL DEAL means a true low or a deep cut:
  a record low, the lowest price tracked, or 40%+ off the usual price. Strong price is a
  genuine saving that is not a record. Routine sale is a real saving with a modest cut
  that comes around often — worth knowing before you buy. Discounts are computed from
  the sale price and the usual price shown on the card.</p>`;
}

export function deal(d) {
  const pct = discountPct(d);
  const save = saveAmount(d);
  return `
  <article class="detail">
    <p class="back"><a href="#/">&larr; All deals</a></p>
    <div class="card-top">
      <span class="store">${d.store}</span>
      <span class="cat">${d.category}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <h1>${d.title}</h1>
    <div class="price-row big">
      <span class="price">${money(d.price)}</span>
      <span class="was">was ${money(d.was)}</span>
      <span class="save">save ${money(save)} (${pct}% off)</span>
    </div>
    <div class="signal signal-${d.signal}" title="${signalHint(d.signal)}">${signalLabel(d.signal)}</div>
    <p class="note">${d.note}</p>
    ${d.alsoAt ? `<p class="also">Same product elsewhere: ${d.alsoAt}.</p>` : ""}
    <dl class="facts">
      <div><dt>Store</dt><dd>${d.store}</dd></div>
      <div><dt>Category</dt><dd>${d.category}</dd></div>
      <div><dt>Sale price</dt><dd>${money(d.price)}</dd></div>
      <div><dt>Usual price</dt><dd>${money(d.was)}</dd></div>
      <div><dt>Price checked</dt><dd>${checkedLabel(d)}</dd></div>
      <div><dt>Where it was read</dt><dd>${d.source}</dd></div>
    </dl>
    <a class="go big" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
    <p class="method">Prices change fast on Black Friday. This page shows what the price was
    when it was checked, and where it was read, so you can decide for yourself.</p>
  </article>`;
}

export function missing() {
  return `<p class="empty">That deal is not here. <a href="#/">Back to all deals</a>.</p>`;
}
