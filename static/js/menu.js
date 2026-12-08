/* Luxus – customer (QR table) and public menu */
(function () {
  const { t, nm, esc, h, $, $$, icon, money, num } = LX;
  const app = $("#app");
  const m = location.pathname.match(/^\/t\/([^/]+)/);
  const QS = new URLSearchParams(location.search);
  const ST = window.LX_STATIC || null;
  const BOX = ST && ST.box ? ST.box.replace(/\/$/, "") : "";  // Cloudflare mailbox (orders while the cafe PC is off)
  // the public copy opens a table as /menu/?t=TOKEN when the cafe PC is off
  const TOKEN = m ? decodeURIComponent(m[1]) : (ST && /^[\w-]{4,64}$/.test(QS.get("t") || "") ? QS.get("t") : null);
  // the same phone keeps its id when it moves between the public copy and the cafe system (?dev=)
  if (/^[a-z0-9]{6,40}$/.test(QS.get("dev") || "")) localStorage.setItem("lx_device", QS.get("dev"));
  const DEVICE = localStorage.getItem("lx_device") || (() => { const d = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("lx_device", d); return d; })();
  /** Table calls: the cafe system first; if it cannot be reached and there is a mailbox, the mailbox. */
  async function tApi(method, path, body) {
    if (!S.mailbox) {
      try { return await LX.api(method, path, body); }
      catch (e) { if (e.code !== "network" || !BOX || !/^\/api\/t\/[^/]+(\/orders|\/status\?.*)?$/.test(path)) throw e; }
    }
    let res;
    try {
      res = await fetch(BOX + path.replace(/^\/api/, ""), { method, cache: "no-store",
        headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
    } catch (e) { const er = new Error("network"); er.code = "network"; throw er; }
    const data = await res.json().catch(() => null);
    if (!res.ok) { const er = new Error((data && data.detail) || "error"); er.code = er.message; throw er; }
    S.mailbox = true;
    (data && data.orders || []).forEach((o) => {  // the mailbox keeps UTC: show the phone's own time
      const d = new Date(String(o.created_at).replace(" ", "T"));
      if (!isNaN(d)) o.created_at = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} ${d.toTimeString().slice(0, 8)}`;
    });
    return data;
  }
  // in mailbox mode: as soon as the cafe system answers again, go back to it (same phone id → same orders)
  function watchLive() {
    if (!ST || !ST.live) return;
    const check = () => fetch(ST.live + "/api/ping", { cache: "no-store" }).then((r) => {
      if (r.ok) location.replace(ST.live + "/t/" + encodeURIComponent(TOKEN) + "?dev=" + encodeURIComponent(DEVICE));
    }).catch(() => {});
    setInterval(() => { if (!document.hidden) check(); }, 10000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
  }
  // on the cafe system: if it stops answering (the PC was turned off), move to the public copy of the menu,
  // which comes back here by itself when the PC is on again
  let liveFails = 0;
  function liveLost(e) {
    if (ST || !TOKEN || !e || e.code !== "network") { liveFails = 0; return; }
    const cdn = S.settings && S.settings.cdn;
    if (++liveFails >= 3 && cdn) location.replace(cdn + "/menu/?t=" + encodeURIComponent(TOKEN) + "&dev=" + encodeURIComponent(DEVICE));
  }
  const CART_KEY = "lx_cart_" + (TOKEN || "public");

  const S = {
    settings: {}, cats: [], items: [], cat: null, search: "",
    table: null, canOrder: false, closed: [],
    cart: JSON.parse(sessionStorage.getItem(CART_KEY) || "[]"),
    orders: [], billTotal: 0, openCalls: [], stages: {}, lastPoll: 0,
  };
  const atmo = new LXAtmosphere($("#atmo"));
  atmo.set("home");

  // ---------------------------------------------------------------- helpers
  const itemById = (id) => S.items.find((i) => i.id === id);
  const catById = (id) => S.cats.find((c) => c.id === id);
  const saveCart = () => sessionStorage.setItem(CART_KEY, JSON.stringify(S.cart));
  const cartCount = () => S.cart.reduce((a, l) => a + l.qty, 0);
  const cartTotal = () => S.cart.reduce((a, l) => a + l.qty * ((itemById(l.item_id) || {}).price || 0), 0);
  const secondary = (o) => (LX.lang === "en" ? o.name_ar : o.name_en);
  const priceHtml = (it) => `<span class="price">${it.old_price ? `<s class="old">${num(it.old_price)}</s>` : ""}${num(it.price)}<small>${t("currency")}</small></span>`;
  // sections closed today for QR ordering (kitchen off...): only customers at a table see it, not the public menu
  const isClosed = (catId) => !!S.table && S.closed.includes(catId);
  const canAdd = (it) => S.canOrder && it.available && !isClosed(it.category_id);
  // Customers on the internet get the photos from the GitHub copy (fast CDN); inside the cafe they come from the PC.
  const LOCAL_HOST = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
  const imgSrc = (p) => { const c = S.settings.cdn; return c && !window.LX_STATIC && !LOCAL_HOST && /^\/(static\/img|uploads)\//.test(p) ? c + p : p; };
  const artHtml = (item, cat) => item.image
    ? `<img src="${esc(imgSrc(item.image))}" data-fb="${esc(item.image)}" onerror="this.onerror=null;this.src=this.dataset.fb" alt="" loading="lazy">`
    : icon((cat || {}).theme || "food");
  const mapsUrl = () => (/^https:\/\//.test(S.settings.maps_url || "") ? S.settings.maps_url : "");

  // ---------------------------------------------------------------- splash
  if (!sessionStorage.getItem("lx_splash")) {
    const sp = h(`<div class="splash"><div>${LX.logo("lg")}<div class="splash-line"></div></div></div>`);
    const w = $(".word", sp);
    w.innerHTML = "LUXUS".split("").map((c, i) => `<span class="${c === "X" ? "x" : ""}" style="animation-delay:${i * 0.09}s">${c}</span>`).join("");
    document.body.appendChild(sp);
    setTimeout(() => sp.classList.add("out"), 1500);
    setTimeout(() => sp.remove(), 2300);
    sessionStorage.setItem("lx_splash", "1");
  }

  // ---------------------------------------------------------------- layout
  function renderShell() {
    const s = S.settings;
    app.innerHTML = `
      <header class="topbar">
        ${LX.logo("sm")}
        <div class="grow"></div>
        ${S.table ? `<span class="table-badge">${icon("table")} ${t("table")} ${S.table.number}</span>` : ""}
        ${mapsUrl() ? `<a class="icon-btn" href="${esc(mapsUrl())}" target="_blank" rel="noopener" aria-label="${esc(t("location"))}" title="${esc(t("location"))}">${icon("pin")}</a>` : ""}
        <button class="icon-btn" id="btnSearch" aria-label="search">${icon("search")}</button>
        <div id="langSlot"></div>
      </header>
      <div class="search-bar" id="searchBar"><input class="input" id="searchInput" placeholder="${t("search")}" autocomplete="off"></div>
      <section class="hero">
        <div class="lx-logo"><div class="word">${"LUXUS".split("").map((c, i) => `<span class="${c === "X" ? "x" : ""}" style="animation-delay:${0.3 + i * 0.08}s">${c}</span>`).join("")}</div>
          <div class="tag">${esc(s.shop_tagline || "CAFE & RESTAURANT")}</div></div>
        <p class="welcome">${esc(s["welcome_" + LX.lang] || t("welcome"))}</p>
        ${contactIcons()}
        ${S.mailbox && !S.offline ? `<div class="public-hint box">${icon("alert")}<div>${t("box_hint")}</div></div>` : ""}
        ${S.table && !S.mailbox ? `<div class="services">
            <button class="svc" data-call="captain">${icon("waiter")}<span>${t("call_captain")}</span></button>
            <button class="svc" data-call="bill">${icon("receipt")}<span>${t("request_bill")}</span></button>
            <button class="svc" data-call="coal">${icon("flame")}<span>${t("hookah_coal")}</span></button>
          </div>` : ""}
        ${S.offline ? `<div class="off-card"><div class="off-ic">${icon("clock")}</div>
            <h3>${t("off_title")}</h3><p>${t("off_sub")}</p>
            <div class="off-wait"><i></i><i></i><i></i><span>${t("off_wait")}</span></div></div>` : ""}
        ${S.canOrder && S.closed.length ? `<div class="public-hint closed">${icon("lock")}<div>${t("sec_closed_hint")}: <b>${S.cats.filter((c) => S.closed.includes(c.id)).map((c) => esc(nm(c))).join("، ")}</b></div></div>` : ""}
        ${!S.canOrder && !S.offline ? `<div class="public-hint ${S.table && S.ordering && !S.tableOpen ? "closed" : ""}">${icon(S.table && S.ordering && !S.tableOpen ? "lock" : "qr")}<div>${
          S.table ? (S.ordering && !S.tableOpen ? t("table_closed_hint") : t("ordering_off")) : t("public_hint")}</div></div>` : ""}
      </section>
      <div class="cats-wrap"><nav class="cats" id="cats"></nav></div>
      <div class="cat-head" id="catHead"></div>
      <main class="items" id="items"></main>
      ${eventsHtml()}
      ${mapsUrl() ? `<section class="loc-card"><a href="${esc(mapsUrl())}" target="_blank" rel="noopener">
          <span class="loc-pin">${icon("pin")}</span>
          <span class="loc-txt"><small>LUXUS LOCATION</small><b>${t("location")}</b><span>${esc(s["address_" + LX.lang] || "")}</span></span>
          <span class="loc-go">${t("open_map")} ${icon(document.documentElement.dir === "rtl" ? "left" : "right")}</span></a></section>` : ""}
      <footer class="footer">
        <button class="fb-card" id="btnFeedback">${icon("chat")}<div><b>${t("feedback")}</b><span>${t("fb_title")}</span></div></button>
        ${contactIcons("social")}
        <div class="copy">© LUXUS Cafe &amp; Restaurant</div>
      </footer>
      ${S.canOrder ? `<div class="cart-bar" id="cartBar"><span class="count" id="cartCount">0</span><span class="lbl">${t("cart")}</span><span class="tot" id="cartTot"></span><span class="go">${icon("cart")}</span></div>` : ""}
      ${S.table ? `<button class="orders-fab hidden" id="ordersFab" aria-label="orders">${icon("receipt")}<span class="badge" id="ordersBadge"></span></button>` : ""}
    `;
    $("#langSlot").replaceWith(compactLang());
    $("#btnSearch").onclick = toggleSearch;
    $("#searchInput").oninput = (e) => { S.search = e.target.value.trim().toLowerCase(); renderItems(); };
    $("#btnFeedback").onclick = openFeedback;
    $$("[data-book]").forEach((b) => (b.onclick = () => openReservation(b.dataset.book)));
    $$(".svc").forEach((b) => (b.onclick = () => callStaff(b.dataset.call, b)));
    if ($("#cartBar")) $("#cartBar").onclick = openCart;
    if ($("#ordersFab")) $("#ordersFab").onclick = openOrders;
    renderCats(); renderItems(true); updateCartBar(); updateOrdersFab(); markCalls();
    bindSwipe();
    myBookings();
  }

  /** WhatsApp · Instagram · location as round icons only (no text). */
  function contactIcons(cls = "") {
    const s = S.settings, ig = LX.instaLink(s.instagram);
    const parts = [
      s.phone ? LX.waBtn(s.phone, "ci ci-wa", "", true) : "",
      ig ? `<a class="ci ci-ig" target="_blank" rel="noopener" href="${esc(ig.url)}" aria-label="Instagram ${esc(ig.name)}" title="Instagram">${icon("insta")}</a>` : "",
      mapsUrl() ? `<a class="ci ci-loc" target="_blank" rel="noopener" href="${esc(mapsUrl())}" aria-label="${esc(t("location"))}" title="${esc(t("location"))}">${icon("pin")}</a>` : "",
    ].filter(Boolean);
    return parts.length ? `<div class="contact-icons ${cls}">${parts.join("")}</div>` : "";
  }

  function compactLang() {
    const names = { ku: "کوردی", ar: "عربي", en: "EN" };
    const el = h(`<div class="lang-dd"><button class="icon-btn lang-btn">${names[LX.lang]}</button>
      <div class="lang-menu">${Object.entries(names).map(([k, v]) => `<button data-l="${k}" class="${k === LX.lang ? "on" : ""}">${v}</button>`).join("")}</div></div>`);
    $(".lang-btn", el).onclick = (e) => { e.stopPropagation(); el.classList.toggle("open"); };
    $$(".lang-menu button", el).forEach((b) => (b.onclick = () => LX.setLang(b.dataset.l)));
    document.addEventListener("click", () => el.classList.remove("open"));
    return el;
  }

  // The whole menu is one long page: every category is a section, the tabs jump to it, and the background
  // (atmosphere) follows the section the customer is looking at.
  const shownCats = () => S.cats.filter((c) => S.items.some((i) => i.category_id === c.id));
  function renderCats() {
    const box = $("#cats");
    box.innerHTML = shownCats().map((c) => `<button class="cat ${S.cat === c.id ? "on" : ""}" data-id="${c.id}">${icon(c.theme)}<span>${esc(nm(c))}</span></button>`).join("");
    $$(".cat", box).forEach((b) => (b.onclick = () => selectCat(+b.dataset.id, true)));
  }

  /** Jump to a category (scroll=true) and/or mark it as the current one. */
  function selectCat(id, scroll) {
    if (scroll && S.search) { S.search = ""; $("#searchInput").value = ""; $("#searchBar").classList.remove("open"); renderItems(false); }
    if (scroll) {
      const sec = $(`.sec-head[data-cat="${id}"]`);
      if (sec) scrollTo({ top: sec.getBoundingClientRect().top + scrollY - stickyTop(), behavior: "smooth" });
    }
    markCat(id);
  }
  const stickyTop = () => { const cw = $(".cats-wrap"); return (cw ? cw.getBoundingClientRect().bottom : 120) + 4; };
  function markCat(id) {
    if (id === S.cat && S.marked) return;
    S.cat = id; S.marked = true;
    const c = catById(id);
    atmo.set(S.search ? "home" : c ? c.theme : "home");
    $$(".cat").forEach((b) => b.classList.toggle("on", +b.dataset.id === id));
    const btn = $(`.cat[data-id="${id}"]`);
    if (btn) btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
  // which section is under the tabs now? -> its background
  let spyQueued = false;
  function spy() {
    spyQueued = false;
    if (S.search) return;
    const line = stickyTop() + innerHeight * 0.18;
    let cur = null;
    for (const hd of $$(".sec-head")) { if (hd.getBoundingClientRect().top <= line) cur = +hd.dataset.cat; else break; }
    markCat(cur);
  }
  addEventListener("scroll", () => { if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy); } }, { passive: true });

  function renderItems(animate) {
    const head = $("#catHead"), grid = $("#items");
    let list, html;
    if (S.search) {
      list = S.items.filter((i) => [i.name_ku, i.name_ar, i.name_en].join(" ").toLowerCase().includes(S.search));
      head.innerHTML = `<div class="art">${icon("search")}</div><div><h2>${t("search").replace("...", "")}</h2><p>${list.length} ${t("items_count")}</p></div>`;
      head.style.display = "";
      atmo.set("home");
      html = list.length ? list.map((it, i) => cardHtml(it, i)).join("") : `<div class="empty no-results">${icon("search")}${t("nothing_here")}</div>`;
    } else {
      head.innerHTML = ""; head.style.display = "none";
      let n = 0;
      html = shownCats().map((c) => {
        const its = S.items.filter((i) => i.category_id === c.id);
        return `<div class="cat-head sec-head" data-cat="${c.id}" style="--accent:${(window.LX_ACCENT || {})[c.theme] || "#d4af37"}">
            <div class="art">${icon(c.theme)}</div><div><h2>${esc(nm(c))}</h2>${nm(c, "desc") ? `<p>${esc(nm(c, "desc"))}</p>` : ""}</div></div>`
          + (isClosed(c.id) ? `<div class="sec-closed">${icon("lock")}<span>${t("sec_closed")}</span></div>` : "")
          + its.map((it) => cardHtml(it, animate ? n++ : 99)).join("");
      }).join("");
    }
    if (animate) { head.classList.remove("anim"); void head.offsetWidth; head.classList.add("anim"); }
    grid.innerHTML = html;
    if (!S.search) requestAnimationFrame(spy);
    $$(".item-card", grid).forEach((el) => {
      const it = itemById(+el.dataset.id);
      el.onclick = (e) => {
        if (!it.available) return;
        if (e.target.closest(".add-btn")) { quickAdd(it, e.target.closest(".add-btn")); e.stopPropagation(); return; }
        openItem(it);
      };
    });
  }

  function cardHtml(it, i) {
    const c = catById(it.category_id) || {};
    const inCart = S.cart.filter((l) => l.item_id === it.id).reduce((a, l) => a + l.qty, 0);
    return `<article class="item-card ${it.available ? "" : "off"}" data-id="${it.id}" style="--i:${Math.min(i, 14)};--accent:${(window.LX_ACCENT || {})[c.theme] || "#d4af37"}">
      ${!it.available ? `<div class="ribbon">${t("unavailable")}</div>` : ""}
      ${it.old_price ? `<span class="sale-badge">-${it.off}%</span>` : ""}
      ${it.featured ? `<span class="pill gold feat">${icon("star")} </span>` : ""}
      ${inCart ? `<span class="in-cart">${inCart}</span>` : ""}
      <div class="ph">${artHtml(it, c)}</div>
      <div class="body">
        <h4>${esc(nm(it))}</h4>
        <div class="sub">${esc(secondary(it) || "")}</div>
        ${nm(it, "desc") ? `<p class="desc">${esc(nm(it, "desc"))}</p>` : ""}
        <div class="foot">${priceHtml(it)}${canAdd(it) ? `<button class="add-btn" aria-label="${t("add")}">${icon("plus")}</button>` : ""}</div>
      </div></article>`;
  }

  function toggleSearch() {
    const bar = $("#searchBar"), open = !bar.classList.contains("open");
    bar.classList.toggle("open", open);
    if (open) setTimeout(() => $("#searchInput").focus(), 200);
    else { S.search = ""; $("#searchInput").value = ""; renderItems(false); }
  }

  function bindSwipe() {
    const grid = $("#items");
    let x0 = null, y0 = null;
    grid.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    grid.addEventListener("touchend", (e) => {
      if (x0 === null || S.search) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
      const cats = shownCats(), idx = cats.findIndex((c) => c.id === S.cat);
      const rtl = document.documentElement.dir === "rtl";
      const next = idx + ((dx < 0) !== rtl ? 1 : -1);
      if (cats[next]) selectCat(cats[next].id, true);  // swipe = next / previous section
    }, { passive: true });
  }

  // ---------------------------------------------------------------- cart
  function addToCart(it, qty = 1, note = "") {
    const line = S.cart.find((l) => l.item_id === it.id && (l.note || "") === (note || ""));
    if (line) line.qty = Math.min(10, line.qty + qty); else S.cart.push({ item_id: it.id, qty, note });  // max 10 per item (server rule)
    saveCart(); updateCartBar(true);
    const card = $(`.item-card[data-id="${it.id}"]`);
    if (card) card.outerHTML = cardHtml(it, 0).replace("--i:0", "--i:0;animation:none");
    renderItemsBindOnly();
    LX.sound("pop");
  }
  function renderItemsBindOnly() {
    $$(".item-card").forEach((el) => {
      const it = itemById(+el.dataset.id);
      el.onclick = (e) => {
        if (!it.available) return;
        if (e.target.closest(".add-btn")) { quickAdd(it, e.target.closest(".add-btn")); e.stopPropagation(); return; }
        openItem(it);
      };
    });
  }
  function flyFrom(el) {
    const bar = $("#cartBar"); if (!el || !bar) return;
    const a = el.getBoundingClientRect(), b = bar.getBoundingClientRect();
    const dot = h('<div class="fly-dot"></div>');
    dot.style.left = a.left + a.width / 2 - 11 + "px"; dot.style.top = a.top + a.height / 2 - 11 + "px";
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.transform = `translate(${b.left + 30 - a.left - a.width / 2}px, ${b.top + 10 - a.top - a.height / 2}px) scale(0.4)`;
      dot.style.opacity = "0.3";
    });
    setTimeout(() => dot.remove(), 800);
  }
  function quickAdd(it, btn) { flyFrom(btn); addToCart(it, 1, ""); }

  function updateCartBar(bump) {
    const bar = $("#cartBar"); if (!bar) return;
    const n = cartCount();
    bar.classList.toggle("show", n > 0);
    $("#cartCount").textContent = n;
    $("#cartTot").textContent = money(cartTotal());
    if (bump) { bar.classList.remove("bump"); void bar.offsetWidth; bar.classList.add("bump"); }
    const fab = $("#ordersFab"); if (fab) fab.classList.toggle("low", n === 0);
  }

  function openItem(it) {
    const c = catById(it.category_id) || {};
    let qty = 1, note = "";
    const body = h(`<div style="--accent:${(window.LX_ACCENT || {})[c.theme] || "#d4af37"}">
      <div class="is-hero">${artHtml(it, c)}<button class="icon-btn close">${icon("x")}</button></div>
      <div class="is-body">
        <h3>${esc(nm(it))}</h3><div class="sub">${esc(secondary(it) || "")}</div>
        ${nm(it, "desc") ? `<p class="desc">${esc(nm(it, "desc"))}</p>` : ""}
        <div class="is-row">${priceHtml(it)}${canAdd(it) ? `<div class="qty-step"><button data-d="-1">${icon("minus")}</button><span class="q">1</span><button data-d="1">${icon("plus")}</button></div>` : ""}</div>
        ${canAdd(it) ? `<div class="chips">${t("quick_notes").map((q) => `<button class="chip">${esc(q)}</button>`).join("")}</div>
          <textarea class="input" rows="2" placeholder="${t("note_ph")}"></textarea>` : ""}
      </div>
      ${canAdd(it) ? `<button class="btn gold lg is-add">${icon("cart")} <span>${t("add")}</span> · <span class="tt">${money(it.price)}</span></button>` : '<div style="height:16px"></div>'}
    </div>`);
    const md = LX.modal({ body, sheet: true, cls: "item-sheet" });
    $(".close", body).onclick = () => md.close();
    if (!canAdd(it)) return;
    const ta = $("textarea", body);
    const upd = () => { $(".q", body).textContent = qty; $(".tt", body).textContent = money(qty * it.price); };
    $$(".qty-step button", body).forEach((b) => (b.onclick = () => { qty = Math.max(1, Math.min(10, qty + +b.dataset.d)); upd(); LX.sound("pop"); }));
    $$(".chip", body).forEach((ch) => (ch.onclick = () => {
      ch.classList.toggle("on");
      const parts = ta.value.split("،").map((x) => x.trim()).filter(Boolean);
      const v = ch.textContent;
      const i = parts.indexOf(v);
      if (i >= 0) parts.splice(i, 1); else parts.push(v);
      ta.value = parts.join("، ");
    }));
    $(".is-add", body).onclick = () => { note = ta.value.trim().slice(0, 200); flyFrom($(".is-add", body)); addToCart(it, qty, note); md.close(); LX.toast(`${t("added")} · ${nm(it)}`, "ok", 1500); };
  }

  function openCart() {
    const body = h("<div></div>");
    const render = () => {
      if (!S.cart.length) { body.innerHTML = `<div class="empty">${icon("cart")}${t("empty_cart")}</div>`; return; }
      body.innerHTML = S.cart.map((l, idx) => {
        const it = itemById(l.item_id); if (!it) return "";
        return `<div class="cart-line" data-i="${idx}" style="animation-delay:${idx * 40}ms">
          <div class="info"><b>${esc(nm(it))}</b>
            <button class="lnote ${l.note ? "" : "add"}">${icon("note")} ${l.note ? esc(l.note) : t("note")}</button></div>
          <div class="right"><div class="qty-step"><button data-d="-1">${icon(l.qty === 1 ? "trash" : "minus")}</button><span>${l.qty}</span><button data-d="1">${icon("plus")}</button></div>
            <div class="lt">${money(l.qty * it.price)}</div></div></div>`;
      }).join("") + `
        <label class="field" style="margin-top:14px"><span>${t("order_note")}</span><textarea class="input" id="orderNote" rows="2" placeholder="${t("note_ph")}">${esc(S.orderNote || "")}</textarea></label>
        <div class="sum-row"><span>${t("total")}</span><span class="v">${money(cartTotal())}</span></div>`;
      $$(".cart-line", body).forEach((row) => {
        const l = S.cart[+row.dataset.i];
        $$(".qty-step button", row).forEach((b) => (b.onclick = () => {
          l.qty = Math.min(10, l.qty + +b.dataset.d);
          if (l.qty <= 0) S.cart.splice(+row.dataset.i, 1);
          saveCart(); updateCartBar(); render(); renderItems(false);
        }));
        $(".lnote", row).onclick = async () => {
          const v = await LX.prompt(t("note"), { value: l.note, placeholder: t("note_ph"), chips: t("quick_notes") });
          if (v !== null) { l.note = v.slice(0, 200); saveCart(); render(); }
        };
      });
      $("#orderNote", body).oninput = (e) => (S.orderNote = e.target.value);
    };
    render();
    LX.modal({ title: `${icon("cart")} ${t("your_order")} · ${t("table")} ${S.table.number}`, body, sheet: true,
      actions: [{ label: `${icon("check")} ${t("send_order")}`, cls: "gold lg", onClick: sendOrder }] });
  }

  async function sendOrder() {
    if (!S.cart.length) return false;
    try {
      await tApi("POST", `/api/t/${encodeURIComponent(TOKEN)}/orders`, { device_id: DEVICE, note: S.orderNote || "", items: S.cart.map((l) => {
        const it = S.items.find((x) => x.id === l.item_id) || {};  // names + price only for showing the order in the mailbox
        return { item_id: l.item_id, qty: l.qty, note: l.note, name_ku: it.name_ku, name_ar: it.name_ar, name_en: it.name_en, price: it.price };
      }) });
    } catch (e) { LX.toast(LX.errText(e.code), "err", 3500); LX.sound("err"); if (e.code === "item_unavailable") loadMenu(); return false; }
    S.cart = []; S.orderNote = ""; saveCart(); updateCartBar(); renderItems(false);
    LX.sound("ok"); confetti();
    LX.modal({ body: `<div class="success"><div class="ring"><svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="30"/><path d="M22 36l9 9 17-19"/></svg></div>
      <h3>${t(S.mailbox ? "box_sent" : "order_sent")}</h3><p class="muted">${t(S.mailbox ? "box_sent_sub" : "order_sent_sub")}</p></div>`,
      actions: [{ label: t("my_orders"), cls: "gold", onClick: () => { setTimeout(openOrders, 300); } }] });
    poll(true);
    return true;
  }

  function confetti() {
    const colors = ["#d4af37", "#f6dc8a", "#5fb4ff", "#3ddc97", "#ff8cc8", "#fff"];
    for (let i = 0; i < 46; i++) {
      const c = h('<i class="confetti"></i>');
      c.style.background = colors[i % colors.length];
      c.style.setProperty("--tx", (Math.random() * 2 - 1) * innerWidth * 0.5 + "px");
      c.style.setProperty("--ty", (Math.random() * -1 + 0.6) * innerHeight * 0.6 + "px");
      c.style.setProperty("--r", Math.random() * 720 + "deg");
      c.style.animationDelay = Math.random() * 0.15 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 1700);
    }
  }

  // ---------------------------------------------------------------- orders / status
  const STAGE_P = { pending: 0, accepted: 1 / 3, ready: 2 / 3, served: 1 };
  function ordersHtml() {
    if (!S.orders.length) return `<div class="empty">${icon("receipt")}${t("nothing_here")}</div>`;
    const html = S.orders.map((o, i) => {
      const stage = o.stage;
      const steps = ["sent", "accepted", "ready", "served"];
      const idx = { queued: 0, pending: 0, accepted: 1, ready: 2, served: 3 }[stage] ?? 0;
      const pillCls = { queued: "orange", pending: "orange", accepted: "blue", ready: "green", served: "gold", rejected: "red", cancelled: "red" }[stage];
      return `<div class="ord ${stage}" style="animation-delay:${i * 50}ms">
        <div class="ord-head"><span class="t">#${o.id}<small>${LX.clock(o.created_at)}</small></span><span class="pill ${pillCls}">${t("st_" + stage)}</span></div>
        ${stage === "cancelled" ? "" : stage === "rejected" ? (o.reject_reason ? `<p class="muted" style="margin:0 0 8px">${esc(o.reject_reason)}</p>` : "") :
          `<div class="steps" style="--p:${STAGE_P[stage] ?? 0}"><span class="fill"></span>${steps.map((s, k) =>
            `<div class="step ${k <= idx ? "done" : ""} ${k === idx && stage !== "served" ? "cur" : ""}"><i>${icon("check")}</i>${t("step_" + s)}</div>`).join("")}</div>`}
        <div class="ord-items">${o.items.filter((x) => x.status !== "void").map((x) =>
          `<div><span>${x.qty}× ${esc(nm(x))}${x.note ? ` <span class="nt">(${esc(x.note)})</span>` : ""}</span><span class="v">${num(x.qty * x.price)}</span></div>`).join("")}</div>
        ${stage === "pending" ? `<button class="btn ghost sm ord-cancel" data-ocancel="${o.id}">${icon("x")} ${t("cancel_my_order")}</button>` : ""}
      </div>`;
    }).join("");
    return S.mailbox ? html : html + `<div class="bill-total"><span>${t("bill")}</span><span class="v">${money(S.billTotal)}</span></div>`;
  }
  let ordersModal = null;
  function openOrders() {
    $("#ordersFab") && $("#ordersFab").classList.remove("alert");
    ordersModal = LX.modal({ title: `${icon("receipt")} ${t("my_orders")} · ${t("table")} ${S.table.number}`, body: ordersHtml(), sheet: true,
      onClose: () => (ordersModal = null),
      actions: S.mailbox ? [] : [{ label: `${icon("receipt")} ${t("request_bill")}`, cls: "ghost", onClick: () => { callStaff("bill"); return false; } }] });
    poll(true);
  }
  function updateOrdersFab() {
    const fab = $("#ordersFab"); if (!fab) return;
    fab.classList.toggle("hidden", !S.orders.length);
    const active = S.orders.filter((o) => ["pending", "accepted", "ready"].includes(o.stage)).length;
    const b = $("#ordersBadge"); b.textContent = active || ""; b.dataset.n = active;
  }
  function markCalls() {
    $$(".svc").forEach((b) => b.classList.toggle("waiting", S.openCalls.includes(b.dataset.call)));
  }

  async function poll(force) {
    if (!TOKEN || !S.table) return;
    if (!force && Date.now() - S.lastPoll < 4000) return;
    S.lastPoll = Date.now();
    try {
      const r = await tApi("GET", `/api/t/${encodeURIComponent(TOKEN)}/status?device=${encodeURIComponent(DEVICE)}`);
      r.orders.forEach((o) => {
        const prev = S.stages[o.id];
        if (prev && prev !== o.stage) {
          if (o.stage === "ready") { LX.toast(t("order_ready_toast"), "ok", 5000); LX.sound("ready"); $("#ordersFab") && $("#ordersFab").classList.add("alert"); }
          else if (o.stage === "accepted") { LX.toast(t("order_accepted_toast"), "ok"); LX.sound("ok"); }
          else if (o.stage === "rejected") { LX.toast(t("st_rejected"), "err", 4000); LX.sound("err"); }
        }
        S.stages[o.id] = o.stage;
      });
      S.orders = r.orders; S.billTotal = r.total; S.openCalls = r.open_calls || [];
      const ord = typeof r.ordering === "boolean" ? r.ordering : S.ordering;
      if (Array.isArray(r.closed_cats) && r.closed_cats.join() !== S.closed.join()) {  // a section was closed / opened
        S.closed = r.closed_cats; S.cart = S.cart.filter((l) => { const it = itemById(l.item_id); return it && !isClosed(it.category_id); });
        const y = scrollY; renderShell(); selectCat(S.cat, false); scrollTo(0, y); updateCartBar();
      }
      if ((typeof r.open === "boolean" && r.open !== S.tableOpen) || ord !== S.ordering) {  // table opened / closed, or QR stopped
        const was = S.canOrder;
        S.tableOpen = typeof r.open === "boolean" ? r.open : S.tableOpen; S.ordering = ord; S.canOrder = S.ordering && S.tableOpen;
        const y = scrollY; renderShell(); selectCat(S.cat, false); scrollTo(0, y); updateCartBar();
        if (S.canOrder && !was) { LX.toast(t("table_opened_customer"), "ok", 4000); LX.sound("ok"); }
      }
      updateOrdersFab(); markCalls();
      if (ordersModal) ordersModal.body.innerHTML = ordersHtml();
      liveFails = 0;
    } catch (e) { liveLost(e); /* offline: try later */ }
  }

  // the customer cancels his own order while it still waits for the cashier
  document.addEventListener("click", async (e) => {
    const b = e.target.closest && e.target.closest("[data-ocancel]");
    if (!b) return;
    if (!(await LX.confirm(t("cancel_my_order") + "?", t("cancel_my_order_hint"), t("cancel_my_order"), true))) return;
    b.disabled = true;
    try {
      await LX.api("POST", `/api/t/${encodeURIComponent(TOKEN)}/orders/${b.dataset.ocancel}/cancel`, { device_id: DEVICE });
      LX.toast(t("order_cancelled_ok"), "ok", 3500); LX.sound("pop");
    } catch (er) { LX.toast(LX.errText(er.code), "err", 4500); LX.sound("err"); }
    poll(true);
  });

  async function callStaff(kind, btn) {
    try {
      await LX.api("POST", `/api/t/${encodeURIComponent(TOKEN)}/call`, { kind });
      LX.toast(t("call_sent"), "ok", 3000); LX.sound("ok");
      if (!S.openCalls.includes(kind)) S.openCalls.push(kind);
      markCalls();
    } catch (e) { LX.toast(LX.errText(e.code), "err"); }
  }

  // ---------------------------------------------------------------- feedback
  function openFeedback() {
    let kind = "suggestion", rating = 0;
    const body = h(`<div>
      <div class="seg">${["complaint", "suggestion", "praise"].map((k) => `<button data-k="${k}" class="${k === kind ? "on" : ""}">${t("fb_" + k)}</button>`).join("")}</div>
      <div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button data-n="${n}">${icon("star")}</button>`).join("")}</div>
      <textarea class="input" rows="4" id="fbText" placeholder="${t("fb_text_ph")}"></textarea>
      <div class="fb-grid"><input class="input" id="fbName" placeholder="${t("fb_name")}"><input class="input" id="fbPhone" type="tel" placeholder="${t("fb_phone")}"></div>
    </div>`);
    $$(".seg button", body).forEach((b) => (b.onclick = () => { kind = b.dataset.k; $$(".seg button", body).forEach((x) => x.classList.toggle("on", x === b)); }));
    $$(".stars button", body).forEach((b) => (b.onclick = () => { rating = +b.dataset.n; $$(".stars button", body).forEach((x) => x.classList.toggle("on", +x.dataset.n <= rating)); LX.sound("pop"); }));
    LX.modal({ title: `${icon("chat")} ${t("feedback")}`, body, sheet: true,
      actions: [{ label: t("fb_send"), cls: "gold lg", onClick: async () => {
        const text = $("#fbText", body).value.trim();
        if (text.length < 2) { $("#fbText", body).focus(); return false; }
        try {
          await LX.api("POST", "/api/feedback", { kind, rating, text, name: $("#fbName", body).value, phone: $("#fbPhone", body).value, table_token: TOKEN });
        } catch (e) { LX.toast(LX.errText(e.code), "err"); return false; }
        LX.toast(t("fb_thanks"), "ok", 3500); LX.sound("ok");
      } }] });
  }

  // ---------------------------------------------------------------- events & reservations (from the old menu)
  function eventsHtml() {
    const s = S.settings, canBook = s.reservations_on !== "0";
    const card = (key, kind, tag, emoji) => `<article class="ev-card ${key}">
      <div class="ev-art"><span class="ev-emoji">${emoji}</span><i></i><i></i><i></i><span class="ev-tag">${tag}</span></div>
      <div class="ev-body"><h3>${t(`ev_${key}_t`)}</h3><p class="ev-sub">${t(`ev_${key}_s`)}</p><p class="ev-desc">${t(`ev_${key}_d`)}</p>
        <div class="ev-acts">${canBook ? `<button class="btn gold" data-book="${kind}">${icon("star")} ${t("book_now")}</button>` : ""}
          ${s.phone ? LX.waBtn(s.phone, "ci ci-wa", "", true) : ""}</div></div></article>`;
    return `<section class="events">
      <div class="ev-head"><span class="ev-kicker">👑 ${t("events_sub")}</span><h2>${t("events_title")}</h2></div>
      <div class="my-res" id="myRes"></div>
      <div class="ev-grid">${card("wedding", "wedding", "VIP CORNER", "💍")}${card("bday", "birthday", "BIRTHDAY PARTY", "🎂")}</div>
      <p class="ev-note">✦ ${t("ev_note")}</p></section>`;
  }

  /** The customer's bookings (kept on this phone) with our answer: waiting / accepted 🎉 / sorry. */
  async function myBookings() {
    const d = new Date(), pad = (n) => String(n).padStart(2, "0");
    const today = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    let mine = JSON.parse(localStorage.getItem("lx_my_res") || "[]").filter((x) => x.date >= today);
    const box = $("#myRes");
    if (!mine.length) { if (box) box.innerHTML = ""; return; }
    let list;
    try { list = await LX.api("GET", "/api/res-status?ids=" + mine.map((x) => `${x.id}:${x.key}`).join(",")); } catch (e) { return; }
    const ICON = { new: "⏳", confirmed: "🎉", declined: "🙏", cancelled: "🙏", done: "🤍" };
    let changed = false;
    for (const m of mine) {
      const r = list.find((x) => x.id === m.id);
      if (!r) continue;
      if (m.seen !== r.status) {  // our answer arrived since last time: tell the customer once
        if (r.status === "confirmed") { LX.toast(`🎉 ${t("res_ok_toast")}`, "ok", 6000); LX.sound("ok"); }
        else if (r.status === "declined" || r.status === "cancelled") { LX.toast(`🙏 ${t("res_sorry_toast")}`, "warn", 6000); }
        m.seen = r.status; changed = true;
      }
      m.r = r;
    }
    if (changed) localStorage.setItem("lx_my_res", JSON.stringify(mine.map(({ r, ...x }) => x)));
    if (!$("#myRes")) return;
    $("#myRes").innerHTML = mine.filter((m) => m.r && !m.hidden).map((m) => {
      const r = m.r, when = `${LX.dateNice(r.date)} · ${r.time || ""}`;
      return `<div class="my-res-card ${r.status}"><span class="mr-ic">${ICON[r.status] || "⏳"}</span>
        <div><b>${t("rk_" + r.kind)} · ${t("res_st_" + r.status)}</b><span dir="auto">${esc(when)}</span></div>
        <button class="x" data-hide="${r.id}" aria-label="${t("close")}">×</button></div>`;
    }).join("");
    $$("[data-hide]", $("#myRes")).forEach((b) => (b.onclick = () => {
      const all = JSON.parse(localStorage.getItem("lx_my_res") || "[]");
      all.forEach((x) => { if (String(x.id) === b.dataset.hide) x.hidden = true; });
      localStorage.setItem("lx_my_res", JSON.stringify(all)); myBookings();
    }));
  }

  function openReservation(kind) {
    const kinds = ["wedding", "birthday", "engagement", "graduation", "family", "business", "other"];
    const d = new Date(), pad = (n) => String(n).padStart(2, "0");
    const today = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const last = new Date(Date.now() + 365 * 864e5);
    const max = `${last.getFullYear()}-${pad(last.getMonth() + 1)}-${pad(last.getDate())}`;
    const saved = JSON.parse(localStorage.getItem("lx_res_me") || "{}");
    const body = h(`<form class="res-form" autocomplete="on" onsubmit="return false">
      <div class="res-kinds">${kinds.map((k) => `<button type="button" class="chip ${k === kind ? "on" : ""}" data-k="${k}">${t("rk_" + k)}</button>`).join("")}</div>
      <div class="fb-grid"><input class="input" name="name" placeholder="${esc(t("res_name"))}" value="${esc(saved.name || "")}" maxlength="80" minlength="2" autocomplete="name" required>
        <input class="input" name="phone" type="tel" placeholder="${esc(t("res_phone"))} *" value="${esc(saved.phone || "")}" maxlength="20" minlength="7" autocomplete="tel" inputmode="tel" dir="ltr" required></div>
      <div class="res-grid3 two"><label><span>${t("res_date")}</span><input class="input" name="date" type="date" min="${today}" max="${max}" required></label>
        <label><span>${t("res_time")}</span><input class="input" name="time" type="time" value="20:00" required></label></div>
      <textarea class="input" name="notes" rows="3" maxlength="600" placeholder="${esc(t("res_notes"))}"></textarea>
      <input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;opacity:0;height:0;width:0">
    </form>`);
    let sel = kind;
    $$(".res-kinds .chip", body).forEach((b) => (b.onclick = () => { sel = b.dataset.k; $$(".res-kinds .chip", body).forEach((x) => x.classList.toggle("on", x === b)); LX.sound("pop"); }));
    LX.modal({ title: `🎉 ${t("res_title")}`, body, sheet: true,
      actions: [{ label: `${icon("check")} ${t("res_send")}`, cls: "gold lg", onClick: async () => {
        const f = Object.fromEntries(new FormData(body).entries());
        const el = body.elements;
        if ((f.name || "").trim().length < 2) { el.namedItem("name").focus(); LX.toast(LX.errText("res_name"), "err"); return false; }
        if ((f.phone || "").replace(/\D/g, "").length < 7) { el.namedItem("phone").focus(); LX.toast(LX.errText("res_phone"), "err"); return false; }
        if (!f.date) { el.namedItem("date").focus(); LX.toast(LX.errText("res_bad_date"), "err"); return false; }
        if (!f.time) { el.namedItem("time").focus(); LX.toast(LX.errText("res_bad_time"), "err"); return false; }
        let r;
        try {
          r = await LX.api("POST", "/api/reservations", { kind: sel, name: f.name.trim(), phone: f.phone.trim(), date: f.date, time: f.time,
            notes: (f.notes || "").trim(), website: f.website || "" });
        } catch (e) {
          const p = S.settings.phone;
          LX.toast(LX.errText(e.code) + (e.code === "network" && p ? ` – WhatsApp ${p}` : ""), "err", 6000); LX.sound("err");
          if (e.code === "network" && LX.waLink(p)) {  // the cafe system is off: send the booking by WhatsApp instead
            location.assign(LX.waLink(p, `${t("res_title")}: ${t("rk_" + sel)} · ${f.name} · ${f.phone} · ${f.date} ${f.time} · ${f.notes || ""}`));
          }
          return false;
        }
        localStorage.setItem("lx_res_me", JSON.stringify({ name: f.name.trim(), phone: f.phone.trim() }));
        if (r && r.id && r.key) {  // remember the booking on this phone: the answer (accepted / sorry) shows up here later
          const mine = JSON.parse(localStorage.getItem("lx_my_res") || "[]").filter((x) => x.date >= today).slice(-5);
          mine.push({ id: r.id, key: r.key, date: f.date, seen: "new" });
          localStorage.setItem("lx_my_res", JSON.stringify(mine));
          setTimeout(myBookings, 500);
        }
        LX.sound("ok"); confetti();
        LX.modal({ body: `<div class="success"><div class="ring"><svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="30"/><path d="M22 36l9 9 17-19"/></svg></div>
          <h3>🎉</h3><p class="muted">${t("res_sent")}</p></div>`, actions: [{ label: t("close"), cls: "gold" }] });
      } }] });
  }

  // ---------------------------------------------------------------- boot
  async function loadMenu() {
    const r = await LX.api("GET", "/api/menu");
    S.settings = r.settings; S.cats = r.categories; S.items = r.items;
    if (S.cat !== null && !S.cats.find((c) => c.id === S.cat)) S.cat = null;  // null = top of the page (home background)
  }

  async function boot() {
    LX.setLang(LX.lang, false);
    try { await loadMenu(); } catch (e) { app.innerHTML = `<div class="empty" style="padding-top:30vh">${icon("refresh")}${LX.errText("network")}</div>`; setTimeout(boot, 4000); return; }
    if (TOKEN) {
      try {
        const r = await tApi("GET", `/api/t/${encodeURIComponent(TOKEN)}`);
        S.table = r.table; S.ordering = r.ordering; S.tableOpen = r.open !== false; S.canOrder = r.ordering && S.tableOpen; S.closed = r.closed_cats || [];
        if (S.mailbox && !S.canOrder) S.offline = true;  // PC off and this table was not open: just the apology card
      } catch (e) {
        if (e.code === "network" && ST) S.offline = true;  // the cafe PC is off: menu + apology card
        else LX.toast(t(e.code === "network" ? "system_offline" : "table_invalid"), "err", 5000);
      }
      if (S.mailbox || S.offline) watchLive();
    }
    renderShell();
    selectCat(S.cat, false);
    document.addEventListener("lx:lang", () => { const y = scrollY; renderShell(); selectCat(S.cat, false); scrollTo(0, y); });
    if (S.table) {
      poll(true);
      setInterval(() => { if (!document.hidden) poll(); }, 5000);
      setInterval(async () => { if (!document.hidden) { await loadMenu().catch(() => {}); renderItems(false); } }, 60000);
      document.addEventListener("visibilitychange", () => { if (!document.hidden) poll(true); });
    }
  }
  boot();
  // the cafe system (https): a small helper in the phone sends the customer to the public copy of the menu
  // if the PC is off the next time the table page is opened
  if (!ST && "serviceWorker" in navigator && window.isSecureContext) navigator.serviceWorker.register("/sw.js").catch(() => {});
})();
