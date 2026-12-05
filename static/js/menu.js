/* Luxus – customer (QR table) and public menu */
(function () {
  const { t, nm, esc, h, $, $$, icon, money, num } = LX;
  const app = $("#app");
  const m = location.pathname.match(/^\/t\/([^/]+)/);
  const TOKEN = m ? decodeURIComponent(m[1]) : null;
  const DEVICE = localStorage.getItem("lx_device") || (() => { const d = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("lx_device", d); return d; })();
  const CART_KEY = "lx_cart_" + (TOKEN || "public");

  const S = {
    settings: {}, cats: [], items: [], cat: null, search: "",
    table: null, canOrder: false,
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
  const priceHtml = (p) => `<span class="price">${num(p)}<small>${t("currency")}</small></span>`;
  const artHtml = (item, cat) => item.image ? `<img src="${esc(item.image)}" alt="" loading="lazy">` : icon((cat || {}).theme || "food");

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
        <button class="icon-btn" id="btnSearch" aria-label="search">${icon("search")}</button>
        <div id="langSlot"></div>
      </header>
      <div class="search-bar" id="searchBar"><input class="input" id="searchInput" placeholder="${t("search")}" autocomplete="off"></div>
      <section class="hero">
        <div class="lx-logo"><div class="word">${"LUXUS".split("").map((c, i) => `<span class="${c === "X" ? "x" : ""}" style="animation-delay:${0.3 + i * 0.08}s">${c}</span>`).join("")}</div>
          <div class="tag">${esc(s.shop_tagline || "CAFE & RESTAURANT")}</div></div>
        <p class="welcome">${esc(s["welcome_" + LX.lang] || t("welcome"))}</p>
        <div class="info-row">
          ${s.phone ? `<a class="info-chip" href="tel:${esc(s.phone)}">${icon("phone")} ${esc(s.phone)}</a>` : ""}
          ${s.instagram ? `<a class="info-chip" target="_blank" rel="noopener" href="https://instagram.com/${esc(s.instagram.replace("@", ""))}">${icon("insta")} ${esc(s.instagram)}</a>` : ""}
          ${s["address_" + LX.lang] ? `<span class="info-chip">${icon("pin")} ${esc(s["address_" + LX.lang])}</span>` : ""}
        </div>
        ${S.table ? `<div class="services">
            <button class="svc" data-call="captain">${icon("waiter")}<span>${t("call_captain")}</span></button>
            <button class="svc" data-call="bill">${icon("receipt")}<span>${t("request_bill")}</span></button>
            <button class="svc" data-call="coal">${icon("flame")}<span>${t("hookah_coal")}</span></button>
          </div>` : ""}
        ${!S.canOrder ? `<div class="public-hint">${icon("qr")}<div>${S.table ? t("ordering_off") : t("public_hint")}</div></div>` : ""}
      </section>
      <div class="cats-wrap"><nav class="cats" id="cats"></nav></div>
      <div class="cat-head" id="catHead"></div>
      <main class="items" id="items"></main>
      <footer class="footer">
        <button class="fb-card" id="btnFeedback">${icon("chat")}<div><b>${t("feedback")}</b><span>${t("fb_title")}</span></div></button>
        <div class="copy">© LUXUS Cafe &amp; Restaurant</div>
      </footer>
      ${S.canOrder ? `<div class="cart-bar" id="cartBar"><span class="count" id="cartCount">0</span><span class="lbl">${t("cart")}</span><span class="tot" id="cartTot"></span><span class="go">${icon("cart")}</span></div>` : ""}
      ${S.table ? `<button class="orders-fab hidden" id="ordersFab" aria-label="orders">${icon("receipt")}<span class="badge" id="ordersBadge"></span></button>` : ""}
    `;
    $("#langSlot").replaceWith(compactLang());
    $("#btnSearch").onclick = toggleSearch;
    $("#searchInput").oninput = (e) => { S.search = e.target.value.trim().toLowerCase(); renderItems(); };
    $("#btnFeedback").onclick = openFeedback;
    $$(".svc").forEach((b) => (b.onclick = () => callStaff(b.dataset.call, b)));
    if ($("#cartBar")) $("#cartBar").onclick = openCart;
    if ($("#ordersFab")) $("#ordersFab").onclick = openOrders;
    renderCats(); renderItems(true); updateCartBar(); updateOrdersFab(); markCalls();
    bindSwipe();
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

  function renderCats() {
    const box = $("#cats");
    box.innerHTML = S.cats.map((c) => `<button class="cat ${S.cat === c.id ? "on" : ""}" data-id="${c.id}">${icon(c.theme)}<span>${esc(nm(c))}</span></button>`).join("");
    $$(".cat", box).forEach((b) => (b.onclick = () => selectCat(+b.dataset.id, true)));
  }

  function selectCat(id, scroll) {
    if (S.search) { S.search = ""; $("#searchInput").value = ""; }
    S.cat = id;
    const c = catById(id);
    atmo.set(c ? c.theme : "home");
    $$(".cat").forEach((b) => b.classList.toggle("on", +b.dataset.id === id));
    const btn = $(`.cat[data-id="${id}"]`);
    if (btn) btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    renderItems(true);
    if (scroll) {
      const head = $("#catHead"), top = head.getBoundingClientRect().top + scrollY - 150;
      if (scrollY > top || head.getBoundingClientRect().top > innerHeight * 0.7) scrollTo({ top, behavior: "smooth" });
    }
  }

  function renderItems(animate) {
    const head = $("#catHead"), grid = $("#items");
    let list;
    if (S.search) {
      list = S.items.filter((i) => [i.name_ku, i.name_ar, i.name_en].join(" ").toLowerCase().includes(S.search));
      head.innerHTML = `<div class="art">${icon("search")}</div><div><h2>${t("search").replace("...", "")}</h2><p>${list.length} ${t("items_count")}</p></div>`;
      atmo.set("home");
    } else {
      const c = catById(S.cat);
      list = S.items.filter((i) => i.category_id === S.cat);
      head.innerHTML = c ? `<div class="art">${icon(c.theme)}</div><div><h2>${esc(nm(c))}</h2><p>${esc(nm(c, "desc"))}</p></div>` : "";
    }
    if (animate) { head.classList.remove("anim"); void head.offsetWidth; head.classList.add("anim"); }
    grid.innerHTML = list.length ? list.map((it, i) => cardHtml(it, i)).join("") : `<div class="empty no-results">${icon("search")}${t("nothing_here")}</div>`;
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
      ${it.featured ? `<span class="pill gold feat">${icon("star")} </span>` : ""}
      ${inCart ? `<span class="in-cart">${inCart}</span>` : ""}
      <div class="ph">${artHtml(it, c)}</div>
      <div class="body">
        <h4>${esc(nm(it))}</h4>
        <div class="sub">${esc(secondary(it) || "")}</div>
        ${nm(it, "desc") ? `<p class="desc">${esc(nm(it, "desc"))}</p>` : ""}
        <div class="foot">${priceHtml(it.price)}${S.canOrder && it.available ? `<button class="add-btn" aria-label="${t("add")}">${icon("plus")}</button>` : ""}</div>
      </div></article>`;
  }

  function toggleSearch() {
    const bar = $("#searchBar"), open = !bar.classList.contains("open");
    bar.classList.toggle("open", open);
    if (open) setTimeout(() => $("#searchInput").focus(), 200);
    else { S.search = ""; $("#searchInput").value = ""; selectCat(S.cat); }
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
      const idx = S.cats.findIndex((c) => c.id === S.cat);
      const rtl = document.documentElement.dir === "rtl";
      const next = idx + ((dx < 0) !== rtl ? 1 : -1);
      if (S.cats[next]) selectCat(S.cats[next].id, false);
    }, { passive: true });
  }

  // ---------------------------------------------------------------- cart
  function addToCart(it, qty = 1, note = "") {
    const line = S.cart.find((l) => l.item_id === it.id && (l.note || "") === (note || ""));
    if (line) line.qty = Math.min(50, line.qty + qty); else S.cart.push({ item_id: it.id, qty, note });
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
        <div class="is-row">${priceHtml(it.price)}${S.canOrder ? `<div class="qty-step"><button data-d="-1">${icon("minus")}</button><span class="q">1</span><button data-d="1">${icon("plus")}</button></div>` : ""}</div>
        ${S.canOrder ? `<div class="chips">${t("quick_notes").map((q) => `<button class="chip">${esc(q)}</button>`).join("")}</div>
          <textarea class="input" rows="2" placeholder="${t("note_ph")}"></textarea>` : ""}
      </div>
      ${S.canOrder ? `<button class="btn gold lg is-add">${icon("cart")} <span>${t("add")}</span> · <span class="tt">${money(it.price)}</span></button>` : '<div style="height:16px"></div>'}
    </div>`);
    const md = LX.modal({ body, sheet: true, cls: "item-sheet" });
    $(".close", body).onclick = () => md.close();
    if (!S.canOrder) return;
    const ta = $("textarea", body);
    const upd = () => { $(".q", body).textContent = qty; $(".tt", body).textContent = money(qty * it.price); };
    $$(".qty-step button", body).forEach((b) => (b.onclick = () => { qty = Math.max(1, Math.min(50, qty + +b.dataset.d)); upd(); LX.sound("pop"); }));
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
          l.qty += +b.dataset.d;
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
      await LX.api("POST", `/api/t/${encodeURIComponent(TOKEN)}/orders`, { device_id: DEVICE, note: S.orderNote || "", items: S.cart.map((l) => ({ item_id: l.item_id, qty: l.qty, note: l.note })) });
    } catch (e) { LX.toast(LX.errText(e.code), "err", 3500); LX.sound("err"); if (e.code === "item_unavailable") loadMenu(); return false; }
    S.cart = []; S.orderNote = ""; saveCart(); updateCartBar(); renderItems(false);
    LX.sound("ok"); confetti();
    LX.modal({ body: `<div class="success"><div class="ring"><svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="30"/><path d="M22 36l9 9 17-19"/></svg></div>
      <h3>${t("order_sent")}</h3><p class="muted">${t("order_sent_sub")}</p></div>`,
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
      const idx = { pending: 0, accepted: 1, ready: 2, served: 3 }[stage] ?? 0;
      const pillCls = { pending: "orange", accepted: "blue", ready: "green", served: "gold", rejected: "red" }[stage];
      return `<div class="ord ${stage}" style="animation-delay:${i * 50}ms">
        <div class="ord-head"><span class="t">#${o.id}<small>${LX.clock(o.created_at)}</small></span><span class="pill ${pillCls}">${t("st_" + stage)}</span></div>
        ${stage === "rejected" ? (o.reject_reason ? `<p class="muted" style="margin:0 0 8px">${esc(o.reject_reason)}</p>` : "") :
          `<div class="steps" style="--p:${STAGE_P[stage] ?? 0}"><span class="fill"></span>${steps.map((s, k) =>
            `<div class="step ${k <= idx ? "done" : ""} ${k === idx && stage !== "served" ? "cur" : ""}"><i>${icon("check")}</i>${t("step_" + s)}</div>`).join("")}</div>`}
        <div class="ord-items">${o.items.filter((x) => x.status !== "void").map((x) =>
          `<div><span>${x.qty}× ${esc(nm(x))}${x.note ? ` <span class="nt">(${esc(x.note)})</span>` : ""}</span><span class="v">${num(x.qty * x.price)}</span></div>`).join("")}</div>
      </div>`;
    }).join("");
    return html + `<div class="bill-total"><span>${t("bill")}</span><span class="v">${money(S.billTotal)}</span></div>`;
  }
  let ordersModal = null;
  function openOrders() {
    $("#ordersFab") && $("#ordersFab").classList.remove("alert");
    ordersModal = LX.modal({ title: `${icon("receipt")} ${t("my_orders")} · ${t("table")} ${S.table.number}`, body: ordersHtml(), sheet: true,
      onClose: () => (ordersModal = null),
      actions: [{ label: `${icon("receipt")} ${t("request_bill")}`, cls: "ghost", onClick: () => { callStaff("bill"); return false; } }] });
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
      const r = await LX.api("GET", `/api/t/${encodeURIComponent(TOKEN)}/status?device=${encodeURIComponent(DEVICE)}`);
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
      updateOrdersFab(); markCalls();
      if (ordersModal) ordersModal.body.innerHTML = ordersHtml();
    } catch (e) { /* offline: try later */ }
  }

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

  // ---------------------------------------------------------------- boot
  async function loadMenu() {
    const r = await LX.api("GET", "/api/menu");
    S.settings = r.settings; S.cats = r.categories; S.items = r.items;
    if (!S.cats.find((c) => c.id === S.cat)) S.cat = S.cats.length ? S.cats[0].id : null;
  }

  async function boot() {
    LX.setLang(LX.lang, false);
    try { await loadMenu(); } catch (e) { app.innerHTML = `<div class="empty" style="padding-top:30vh">${icon("refresh")}${LX.errText("network")}</div>`; setTimeout(boot, 4000); return; }
    if (TOKEN) {
      try {
        const r = await LX.api("GET", `/api/t/${encodeURIComponent(TOKEN)}`);
        S.table = r.table; S.canOrder = r.ordering;
      } catch (e) { LX.toast(t("table_invalid"), "err", 4000); }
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
})();
