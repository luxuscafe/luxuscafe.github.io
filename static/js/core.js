/* Luxus POS – shared helpers: language, API, toasts, modals, sounds, live events, PIN login, icons. */
(function () {
  const LX = (window.LX = {});
  const S = window.LX_STRINGS, E = window.LX_ERRORS;

  // ------------------------------------------------------------------ language
  LX.langKey = "lx_lang";
  LX.lang = localStorage.getItem(LX.langKey) || "ku";
  LX.setLang = (l, persist = true) => {
    if (!S[l]) return;
    LX.lang = l;
    if (persist) localStorage.setItem(LX.langKey, l);
    document.documentElement.lang = l === "ku" ? "ckb" : l;
    document.documentElement.dir = S[l].dir;
    document.body && document.body.classList.toggle("ltr", S[l].dir === "ltr");
    document.dispatchEvent(new CustomEvent("lx:lang"));
  };
  LX.t = (k) => (S[LX.lang] && S[LX.lang][k] !== undefined ? S[LX.lang][k] : S.en[k] !== undefined ? S.en[k] : k);
  LX.nm = (o, f = "name") => (o ? o[`${f}_${LX.lang}`] || o[`${f}_ar`] || o[`${f}_en`] || o[`${f}_ku`] || "" : "");
  LX.money = (n) => `${Number(n || 0).toLocaleString("en-US")} ${LX.t("currency")}`;
  LX.num = (n) => Number(n || 0).toLocaleString("en-US");
  /** WhatsApp link for an Iraqi / international number: 0750… -> https://wa.me/964750… */
  LX.waLink = (phone, text) => {
    let n = String(phone || "").replace(/[^\d+]/g, "");
    if (n.startsWith("+")) n = n.slice(1);
    else if (n.startsWith("00")) n = n.slice(2);
    else if (n.startsWith("0")) n = "964" + n.slice(1);
    return n.length >= 8 ? `https://wa.me/${n}${text ? "?text=" + encodeURIComponent(text) : ""}` : "";
  };
  /** A phone number shown as a green WhatsApp button (with the WhatsApp logo). A tap asks: WhatsApp or call?
   *  iconOnly: just the round WhatsApp logo (customer menu). */
  LX.waBtn = (phone, cls = "", label, iconOnly) => {
    const url = LX.waLink(phone);
    if (!url) return LX.esc(phone || "");
    return `<a class="wa-link ${cls} ${iconOnly ? "icon-only" : ""}" href="${url}" data-wa="${url.split("/").pop()}" data-phone="${LX.esc(phone)}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">${LX.waLogo()}${iconOnly ? "" : `<span dir="ltr">${LX.esc(label || phone)}</span>`}</a>`;
  };
  /** Small sheet: the number + «WhatsApp» + «Call». */
  LX.contactSheet = (num, phone) => {
    const web = `https://wa.me/${num}`;
    const body = LX.h(`<div class="contact-sheet"><div class="cs-num" dir="ltr">${LX.esc(phone || "+" + num)}</div>
      <a class="btn lg cs-wa" href="${web}" data-wa-go="${num}" target="_blank" rel="noopener">${LX.waLogo()} WhatsApp</a>
      <a class="btn lg cs-call" href="tel:+${num}">${LX.icon("phone")} ${LX.t("call_phone")}</a></div>`);
    const md = LX.modal({ body, sheet: true });
    LX.$$("a", body).forEach((a) => a.addEventListener("click", () => setTimeout(() => md.close(), 400)));
  };
  /** Cashier / captain: button that opens or closes one table for QR orders. */
  LX.qrToggle = (tb) => tb ? `<button class="btn sm qr-toggle ${tb.qr_open ? "green" : ""}" data-qr="${tb.id}" data-open="${tb.qr_open ? 1 : 0}">
    ${LX.icon(tb.qr_open ? "unlock" : "lock")} ${LX.t(tb.qr_open ? "qr_open" : "qr_closed")}</button>` : "";
  LX.bindQrToggle = (root, after) => LX.$$("[data-qr]", root).forEach((b) => (b.onclick = async () => {
    const open = b.dataset.open !== "1";
    await LX.try(() => LX.api("POST", `/api/tables/${b.dataset.qr}/qr`, { open }), LX.t(open ? "table_opened" : "table_closed_ok"));
    b.dataset.open = open ? "1" : "0"; b.classList.toggle("green", open);
    b.innerHTML = `${LX.icon(open ? "unlock" : "lock")} ${LX.t(open ? "qr_open" : "qr_closed")}`;
    if (after) after();
  }));
  // ---- table booking (football match ...): cashier, captain, manager
  const todayIso = () => { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
  const resWhen = (tb) => { const [d, tm] = String(tb.res_at || "").split(" "); return d === todayIso() ? tm : `${tm} · ${d.slice(8, 10)}/${d.slice(5, 7)}`; };
  /** small purple label on the table tile */
  LX.tableResTag = (tb) => tb && tb.res_name ? `<div class="res-tag">${LX.icon("star")}<span>${LX.esc(tb.res_name)}</span><b dir="ltr">${LX.esc(resWhen(tb))}</b></div>` : "";
  /** the booking box inside the table (or the «Book table» button) */
  LX.reserveBox = (tb) => !tb ? "" : tb.res_name ? `<div class="res-box">
      <div class="row wrap" style="gap:8px">${LX.icon("star")}<b>${LX.t("table_booked")}: ${LX.esc(tb.res_name)}</b><span class="pill" dir="ltr">${LX.esc(resWhen(tb))}</span>
        ${tb.res_phone ? LX.waBtn(tb.res_phone, "btn sm") : ""}</div>
      ${tb.res_note ? `<div class="dim" style="margin-top:6px">${LX.icon("note")} ${LX.esc(tb.res_note)}</div>` : ""}
      <div class="dim" style="font-size:11.5px;margin-top:4px">${LX.t("by")}: ${LX.esc(tb.res_by || "")}</div>
      <div class="row wrap" style="gap:8px;margin-top:10px"><button class="btn green sm" data-arrived="${tb.id}">${LX.icon("check")} ${LX.t("res_arrived")}</button>
        <button class="btn sm" data-reserve="${tb.id}">${LX.icon("edit")}</button>
        <button class="btn danger sm" data-unres="${tb.id}">${LX.icon("x")} ${LX.t("res_cancel_booking")}</button></div></div>`
    : `<button class="btn sm res-btn" data-reserve="${tb.id}">${LX.icon("star")} ${LX.t("book_table")}</button>`;
  LX.reserveDialog = (tb, after) => {
    // new booking: 21:00 tonight, or the next full hour when it is already late, or tomorrow 21:00 after 23:00
    const nextSlot = () => {
      const n = new Date(), h = n.getHours() + 1;
      if (h < 21) return [todayIso(), "21:00"];
      if (h <= 23) return [todayIso(), String(h).padStart(2, "0") + ":00"];
      const t = new Date(n.getTime() + 864e5);
      return [`${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`, "21:00"];
    };
    const [d0, t0] = tb.res_at ? tb.res_at.split(" ") : nextSlot();
    const body = LX.h(`<form class="res-dialog" onsubmit="return false">
      <label><span>${LX.t("res_name")}</span><input class="input" name="name" maxlength="60" value="${LX.esc(tb.res_name || "")}" required></label>
      <div class="grid2"><label><span>${LX.t("res_date")}</span><input class="input" type="date" name="date" min="${todayIso()}" value="${LX.esc(d0)}"></label>
        <label><span>${LX.t("res_time")}</span><input class="input" type="time" name="time" value="${LX.esc(t0)}"></label></div>
      <label><span>${LX.t("res_phone")} (${LX.t("optional")})</span><input class="input" type="tel" name="phone" dir="ltr" maxlength="20" value="${LX.esc(tb.res_phone || "")}"></label>
      <label><span>${LX.t("note")}</span><input class="input" name="note" maxlength="200" value="${LX.esc(tb.res_note || "")}" placeholder="${LX.esc(LX.t("book_note_ph"))}"></label></form>`);
    LX.modal({ title: `${LX.icon("star")} ${LX.t("book_table")} · ${LX.t("table")} ${tb.number}`, body,
      actions: [{ label: `${LX.icon("check")} ${LX.t("save")}`, cls: "gold", onClick: async () => {
        const f = Object.fromEntries(new FormData(body).entries());
        try { await LX.api("POST", `/api/tables/${tb.id}/reserve`, f); }
        catch (e) { LX.toast(LX.errText(e.code), "err"); return false; }
        LX.toast(LX.t("table_booked") + " ✓", "ok"); if (after) after();
      } }] });
    setTimeout(() => body.elements.namedItem("name").focus(), 250);
  };
  LX.bindReserve = (root, tables, after) => {
    const find = (id) => tables.find((x) => String(x.id) === String(id));
    LX.$$("[data-reserve]", root).forEach((b) => (b.onclick = () => LX.reserveDialog(find(b.dataset.reserve), after)));
    LX.$$("[data-arrived]", root).forEach((b) => (b.onclick = async () => {
      await LX.try(() => LX.api("POST", `/api/tables/${b.dataset.arrived}/unreserve`, { arrived: true }), LX.t("table_opened")); if (after) after();
    }));
    LX.$$("[data-unres]", root).forEach((b) => (b.onclick = async () => {
      if (!(await LX.confirm(LX.t("res_cancel_booking") + "?", find(b.dataset.unres).res_name, LX.t("res_cancel_booking"), true))) return;
      await LX.try(() => LX.api("POST", `/api/tables/${b.dataset.unres}/unreserve`, {}), "✓"); if (after) after();
    }));
  };
  /** The real WhatsApp logo: green bubble with the white phone. */
  LX.waLogo = () => `<svg class="wa-logo" viewBox="0 0 32 32" aria-hidden="true"><path fill="#25D366" d="M16 2.5C8.56 2.5 2.5 8.53 2.5 15.94c0 2.37.62 4.68 1.8 6.72L2.4 29.5l7.02-1.84a13.5 13.5 0 006.58 1.68c7.44 0 13.5-6.03 13.5-13.44S23.44 2.5 16 2.5z"/><path fill="#fff" d="M16 4.9c-6.1 0-11.06 4.94-11.06 11.03 0 2.2.65 4.3 1.86 6.1l.29.43-1.12 4.1 4.22-1.1.42.25a11.05 11.05 0 005.39 1.4h.01c6.1 0 11.06-4.95 11.06-11.04S22.1 4.9 16 4.9zm0 20.17h-.01a9.2 9.2 0 01-4.69-1.29l-.34-.2-3.48.92.93-3.4-.22-.35a9.12 9.12 0 01-1.41-4.86c0-5.06 4.12-9.17 9.22-9.17 2.46 0 4.77.96 6.5 2.69a9.1 9.1 0 012.7 6.49c0 5.06-4.13 9.17-9.2 9.17z"/><path fill="#fff" d="M21.05 18.07c-.28-.14-1.64-.81-1.89-.9-.25-.1-.44-.14-.62.14-.18.27-.71.9-.87 1.08-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.22-1.37-.82-.73-1.38-1.63-1.54-1.91-.16-.28-.02-.43.12-.57.13-.12.28-.32.42-.48.14-.16.18-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.62-1.5-.85-2.05-.23-.54-.45-.46-.62-.47h-.53c-.18 0-.48.07-.74.35-.25.27-.97.95-.97 2.31 0 1.37.99 2.68 1.13 2.87.14.18 1.95 2.98 4.73 4.18.66.28 1.18.45 1.58.58.66.21 1.27.18 1.74.11.53-.08 1.64-.67 1.87-1.32.23-.64.23-1.2.16-1.31-.07-.12-.25-.19-.53-.33z"/></svg>`;
  // Phones: open the WhatsApp app itself (wa.me inside Instagram / installed apps sometimes stays on a web page).
  document.addEventListener("click", (e) => {
    const pick = e.target.closest && e.target.closest("a[data-wa]");
    if (pick) { e.preventDefault(); LX.contactSheet(pick.dataset.wa, pick.dataset.phone); return; }  // WhatsApp or call?
    const a = e.target.closest && e.target.closest("a[data-wa-go]");
    if (!a) return;
    const num = a.dataset.waGo, web = a.href, ua = navigator.userAgent;
    if (/Android/i.test(ua)) {
      e.preventDefault();
      location.href = `intent://send/?phone=${num}#Intent;scheme=whatsapp;S.browser_fallback_url=${encodeURIComponent(web)};end`;
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
      e.preventDefault();
      const t0 = Date.now();
      location.href = `whatsapp://send?phone=${num}`;
      setTimeout(() => { if (!document.hidden && Date.now() - t0 < 2500) location.href = web; }, 1500);  // no WhatsApp app
    }
    // computers: the normal link (WhatsApp Desktop / WhatsApp Web)
  });
  LX.instaLink = (handle) => {
    const h = String(handle || "").trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").split(/[/?#]/)[0];
    return /^[A-Za-z0-9._]{1,30}$/.test(h) ? { url: `https://www.instagram.com/${h}/`, name: "@" + h } : null;
  };
  LX.errText = (code) => (E[LX.lang] && E[LX.lang][code]) || E.en[code] || code;

  // ------------------------------------------------------------------ DOM helpers
  LX.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  LX.$ = (sel, root = document) => root.querySelector(sel);
  LX.$$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  LX.h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  LX.minutesSince = (stamp, serverNow) => {
    if (!stamp) return 0;
    const a = new Date(stamp.replace(" ", "T")), b = serverNow ? new Date(serverNow.replace(" ", "T")) : new Date();
    return Math.max(0, Math.floor((b - a) / 60000));
  };
  LX.clock = (stamp) => (stamp ? stamp.slice(11, 16) : "");
  const WEEKDAYS = {
    ku: ["یەکشەمب", "دووشەمب", "سێشەمب", "چارشەمب", "پێنجشەمب", "ئەینی", "شەمبی"],
    ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  };
  /** "2026-12-20" -> "Sunday 20/12/2026" in the given language. */
  LX.dateNice = (d, lang = LX.lang) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || "");
    if (!m) return d || "";
    const day = new Date(+m[1], +m[2] - 1, +m[3]).getDay();
    return `${(WEEKDAYS[lang] || WEEKDAYS.en)[day]} ${m[3]}/${m[2]}/${m[1]}`;
  };
  /** The answer to an event booking, in Kurdish + Arabic + English (sent to the customer by WhatsApp). */
  LX.resMessage = (r, accepted, shop = "LUXUS Cafe & Restaurant") => {
    const S = window.LX_STRINGS, kind = (l) => (S[l] && S[l]["rk_" + r.kind]) || r.kind, time = r.time || "";
    if (accepted) return [
      `✨ ${shop} ✨`, "",
      `🎉 حجزا تە هاتە پشتڕاستکرن!`, `${r.name} یێ هێژا، ب دلخۆشی حجزا تە بۆ (${kind("ku")}) پشتڕاست دکەین.`,
      `📅 ${LX.dateNice(r.date, "ku")}`, `🕗 ${time}`, `ل هیڤیا هەوە دمینین 🤍`, "",
      `🎉 تم تأكيد حجزكم!`, `عزيزنا ${r.name}، يسعدنا تأكيد حجزكم لـ (${kind("ar")}).`,
      `📅 ${LX.dateNice(r.date, "ar")}`, `🕗 الساعة ${time}`, `بانتظاركم 🤍`, "",
      `🎉 Your booking is confirmed!`, `Dear ${r.name}, we are happy to confirm your ${kind("en").toLowerCase()} booking.`,
      `📅 ${LX.dateNice(r.date, "en")}`, `🕗 ${time}`, `We look forward to seeing you 🤍`,
    ].join("\n");
    return [
      `${shop}`, "",
      `🙏 ببورە ${r.name} یێ هێژا،`, `مخابن نەشێین حجزا (${kind("ku")}) ل ${LX.dateNice(r.date, "ku")} دەمژمێر ${time} وەربگرین.`,
      `ب دلخۆشی وەختەکێ دی بۆ هەوە رێک دئێخین – پەیوەندیێ ب مە بکەن.`, "",
      `🙏 نعتذر منكم عزيزنا ${r.name}،`, `للأسف لا نستطيع استقبال حجز (${kind("ar")}) بتاريخ ${LX.dateNice(r.date, "ar")} الساعة ${time}.`,
      `يسعدنا ترتيب موعد آخر لكم – تواصلوا معنا.`, "",
      `🙏 We are sorry, dear ${r.name},`, `we cannot take the ${kind("en").toLowerCase()} booking on ${LX.dateNice(r.date, "en")} at ${time}.`,
      `We would be happy to arrange another time – please contact us.`,
    ].join("\n");
  };

  // ------------------------------------------------------------------ API
  LX.tokenKey = "lx_token";
  // The login lives only while this window / tab is open: closing it means the PIN again next time.
  try { localStorage.removeItem(LX.tokenKey); } catch (e) {}  // logins kept by the older version
  LX.token = () => sessionStorage.getItem(LX.tokenKey) || "";
  /** Locks the screen (logout) after `minutes` without touch / mouse / keys. */
  LX.idleLock = (minutes) => {
    let last = Date.now();
    ["pointerdown", "keydown", "wheel", "touchstart"].forEach((ev) => document.addEventListener(ev, () => (last = Date.now()), { passive: true, capture: true }));
    setInterval(() => { if (LX.token() && Date.now() - last > minutes * 60000) LX.logout(); }, 20000);
  };
  LX.onUnauthorized = null;
  LX.api = async (method, path, body, opts = {}) => {
    const headers = {};
    if (LX.token()) headers.Authorization = "Bearer " + LX.token();
    let payload;
    if (body instanceof FormData) payload = body;
    else if (body !== undefined) { headers["Content-Type"] = "application/json"; payload = JSON.stringify(body); }
    // Static copy of the menu on the public website (GitHub Pages): the menu comes from a file,
    // anything else (feedback) goes to the live server in the cafe.
    const ST = window.LX_STATIC;
    if (ST) {
      if (path === "/api/menu") path = (ST.base || "") + "/api/menu.json";
      else if (path.startsWith("/api/")) {
        if (!ST.live) { const er = new Error("network"); er.code = "network"; throw er; }
        path = ST.live + path;
      }
    }
    let res;
    try { res = await fetch(path, { method, headers, body: payload, cache: "no-store" }); }
    catch (e) { const er = new Error("network"); er.code = "network"; throw er; }
    let data = null;
    try { data = await res.json(); } catch (e) { /* empty */ }
    if (!res.ok) {
      const code = (data && data.detail) || "error";
      if (res.status === 401 && code === "not_logged_in" && LX.onUnauthorized && !opts.noAuthRedirect) LX.onUnauthorized();
      const er = new Error(code); er.code = code; er.status = res.status; throw er;
    }
    return data;
  };
  LX.try = async (fn, okMsg) => {
    try { const r = await fn(); if (okMsg) LX.toast(okMsg, "ok"); return r; }
    catch (e) { LX.toast(LX.errText(e.code || e.message), "err"); throw e; }
  };

  // ------------------------------------------------------------------ toasts
  let toastBox;
  LX.toast = (msg, type = "info", ms = 2600) => {
    if (!toastBox) { toastBox = LX.h('<div class="lx-toasts"></div>'); document.body.appendChild(toastBox); }
    const el = LX.h(`<div class="lx-toast ${type}"><span class="dot"></span><span>${LX.esc(msg)}</span></div>`);
    toastBox.appendChild(el);
    requestAnimationFrame(() => el.classList.add("in"));
    setTimeout(() => { el.classList.remove("in"); setTimeout(() => el.remove(), 400); }, ms);
  };

  // ------------------------------------------------------------------ modal / sheet
  LX.modal = ({ title = "", body = "", actions = [], cls = "", onClose, sheet = false, wide = false, noClose = false } = {}) => {
    const wrap = LX.h(`<div class="lx-modal ${sheet ? "sheet" : ""} ${wide ? "wide" : ""} ${cls}">
      <div class="lx-modal-bg"></div>
      <div class="lx-modal-card" role="dialog">
        ${sheet ? '<div class="grab"></div>' : ""}
        ${title ? `<div class="lx-modal-head"><h3>${title}</h3><button class="icon-btn x" aria-label="close">${LX.icon("x")}</button></div>` : ""}
        <div class="lx-modal-body"></div>
        ${actions.length ? '<div class="lx-modal-actions"></div>' : ""}
      </div></div>`);
    const bodyEl = LX.$(".lx-modal-body", wrap);
    if (typeof body === "string") bodyEl.innerHTML = body; else if (body) bodyEl.appendChild(body);
    const close = (v) => {
      if (wrap.classList.contains("out")) return;
      wrap.classList.add("out"); wrap.classList.remove("in");
      setTimeout(() => wrap.remove(), 320);
      onClose && onClose(v);
    };
    const actBox = LX.$(".lx-modal-actions", wrap);
    actions.forEach((a) => {
      const b = LX.h(`<button class="btn ${a.cls || ""}">${a.label}</button>`);
      b.onclick = async () => {
        if (a.onClick) {
          b.disabled = true;
          try { const r = await a.onClick(bodyEl, close); if (r !== false) close(r); }
          catch (e) { /* stay open */ }
          b.disabled = false;
        } else close();
      };
      actBox.appendChild(b);
    });
    const x = LX.$(".x", wrap);
    if (noClose) { if (x) x.remove(); }  // must be answered (e.g. the first password)
    else { LX.$(".lx-modal-bg", wrap).onclick = () => close(); if (x) x.onclick = () => close(); }
    document.body.appendChild(wrap);
    requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add("in")));
    return { el: wrap, body: bodyEl, close };
  };
  LX.confirm = (title, text, okLabel, danger) => new Promise((resolve) => {
    LX.modal({ title, body: `<p class="muted">${LX.esc(text || "")}</p>`, onClose: (v) => resolve(!!v),
      actions: [{ label: LX.t("cancel"), cls: "ghost" }, { label: okLabel || LX.t("confirm"), cls: danger ? "danger" : "gold", onClick: () => true }] });
  });
  LX.prompt = (title, { placeholder = "", value = "", type = "text", textarea = false, chips = [] } = {}) => new Promise((resolve) => {
    const field = textarea ? `<textarea class="input" rows="3" placeholder="${LX.esc(placeholder)}">${LX.esc(value)}</textarea>`
      : `<input class="input" type="${type}" placeholder="${LX.esc(placeholder)}" value="${LX.esc(value)}">`;
    const chipHtml = chips.length ? `<div class="chips">${chips.map((c) => `<button class="chip">${LX.esc(c)}</button>`).join("")}</div>` : "";
    const m = LX.modal({ title, body: field + chipHtml, onClose: (v) => resolve(v === undefined ? null : v),
      actions: [{ label: LX.t("cancel"), cls: "ghost" }, { label: LX.t("confirm"), cls: "gold", onClick: (b) => LX.$(".input", b).value.trim() }] });
    const inp = LX.$(".input", m.body);
    LX.$$(".chip", m.body).forEach((c) => (c.onclick = () => { inp.value = c.textContent; inp.focus(); }));
    setTimeout(() => inp.focus(), 250);
  });
  LX.pinPrompt = (title) => new Promise((resolve) => {
    const pad = LX.pinPad((pin, reset) => { m.close(pin); }, { compact: true });
    const m = LX.modal({ title: title || LX.t("manager_pin"), body: pad, onClose: (v) => resolve(v || null) });
  });

  // ------------------------------------------------------------------ PIN pad + login
  LX.pinPad = (onSubmit, { compact = false, length = 8 } = {}) => {
    const box = LX.h(`<div class="pinpad ${compact ? "compact" : ""}">
      <div class="pin-dots"></div>
      <div class="pin-keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "del", 0, "ok"].map((k) =>
        `<button class="pin-key ${k === "ok" ? "ok" : ""}" data-k="${k}">${k === "del" ? LX.icon("backspace") : k === "ok" ? LX.icon("check") : k}</button>`).join("")}</div></div>`);
    let pin = "";
    const dots = LX.$(".pin-dots", box);
    const render = () => { dots.innerHTML = Array.from({ length: Math.max(4, pin.length) }, (_, i) => `<span class="${i < pin.length ? "on" : ""}"></span>`).join(""); };
    const reset = (shake) => { pin = ""; render(); if (shake) { box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake"); } };
    const press = (k) => {
      if (k === "del") pin = pin.slice(0, -1);
      else if (k === "ok") { if (pin.length >= 4) onSubmit(pin, reset); return; }
      else if (pin.length < length) pin += k;
      render();
    };
    LX.$$(".pin-key", box).forEach((b) => (b.onclick = () => { press(b.dataset.k); b.classList.add("hit"); setTimeout(() => b.classList.remove("hit"), 150); }));
    box.tabIndex = 0;
    box.addEventListener("keydown", (e) => {
      if (/^\d$/.test(e.key)) press(e.key); else if (e.key === "Backspace") press("del"); else if (e.key === "Enter") press("ok");
    });
    setTimeout(() => box.focus(), 300);
    render();
    return box;
  };

  LX.login = ({ title, roles } = {}) => new Promise((resolve) => {
    const scr = LX.h(`<div class="login-screen">
      <div class="login-glow"></div>
      <div class="login-card">
        ${LX.logo("lg")}
        <div class="login-title">${LX.esc(title || "")}</div>
        <div class="login-sub"></div>
        <form class="login-form" autocomplete="on">
          <input class="input" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${LX.t("username")}">
          <div class="pw-wrap"><input class="input" name="password" type="password" autocomplete="current-password" placeholder="${LX.t("password")}">
            <button type="button" class="pw-eye" title="${LX.t("show")}">${LX.icon("eye")}</button></div>
          <button class="btn gold block login-go" type="submit">${LX.t("login_btn")}</button>
        </form>
        <div class="login-err"></div>
        <div class="lang-switch slot-lang"></div>
      </div></div>`);
    LX.$(".slot-lang", scr).replaceWith(LX.langSwitch());
    const form = LX.$(".login-form", scr);
    const uIn = form.elements.username, pIn = form.elements.password;
    let saved = ""; try { saved = localStorage.getItem("lx_user") || ""; } catch (e) {}
    uIn.value = saved;
    LX.$(".login-sub", scr).textContent = LX.t("login_user");
    setTimeout(() => (uIn.value ? pIn : uIn).focus(), 250);
    LX.$(".pw-eye", form).onclick = () => { pIn.type = pIn.type === "password" ? "text" : "password"; pIn.focus(); };
    form.onsubmit = (e) => {
      e.preventDefault();
      const u = uIn.value.trim(), p = pIn.value;
      if (!u) return uIn.focus();
      if (!p) return pIn.focus();
      const btn = LX.$(".login-go", form); btn.disabled = true;
      tryLogin({ username: u, password: p }, (shake) => {
        btn.disabled = false; pIn.value = ""; pIn.focus();
        if (shake) { form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake"); }
      }, () => { try { localStorage.setItem("lx_user", u); } catch (e) {} });
    };
    async function tryLogin(creds, reset, onOk) {
      const body = { ...creds, device: LX.deviceKey() };
      try {
        let r;
        try { r = await LX.api("POST", "/api/login", body, { noAuthRedirect: true }); }
        catch (e) {
          if (e.code !== "device_untrusted") throw e;
          // a phone / tablet used for the first time: the manager approves it once with his PIN
          const mp = await LX.pinPrompt(LX.t("approve_device"));
          if (!mp) throw e;
          r = await LX.api("POST", "/api/login", { ...body, manager_pin: mp }, { noAuthRedirect: true });
          LX.toast(LX.t("device_approved"), "ok", 3500);
        }
        if (roles && r.staff.role !== "manager" && !roles.includes(r.staff.role)) { const er = new Error("forbidden"); er.code = "forbidden"; throw er; }
        sessionStorage.setItem(LX.tokenKey, r.token);
        if (onOk) onOk();
        if (r.must_set_password) await LX.newPassword();  // first login with the old PIN: choose a real password now
        scr.classList.add("out");
        setTimeout(() => scr.remove(), 500);
        resolve(r.staff);
      } catch (e) {
        LX.$(".login-err", scr).textContent = LX.errText(e.code);
        reset(true);
      }
    }
    document.body.appendChild(scr);
  });

  /** Choose a new password (cannot be skipped). `old` asks for the current one too. */
  LX.newPassword = ({ old = false } = {}) => new Promise((resolve) => {
    const field = (name, ph, ac) => `<div class="pw-wrap"><input class="input" name="${name}" type="password" autocomplete="${ac}" placeholder="${LX.esc(ph)}">
      <button type="button" class="pw-eye">${LX.icon("eye")}</button></div>`;
    const body = LX.h(`<form class="login-form np-form" onsubmit="return false">
      <p class="dim" style="margin:0 0 4px">${LX.t(old ? "pw_change_hint" : "pw_first_hint")}</p>
      ${old ? field("old", LX.t("pw_current"), "current-password") : ""}
      ${field("p1", LX.t("pw_new"), "new-password")}${field("p2", LX.t("pw_repeat"), "new-password")}
      <div class="login-err"></div></form>`);
    LX.$$(".pw-eye", body).forEach((b) => (b.onclick = () => { const i = b.previousElementSibling; i.type = i.type === "password" ? "text" : "password"; }));
    const m = LX.modal({ title: LX.t("pw_new_title"), body, onClose: () => resolve(true), noClose: !old,
      actions: [...(old ? [{ label: LX.t("cancel"), cls: "ghost" }] : []), { label: LX.t("save"), cls: "gold", onClick: async () => {
        const el = body.elements, e1 = LX.$(".login-err", body);
        if (el.p1.value !== el.p2.value) { e1.textContent = LX.t("pw_mismatch"); return false; }
        try { await LX.api("POST", "/api/me/password", { password: el.p1.value, old: el.old ? el.old.value : "" }); }
        catch (e) { e1.textContent = LX.errText(e.code); return false; }
        LX.toast(LX.t("pw_saved"), "ok", 3000);
        return true;
      } }] });
    setTimeout(() => LX.$("input", body).focus(), 300);
    void m;
  });

  LX.requireStaff = async ({ title, roles }) => {
    LX.onUnauthorized = () => { sessionStorage.removeItem(LX.tokenKey); location.reload(); };
    if (LX.token()) {
      try {
        const me = await LX.api("GET", "/api/me", undefined, { noAuthRedirect: true });
        if (!roles || me.role === "manager" || roles.includes(me.role)) return me;
      } catch (e) { if (e.code !== "network") sessionStorage.removeItem(LX.tokenKey); else throw e; }
    }
    return LX.login({ title, roles });
  };
  LX.logout = async () => {
    try { await LX.push.off(true); } catch (e) {}  // a logged-out phone gets no more notifications
    try { await LX.api("POST", "/api/logout"); } catch (e) {}
    sessionStorage.removeItem(LX.tokenKey); location.reload();
  };
  /** A random key that stays on this phone / tablet: the manager approves it once. */
  LX.deviceKey = () => {
    let k = localStorage.getItem("lx_device_key");
    if (!k) {
      const a = new Uint8Array(24); crypto.getRandomValues(a);
      k = Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
      localStorage.setItem("lx_device_key", k);
    }
    return k;
  };

  // ------------------------------------------------------------------ notifications (Web Push)
  const b64ToBytes = (s) => { const p = "=".repeat((4 - (s.length % 4)) % 4); const r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(r, (c) => c.charCodeAt(0)); };
  LX.push = {
    supported: () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && window.isSecureContext,
    state: () => !LX.push.supported() ? "unsupported" : Notification.permission === "denied" ? "denied"
      : localStorage.getItem("lx_push") === "1" && Notification.permission === "granted" ? "on" : "off",
    async reg() {
      const r = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;
      return r;
    },
    async on(test) {
      if (!LX.push.supported()) throw Object.assign(new Error("push_unsupported"), { code: "push_unsupported" });
      const perm = await Notification.requestPermission();
      if (perm !== "granted") throw Object.assign(new Error("push_denied"), { code: "push_denied" });
      const { key, ready } = await LX.api("GET", "/api/push/key");
      if (!ready) throw Object.assign(new Error("push_unavailable"), { code: "push_unavailable" });
      const reg = await LX.push.reg();
      let sub = await reg.pushManager.getSubscription();
      const want = b64ToBytes(key);
      if (sub && sub.options && sub.options.applicationServerKey) {
        const have = new Uint8Array(sub.options.applicationServerKey);
        if (have.length !== want.length || have.some((v, i) => v !== want[i])) { await sub.unsubscribe(); sub = null; }
      }
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: want });
      await LX.api("POST", "/api/push/subscribe", { subscription: sub.toJSON(), lang: LX.lang, test: !!test });
      localStorage.setItem("lx_push", "1");
    },
    async off(keepPref) {
      if (!LX.push.supported()) return;
      const reg = await navigator.serviceWorker.getRegistration("/");
      const sub = reg && (await reg.pushManager.getSubscription());
      if (sub) { try { await LX.api("POST", "/api/push/unsubscribe", { endpoint: sub.endpoint }); } catch (e) {} await sub.unsubscribe(); }
      if (!keepPref) localStorage.setItem("lx_push", "0");
    },
    /** After login: renew silently if this device had notifications on (the login may be a different person). */
    async refresh() { if (LX.push.state() === "on") { try { await LX.push.on(false); } catch (e) {} } },
  };
  /** Bell button for the staff screens: turns notifications on / off for this device. */
  LX.bellButton = () => {
    const b = LX.h(`<button class="icon-btn bell-btn" title="${LX.esc(LX.t("notifications"))}">${LX.icon("bell")}<i></i></button>`);
    const paint = () => { const s = LX.push.state(); b.dataset.state = s; b.title = LX.t("notif_" + s); };
    b.onclick = async () => {
      const s = LX.push.state();
      if (s === "unsupported") return LX.toast(LX.t("notif_unsupported"), "warn", 6000);
      if (s === "denied") return LX.toast(LX.t("notif_denied"), "warn", 6000);
      try {
        if (s === "on") { await LX.push.off(); LX.toast(LX.t("notif_off"), "info"); }
        else { await LX.push.on(true); LX.toast(LX.t("notif_on"), "ok", 4000); }
      } catch (e) { LX.toast(LX.errText(e.code) || LX.t("notif_denied"), "err", 5000); }
      paint();
    };
    paint();
    setTimeout(() => LX.push.refresh().then(paint), 1500);
    return b;
  };
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("message", (e) => {
      if (e.data && e.data.type === "open" && e.data.url && e.data.url.includes("#")) location.hash = e.data.url.split("#")[1];
    });
  }

  // ------------------------------------------------------------------ language switch
  LX.langSwitch = () => {
    const el = LX.h(`<div class="lang-switch">${["ku", "ar", "en"].map((l) => `<button data-l="${l}">${l === "ku" ? "کوردی" : l === "ar" ? "عربي" : "EN"}</button>`).join("")}</div>`);
    const mark = () => LX.$$("button", el).forEach((b) => b.classList.toggle("on", b.dataset.l === LX.lang));
    LX.$$("button", el).forEach((b) => (b.onclick = () => { LX.setLang(b.dataset.l); }));
    document.addEventListener("lx:lang", mark);
    mark();
    return el;
  };

  // ------------------------------------------------------------------ sounds (no files needed)
  let actx;
  const unlock = () => { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (e) {} };
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => window.addEventListener(ev, unlock, { passive: true }));
  const tone = (freq, start, dur, type = "sine", vol = 0.22) => {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, actx.currentTime + start);
    g.gain.exponentialRampToValueAtTime(vol, actx.currentTime + start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + start + dur);
    o.connect(g).connect(actx.destination);
    o.start(actx.currentTime + start); o.stop(actx.currentTime + start + dur + 0.05);
  };
  LX.sound = (kind) => {
    if (!actx) return;
    try {
      if (kind === "new") { tone(880, 0, 0.25); tone(1318, 0.18, 0.4); tone(1760, 0.36, 0.5, "triangle", 0.12); }
      else if (kind === "ready") { [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.12, 0.35, "triangle")); }
      else if (kind === "call") { tone(1046, 0, 0.3, "square", 0.08); tone(1046, 0.35, 0.3, "square", 0.08); tone(1396, 0.7, 0.5, "square", 0.08); }
      else if (kind === "ok") { tone(660, 0, 0.15); tone(990, 0.1, 0.25); }
      else if (kind === "err") { tone(220, 0, 0.3, "sawtooth", 0.08); }
      else if (kind === "pop") { tone(1200, 0, 0.08, "sine", 0.12); }
    } catch (e) {}
    if (navigator.vibrate && (kind === "ready" || kind === "call" || kind === "new")) navigator.vibrate([120, 60, 120]);
  };

  // ------------------------------------------------------------------ live events
  LX.live = (onEvent, onStatus) => {
    let es, retry, downTimer, bar = null;
    // lost for more than a few seconds (cashier PC off / Wi-Fi / Tailscale): a clear red bar, gone again by itself
    const down = () => {
      if (downTimer || bar) return;
      downTimer = setTimeout(() => {
        bar = LX.h(`<div class="conn-lost">${LX.icon("alert")}<span>${LX.t("conn_lost")}</span></div>`);
        document.body.appendChild(bar);
      }, 6000);
    };
    const up = () => {
      clearTimeout(downTimer); downTimer = null;
      if (bar) { bar.remove(); bar = null; LX.toast(LX.t("conn_back"), "ok", 2500); onEvent({ type: "tick" }); }
    };
    const open = () => {
      es = new EventSource("/api/events?token=" + encodeURIComponent(LX.token()));
      es.onopen = () => { up(); onStatus && onStatus(true); };
      es.onmessage = (m) => { try { onEvent(JSON.parse(m.data)); } catch (e) {} };
      es.onerror = () => { down(); onStatus && onStatus(false); es.close(); clearTimeout(retry); retry = setTimeout(open, 3000); };
    };
    open();
    // safety net: refresh every 20s even if an event is missed
    setInterval(() => onEvent({ type: "tick" }), 20000);
  };

  // ------------------------------------------------------------------ logo
  LX.logo = (size = "") => `<div class="lx-logo ${size}"><div class="word">LU<span class="x">X</span>US</div><div class="tag">CAFE &amp; RESTAURANT</div></div>`;

  // ------------------------------------------------------------------ icons (24x24 line icons)
  const P = {
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3z"/>',
    backspace: '<path d="M21 6H9l-6 6 6 6h12z"/><path d="M13 10l4 4M17 10l-4 4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    cart: '<path d="M3 4h2.5l2.2 11h10.6l2-8H6.6"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
    bell: '<path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/>',
    receipt: '<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    note: '<path d="M5 4h14v12l-4 4H5z"/><path d="M15 20v-4h4M8 9h8M8 13h5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor"/>',
    whatsapp: '<path d="M3.6 20.4l1.25-4.3A8.6 8.6 0 1 1 8.1 19.3z" stroke-width="1.8"/><path d="M9.1 7.9c.25-.55.55-.6.85-.6h.55c.2 0 .4.08.5.35l.8 1.95c.08.22.03.47-.12.65l-.5.6c-.13.17-.15.4-.03.58.6 1 1.45 1.83 2.45 2.43.18.12.42.1.58-.03l.6-.5c.18-.15.43-.2.65-.12l1.95.8c.27.1.35.3.35.5v.55c0 .3-.05.6-.6.85-.6.3-1.85.6-3.65-.3a9.6 9.6 0 01-4.3-4.3c-.9-1.8-.6-3.05-.3-3.65z" fill="currentColor" stroke="none"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    waiter: '<circle cx="12" cy="6" r="3"/><path d="M5 21v-3a7 7 0 0114 0v3"/><path d="M9 13l3 3 3-3"/>',
    flame: '<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-3.8 3.2-5.4 3.5-9 2.2 1.4 3.3 3.3 3.5 5 1-.8 1.6-2 1.7-3.4 2.5 1.8 4.3 4.7 4.3 7.4 0 3.4-2.5 6-6.5 6z"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
    table: '<path d="M3 9h18M5 9l-1 10M19 9l1 10M8 9v6h8V9"/><path d="M6 5h12l3 4H3z"/>',
    logout: '<path d="M14 4h5v16h-5"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
    printer: '<path d="M7 9V3h10v6"/><rect x="3.5" y="9" width="17" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1.5 3h5L16 13h5"/>',
    move: '<path d="M4 12h16M14 6l6 6-6 6"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/><path d="M12 14.5v2.5"/>',
    unlock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 017.6-1.7"/><path d="M12 14.5v2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    toggle: '<rect x="2.5" y="7" width="19" height="10" rx="5"/><circle cx="16.5" cy="12" r="3"/>',
    up: '<path d="M6 15l6-6 6 6"/>', down: '<path d="M6 9l6 6 6-6"/>', right: '<path d="M9 6l6 6-6 6"/>', left: '<path d="M15 6l-6 6 6 6"/>',
    refresh: '<path d="M20 11a8 8 0 10-2.3 5.7"/><path d="M20 5v6h-6"/>',
    qr: '<rect x="3.5" y="3.5" width="6" height="6"/><rect x="14.5" y="3.5" width="6" height="6"/><rect x="3.5" y="14.5" width="6" height="6"/><path d="M14.5 14.5h2v2h-2zM18.5 18.5h2v2h-2zM14.5 18.5h2M18.5 14.5h2"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20v-1.5a6 6 0 0112 0V20"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14a5 5 0 016 4.5V20"/>',
    alert: '<path d="M12 3.5L2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2v.3"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    // category icons
    food: '<path d="M3 17h18M4.5 17a7.5 7.5 0 0115 0"/><path d="M12 7v2.5M10.5 6.5h3M2 20h20"/>',
    cold: '<path d="M5 4h14l-7 8z"/><path d="M12 12v7M8 20h8"/><path d="M15 4l3-2.5"/><circle cx="17.5" cy="6.5" r="1.6"/>',
    soda: '<path d="M7 5h10l-1 15H8z"/><path d="M7.5 9h9"/><path d="M9 3h6"/><circle cx="11" cy="13" r=".8"/><circle cx="13.5" cy="16" r=".8"/>',
    juice: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.5"/><path d="M12 6.5v11M6.5 12h11M8.1 8.1l7.8 7.8M15.9 8.1l-7.8 7.8"/>',
    mojito: '<path d="M6 7h12l-1.5 13h-9z"/><path d="M14 2l-2 9"/><path d="M8.5 11c2-1.5 4 0 3 2.5-2 .5-3.5-1-3-2.5z"/>',
    energy: '<path d="M13 2L5 13.5h6L10 22l9-12.5h-6z"/>',
    hot: '<path d="M4 10h13v5a5 5 0 01-5 5h-3a5 5 0 01-5-5z"/><path d="M17 11.5h1.5a2.5 2.5 0 010 5H16.5"/><path d="M8 3c-1 1.2 1 2 0 3.5M12 3c-1 1.2 1 2 0 3.5"/>',
    iced: '<path d="M6.5 8h11l-1.3 13H7.8z"/><path d="M6 8a6 6 0 0112 0"/><path d="M13 8l2-6"/><rect x="9" y="12" width="3" height="3" rx=".6"/><rect x="12" y="15.5" width="2.6" height="2.6" rx=".6"/>',
    shake: '<path d="M7 9h10l-1.6 12H8.6z"/><path d="M6 9a6 4 0 0112 0"/><path d="M13.5 5l2-3.5"/><path d="M8 13.5c1.3 1 2.7 1 4 0s2.7-1 4 0"/>',
    dessert: '<rect x="3.5" y="10" width="17" height="10" rx="2"/><path d="M3.5 15h17M9 10v10M15 10v10"/><path d="M8 10c0-3 2-4.5 4-6 2 1.5 4 3 4 6"/>',
    icecream: '<path d="M8 11l4 11 4-11"/><circle cx="12" cy="8" r="4.5"/><path d="M9 12.5l6-1.5"/>',
    hookah: '<path d="M10 3h4l-.5 3h-3z"/><path d="M12 6v4"/><path d="M8 10h8"/><path d="M12 10v3"/><path d="M8.5 13h7a3.5 4 0 01-3.5 8 3.5 4 0 01-3.5-8z"/><path d="M15 16c3 0 5-1 5.5-4"/>',
  };
  LX.icon = (name, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.sparkle}</svg>`;
  LX.THEMES = ["food", "cold", "soda", "juice", "mojito", "energy", "hot", "iced", "shake", "dessert", "icecream", "hookah"];

  document.addEventListener("DOMContentLoaded", () => LX.setLang(LX.lang, false));

  // ------------------------------------------------------------------ installable app (captain / kitchen / cashier / admin)
  const hasManifest = !!document.querySelector('link[rel="manifest"]');
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (hasManifest && "serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
  if (hasManifest && !standalone) {
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      if (document.querySelector(".lx-install")) return;
      const label = { ku: "دابەزاندنا ئەپێ", ar: "تثبيت التطبيق", en: "Install app" }[LX.lang] || "Install app";
      const b = document.createElement("button");
      b.className = "lx-install";
      b.innerHTML = `📲 ${label}<span>✕</span>`;
      b.style.cssText = "position:fixed;z-index:9999;left:14px;bottom:calc(96px + env(safe-area-inset-bottom));padding:11px 16px;border:0;" +
        "border-radius:14px;background:linear-gradient(135deg,#f3d27a,#b8892b);color:#1a1206;font:700 14px inherit;box-shadow:0 8px 30px rgba(0,0,0,.5);display:flex;gap:12px;align-items:center";
      b.onclick = async (ev) => {
        b.remove();
        if (ev.target.tagName === "SPAN") return;
        e.prompt();
      };
      document.body.appendChild(b);
    });
  }
})();
