/**
 * app.js
 * Lógica de la interfaz de STEAM Ella (JavaScript sin frameworks).
 * Depende de: js/vendor/qrcode-generator.js (window.qrcode) y js/data.js (window.SITE_DATA).
 */
(() => {
  "use strict";

  const DATA = window.SITE_DATA;
  const STORAGE = { theme: "steamElla.theme", pledge: "steamElla.pledge", result: "steamElla.lastResult" };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
   * Utilidades
   * ======================================================= */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const areaByKey = (key) => DATA.areas.find((a) => a.key === key);
  const profileById = (id) => DATA.profiles.find((p) => p.id === id);
  const connectable = () => DATA.profiles.filter((p) => p.linkedin);

  const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

  const storage = {
    get(key, fallback = null) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* modo privado: se ignora */ }
    },
  };

  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(text, okMessage = "Enlace copiado") {
    try {
      await navigator.clipboard.writeText(text);
      toast(okMessage);
    } catch {
      window.prompt("Copia el enlace:", text);
    }
  }

  async function share({ title, text, url }) {
    if (navigator.share) {
      try { await navigator.share({ title, text, url }); return; } catch (err) { if (err && err.name === "AbortError") return; }
    }
    copyText(url || text, "Copiado al portapapeles");
  }

  /* =========================================================
   * Códigos QR (reales y escaneables)
   * ======================================================= */
  function buildQr(text) {
    const qr = window.qrcode(0, "M");
    qr.addData(text);
    qr.make();
    return qr;
  }

  /** Devuelve un <svg> con el QR. Los colores se controlan por CSS (currentColor). */
  function qrSvg(text, label) {
    const qr = buildQr(text);
    const count = qr.getModuleCount();
    const margin = 2;
    const size = count + margin * 2;
    let path = "";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) path += `M${c + margin} ${r + margin}h1v1h-1z`;
      }
    }
    return `<svg class="qr-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeHtml(label || "Código QR")}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff"/><path d="${path}" fill="#101b34"/></svg>`;
  }

  /** Descarga un PNG con el QR, el nombre y la URL (ideal para pósters). */
  function downloadQrPng(text, title, subtitle) {
    const qr = buildQr(text);
    const count = qr.getModuleCount();
    const cell = 12;
    const pad = 48;
    const qrSize = count * cell;
    const width = qrSize + pad * 2;
    const height = qrSize + pad * 2 + 90;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#101b34";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) ctx.fillRect(pad + c * cell, pad + r * cell, cell, cell);
      }
    }
    ctx.textAlign = "center";
    ctx.font = "700 26px Manrope, sans-serif";
    ctx.fillText(title, width / 2, qrSize + pad + 42);
    ctx.fillStyle = "#7357e8";
    ctx.font = "500 16px 'DM Sans', sans-serif";
    ctx.fillText(subtitle, width / 2, qrSize + pad + 72);
    const link = document.createElement("a");
    link.download = `qr-${title.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    toast("QR descargado");
  }

  function hydrateStaticQrs(root = document) {
    $$("[data-qr]", root).forEach((box) => {
      box.innerHTML = qrSvg(box.dataset.qr, box.dataset.qrLabel);
    });
  }

  /* =========================================================
   * Tema claro / oscuro
   * ======================================================= */
  function initTheme() {
    const saved = storage.get(STORAGE.theme);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const apply = (theme) => {
      document.documentElement.dataset.theme = theme;
      $('meta[name="theme-color"]').setAttribute("content", theme === "dark" ? "#0a1327" : "#101b34");
    };
    apply(saved || (prefersDark ? "dark" : "light"));
    $("#themeToggle").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      apply(next);
      storage.set(STORAGE.theme, next);
      toast(next === "dark" ? "Modo oscuro activado" : "Modo claro activado");
    });
  }

  /* =========================================================
   * Navegación: menú móvil, sección activa, progreso de scroll
   * ======================================================= */
  function initNav() {
    const nav = $("#navLinks");
    const btn = $("#menuButton");
    const header = $(".nav-wrap");
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.innerHTML = icon(open ? "close" : "menu");
    };
    btn.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));

    const links = $$("[data-nav]");
    const sections = links.map((l) => $(l.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));

    const bar = $("#scrollProgress");
    const toTop = $(".to-top");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = `${pct}%`;
      header.classList.toggle("scrolled", window.scrollY > 10);
      toTop.classList.toggle("visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* =========================================================
   * Animaciones al hacer scroll y contadores
   * ======================================================= */
  function formatNumber(n, format) {
    if (format === "millions") return Math.round(n).toLocaleString("es-CO");
    return Math.round(n).toLocaleString("es-CO");
  }

  function animateCount(el) {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || "";
    const format = el.dataset.format;
    if (reducedMotion) { el.textContent = prefix + formatNumber(target, format); return; }
    const duration = target > 1000 ? 1800 : 1200;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = prefix + formatNumber(target * eased, format);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initReveal() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("visible");
          $$("[data-count]", el).forEach(animateCount);
          if (el.matches("[data-count]")) animateCount(el);
          $$("[data-bar]", el).forEach((b) => (b.style.width = `${b.dataset.bar}%`));
          io.unobserve(el);
        });
      },
      { threshold: 0.18 }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  function initCountdown() {
    const el = $("#countdown");
    const deadline = new Date(DATA.goal.deadline).getTime();
    const update = () => {
      const days = Math.max(0, Math.ceil((deadline - Date.now()) / 86400000));
      el.textContent = `${days.toLocaleString("es-CO")} días para 2030`;
    };
    update();
    setInterval(update, 60 * 60 * 1000);
  }

  function initPledge() {
    const btn = $("#pledgeButton");
    const text = $("#pledgeText");
    const render = () => {
      const pledged = storage.get(STORAGE.pledge, false);
      btn.classList.toggle("done", pledged);
      btn.innerHTML = pledged ? `${icon("check")} Ya me sumé` : `${icon("heart")} Me sumo`;
      text.textContent = pledged ? "¡Gracias! Quedó guardado en este dispositivo. Ahora descubre tu ruta." : "Sé parte de las primeras en sumarte desde aquí.";
    };
    btn.addEventListener("click", () => {
      const pledged = !storage.get(STORAGE.pledge, false);
      storage.set(STORAGE.pledge, pledged);
      render();
      if (pledged) { confetti(); toast("¡Bienvenida a la misión 2030!"); }
    });
    render();
  }

  /* =========================================================
   * Hero: carrusel de referentes
   * ======================================================= */
  function initHero() {
    const featured = connectable();
    const dots = $("#heroDots");
    const card = $("#heroCard");
    let index = Math.max(0, featured.findIndex((p) => p.id === "giovanna"));
    let timer;

    dots.innerHTML = featured
      .map((p, i) => `<button type="button" role="tab" aria-label="Ver a ${escapeHtml(p.shortName)}" data-i="${i}"></button>`)
      .join("");

    const show = (i) => {
      index = (i + featured.length) % featured.length;
      const p = featured[index];
      card.classList.add("switching");
      setTimeout(() => {
        $("#heroImage").src = p.image;
        $("#heroImage").alt = p.name;
        $("#heroBadge").textContent = p.badge;
        $("#heroName").textContent = p.shortName;
        $("#heroRole").textContent = p.role;
        card.style.setProperty("--accent", p.accent);
        card.classList.remove("switching");
      }, reducedMotion ? 0 : 220);
      $$("button", dots).forEach((d, di) => d.setAttribute("aria-selected", String(di === index)));
    };
    const play = () => { if (!reducedMotion) { clearInterval(timer); timer = setInterval(() => show(index + 1), 5000); } };

    dots.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      e.stopPropagation();
      show(Number(b.dataset.i));
      play();
    });
    card.addEventListener("mouseenter", () => clearInterval(timer));
    card.addEventListener("mouseleave", play);
    card.addEventListener("click", () => openProfile(featured[index].id));
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "Abrir la historia de la referente destacada");
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProfile(featured[index].id); } });

    $("#steamDots").innerHTML = DATA.areas.map((a) => `<i style="background:${a.color}">${a.key}</i>`).join("");
    show(index);
    play();
  }

  /* =========================================================
   * Descubre STEAM: pestañas accesibles
   * ======================================================= */
  function initAreas() {
    const tabs = $("#areaTabs");
    const panel = $("#areaPanel");
    tabs.innerHTML = DATA.areas
      .map(
        (a) => `<button type="button" role="tab" id="tab-${a.key}" aria-controls="areaPanel" style="--area:${a.color}" data-key="${a.key}">
          <i>${a.key}</i><span>${a.name}<small>${a.short}</small></span></button>`
      )
      .join("");

    const select = (key, focus = false) => {
      const area = areaByKey(key);
      $$("button", tabs).forEach((b) => {
        const on = b.dataset.key === key;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus();
      });
      const women = DATA.profiles.filter((p) => p.areas.includes(key));
      panel.setAttribute("aria-labelledby", `tab-${key}`);
      panel.style.setProperty("--area", area.color);
      panel.innerHTML = `
        <div class="area-symbol">${area.key}<span class="symbol-ring"></span></div>
        <div class="area-copy">
          <div class="area-label">${area.short.toUpperCase()} EL FUTURO</div>
          <h3>${area.name}</h3>
          <p>${area.description}</p>
          <ul class="area-examples">${area.examples.map((e) => `<li>${e}</li>`).join("")}</ul>
          <div class="area-women">
            <span>Referentes en esta área:</span>
            ${women.map((w) => `<button type="button" class="avatar-chip" data-profile="${w.id}"><img src="${w.image}" alt="" loading="lazy" />${escapeHtml(w.shortName)}</button>`).join("")}
          </div>
          <button type="button" class="text-link" data-action="open-quiz">¿Es este mi camino? ${icon("arrow")}</button>
        </div>
        <div class="signal-card">${icon("spark")}<p>“${area.quote}”</p><span>SEÑAL DE TALENTO</span></div>`;
      panel.classList.remove("swap");
      void panel.offsetWidth;
      panel.classList.add("swap");
    };

    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-key]");
      if (b) select(b.dataset.key);
    });
    tabs.addEventListener("keydown", (e) => {
      const keys = DATA.areas.map((a) => a.key);
      const current = keys.indexOf($("button.active", tabs).dataset.key);
      let next = null;
      if (e.key === "ArrowRight") next = (current + 1) % keys.length;
      if (e.key === "ArrowLeft") next = (current - 1 + keys.length) % keys.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = keys.length - 1;
      if (next !== null) { e.preventDefault(); select(keys[next], true); }
    });
    panel.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-profile]");
      if (chip) openProfile(chip.dataset.profile);
    });
    select("T");
  }

  /* =========================================================
   * Vista previa del chat de Lía (animación)
   * ======================================================= */
  function initChatPreview() {
    const stream = $("#chatStream");
    const typing = $("#chatTyping");
    const script = [
      { from: "bot", text: "Hola, soy Lía. No voy a decirte qué debes ser: vamos a descubrir dónde tus talentos generan más impacto." },
      { from: "bot", text: "¿Qué disfrutas más?", options: ["Resolver retos", "Crear ideas", "Analizar datos", "Explorar por qué"] },
      { from: "user", text: "Analizar datos 📊" },
      { from: "bot", text: "¡Me encanta! Tu señal apunta a Matemáticas + Tecnología. Te muestro una ruta de 90 días y una mentora para conectar por QR." },
    ];
    if (reducedMotion) {
      stream.innerHTML = script.map(renderMsg).join("");
      typing.hidden = true;
      return;
    }
    let i = 0;
    const tick = () => {
      if (i === 0) stream.innerHTML = "";
      typing.hidden = false;
      setTimeout(() => {
        typing.hidden = true;
        stream.insertAdjacentHTML("beforeend", renderMsg(script[i]));
        i = (i + 1) % script.length;
        setTimeout(tick, i === 0 ? 4200 : 1500);
      }, 900);
    };
    function renderMsg(m) {
      const opts = m.options ? `<div class="chat-options">${m.options.map((o) => `<span>${o}</span>`).join("")}</div>` : "";
      return `<div class="message ${m.from}">${m.text}</div>${opts}`;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { tick(); io.disconnect(); }
    });
    io.observe($("#chatPreview"));
  }

  /* =========================================================
   * Historias: filtros, búsqueda y tarjetas
   * ======================================================= */
  const filters = { area: "all", query: "" };

  function initStories() {
    const chips = $("#filterChips");
    chips.innerHTML =
      `<button type="button" class="chip active" data-area="all" aria-pressed="true">Todas</button>` +
      DATA.areas.map((a) => `<button type="button" class="chip" data-area="${a.key}" style="--area:${a.color}" aria-pressed="false"><i></i>${a.name}</button>`).join("");

    chips.addEventListener("click", (e) => {
      const b = e.target.closest("[data-area]");
      if (!b) return;
      filters.area = b.dataset.area;
      $$(".chip", chips).forEach((c) => {
        const on = c === b;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      renderProfiles();
    });

    let debounce;
    $("#profileSearch").addEventListener("input", (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => { filters.query = e.target.value.trim(); renderProfiles(); }, 120);
    });

    $("#profileGrid").addEventListener("click", (e) => {
<<<<<<< HEAD
      const game = e.target.closest("[data-game]");
      if (game) { e.stopPropagation(); openGame(game.dataset.game); return; }
=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
      const qrBtn = e.target.closest("[data-qr-open]");
      const card = e.target.closest("[data-profile]");
      if (qrBtn) { e.stopPropagation(); openProfile(qrBtn.dataset.qrOpen, true); return; }
      if (card) openProfile(card.dataset.profile);
    });
    $("#profileGrid").addEventListener("keydown", (e) => {
      const card = e.target.closest(".profile-card");
      if (card && e.target === card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProfile(card.dataset.profile); }
    });
    renderProfiles();
  }

  const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function renderProfiles() {
    const q = normalize(filters.query);
    const list = DATA.profiles.filter((p) => {
      const inArea = filters.area === "all" || p.areas.includes(filters.area);
      const haystack = normalize([p.name, p.role, p.tagline, ...(p.skills || [])].join(" "));
      return inArea && (!q || haystack.includes(q));
    });
    $("#profileGrid").innerHTML = list
      .map((p) => {
        const tags = p.areas.map((k) => { const a = areaByKey(k); return `<i style="background:${a.color}" title="${a.name}">${k}</i>`; }).join("");
        const qrBtn = p.linkedin
          ? `<button type="button" class="card-qr" data-qr-open="${p.id}" aria-label="Ver QR de LinkedIn de ${escapeHtml(p.shortName)}">${icon("qr")}</button>`
          : "";
        return `<article class="profile-card" tabindex="0" data-profile="${p.id}" style="--accent:${p.accent}" aria-label="Leer la historia de ${escapeHtml(p.name)}">
          <div class="profile-image">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
            <span class="profile-tag">${tags}</span>
            ${qrBtn}
<<<<<<< HEAD
            ${p.activity ? `<button type="button" class="card-play" data-game="${p.id}" aria-label="Jugar: ${escapeHtml(p.activity.title)}">${icon("play")} Juega con ${escapeHtml(p.shortName.split(" ")[0])}</button>` : ""}
=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
          </div>
          <div class="profile-copy">
            <small>${escapeHtml(p.badge)}</small>
            <h3>${escapeHtml(p.shortName)}</h3>
            <p>${escapeHtml(p.role)}</p>
            <span class="read-more">Leer trayectoria completa ${icon("arrow")}</span>
          </div>
        </article>`;
      })
      .join("");
    $("#emptyState").hidden = list.length > 0;
  }

  /* =========================================================
   * Diálogo de perfil
   * ======================================================= */
  const profileDialog = () => $("#profileDialog");

  function qrBlock(p, big = false) {
    return `<div class="qr-block ${big ? "big" : ""}">
      <a class="qr-link" href="${p.linkedin}" target="_blank" rel="noopener" aria-label="Abrir LinkedIn de ${escapeHtml(p.name)} (nueva pestaña)">
        ${qrSvg(p.linkedin, `Código QR al LinkedIn de ${p.name}`)}
        <span class="qr-badge">${icon("linkedin")}</span>
      </a>
      <div class="qr-meta">
        <b>Escanea o haz clic</b>
        <span>${escapeHtml(p.linkedin.replace("https://www.", ""))}</span>
        <div class="qr-actions">
          <a class="button small primary" href="${p.linkedin}" target="_blank" rel="noopener">${icon("linkedin")} Abrir LinkedIn</a>
          <button type="button" class="button small ghost" data-copy="${p.linkedin}">${icon("copy")} Copiar</button>
          <button type="button" class="button small ghost" data-download="${p.id}">${icon("download")} PNG</button>
        </div>
      </div>
    </div>`;
  }

  function openProfile(id, focusQr = false) {
    const p = profileById(id);
    if (!p) return;
    const list = DATA.profiles;
    const idx = list.indexOf(p);
    const prev = list[(idx - 1 + list.length) % list.length];
    const next = list[(idx + 1) % list.length];
    const tags = p.areas.map((k) => areaByKey(k).name).join(" + ");

    $("#profileBody").innerHTML = `
      <header style="--accent:${p.accent}">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" />
        <div>
          <span>${escapeHtml(tags)}</span>
          <h2 id="profileTitle">${escapeHtml(p.name)}</h2>
          <p>${escapeHtml(p.role)}</p>
          <small>${escapeHtml(p.tagline || "")}</small>
        </div>
      </header>
      <div class="modal-content">
        <ul class="highlights">${(p.highlights || []).map((h) => `<li>${icon("spark")}${escapeHtml(h)}</li>`).join("")}</ul>
        ${p.linkedin ? `<div id="profileQr">${qrBlock(p, true)}</div>` : ""}
<<<<<<< HEAD
        ${p.activity ? `<div class="activity-block">
          <span class="activity-emoji" aria-hidden="true">${p.activity.emoji}</span>
          <div><small>ANIMACIÓN INTERACTIVA</small><b>${escapeHtml(p.activity.title)}</b><p>${escapeHtml(p.activity.description)}</p></div>
          <button type="button" class="button primary" data-game="${p.id}">${icon("play")} Jugar ahora</button>
        </div>` : ""}
=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
        ${p.bio.map((b) => `<p>${escapeHtml(b)}</p>`).join("")}
        ${(p.sections || []).map((s) => `<details class="accordion"><summary>${escapeHtml(s.title)}</summary><p>${escapeHtml(s.text)}</p></details>`).join("")}
        ${p.awards ? `<h4>Reconocimientos</h4><ul class="awards">${p.awards.map((a) => `<li>${icon("check")}${escapeHtml(a)}</li>`).join("")}</ul>` : ""}
        ${p.questions ? `<h4>Preguntas para la conversación</h4>${p.questions.map((q) => `<blockquote class="question-quote">${escapeHtml(q)}</blockquote>`).join("")}` : ""}
        <h4>Powerskills</h4>
        <div class="skill-tags">${p.skills.map((s) => `<span>${escapeHtml(s)}</span>`).join("")}</div>
        ${p.sources ? `<p class="sources">Fuentes: ${p.sources.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a>`).join(" · ")}</p>` : ""}
      </div>
      <div class="modal-actions">
        <button type="button" class="button ghost" data-profile-nav="${prev.id}" aria-label="Perfil anterior: ${escapeHtml(prev.shortName)}">← ${escapeHtml(prev.shortName)}</button>
        <button type="button" class="button primary" data-action="open-quiz">Descubrir mi ruta</button>
        <button type="button" class="button ghost" data-profile-nav="${next.id}" aria-label="Siguiente perfil: ${escapeHtml(next.shortName)}">${escapeHtml(next.shortName)} →</button>
      </div>`;

    const dlg = profileDialog();
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    history.replaceState(null, "", `#perfil-${p.id}`);
    if (focusQr && $("#profileQr")) {
      setTimeout(() => { $("#profileQr").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" }); $("#profileQr .qr-link").focus({ preventScroll: true }); }, 60);
    }
  }

<<<<<<< HEAD
  /* =========================================================
   * Animaciones interactivas (carpeta /animaciones)
   * ======================================================= */
  function gameUrl(p) {
    const theme = document.documentElement.dataset.theme === "dark" ? "oscuro" : "claro";
    return `${p.activity.url}?tema=${theme}`;
  }

  function openGame(id) {
    const p = profileById(id);
    if (!p || !p.activity) return;
    const dlg = $("#gameDialog");
    $("#gameTitle").textContent = `${p.activity.emoji} ${p.activity.title}`;
    $("#gameFull").href = gameUrl(p);
    $("#gameFrame").src = `${gameUrl(p)}&incrustado`;
    $("#gameFrame").title = p.activity.title;
    if (profileDialog().open) profileDialog().close();
    if (!dlg.open) dlg.showModal();
  }

=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
  function initDialogs() {
    $$("dialog.modal").forEach((dlg) => {
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg) dlg.close(); // clic en el fondo
        if (e.target.closest("[data-close]")) dlg.close();
      });
      dlg.addEventListener("close", () => {
        if (dlg.id === "profileDialog" && location.hash.startsWith("#perfil-")) history.replaceState(null, "", location.pathname + location.search);
      });
    });
<<<<<<< HEAD
    $("#gameDialog").addEventListener("close", () => { $("#gameFrame").src = "about:blank"; });
    profileDialog().addEventListener("click", (e) => {
      const game = e.target.closest("[data-game]");
      if (game) { openGame(game.dataset.game); return; }
=======
    profileDialog().addEventListener("click", (e) => {
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
      const nav = e.target.closest("[data-profile-nav]");
      if (nav) openProfile(nav.dataset.profileNav);
    });
    profileDialog().addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea")) return;
      const nav = e.key === "ArrowRight" ? $("[data-profile-nav]:last-of-type", profileDialog()) : e.key === "ArrowLeft" ? $("[data-profile-nav]", profileDialog()) : null;
      if (nav) openProfile(nav.dataset.profileNav);
    });

    // Enlace profundo: index.html#perfil-giovanna abre su historia
    const match = location.hash.match(/^#perfil-([\w-]+)/);
    if (match) openProfile(match[1]);
  }

  /* =========================================================
   * Muro de QR
   * ======================================================= */
  function initQrWall() {
    $("#qrGrid").innerHTML = connectable()
      .map(
        (p, i) => `<article class="qr-card reveal" style="--accent:${p.accent}; --delay:${i * 90}ms">
          <a class="qr-link" href="${p.linkedin}" target="_blank" rel="noopener" aria-label="Abrir LinkedIn de ${escapeHtml(p.name)} (nueva pestaña)">
            ${qrSvg(p.linkedin, `Código QR al LinkedIn de ${p.name}`)}
            <span class="qr-badge">${icon("linkedin")}</span>
          </a>
          <div class="qr-person">
            <img src="${p.image}" alt="" loading="lazy" />
            <div><b>${escapeHtml(p.shortName)}</b><span>${escapeHtml(p.role)}</span></div>
          </div>
          <div class="qr-card-actions">
            <a class="button small lime" href="${p.linkedin}" target="_blank" rel="noopener">${icon("external")} Conectar</a>
            <button type="button" class="button small outline-light" data-download="${p.id}" aria-label="Descargar QR de ${escapeHtml(p.shortName)}">${icon("download")}</button>
            <button type="button" class="button small outline-light" data-profile="${p.id}" aria-label="Leer historia de ${escapeHtml(p.shortName)}">${icon("user")}</button>
          </div>
        </article>`
      )
      .join("");
    $("#qrGrid").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-profile]");
      if (b) openProfile(b.dataset.profile);
    });
  }

  /* =========================================================
   * Quiz con Lía
   * ======================================================= */
  const quizState = { step: 0, answers: [] };

  function openQuiz() {
    quizState.step = 0;
    quizState.answers = [];
    if (profileDialog().open) profileDialog().close();
    renderQuiz();
    const dlg = $("#quizDialog");
    if (!dlg.open) dlg.showModal();
  }

  function renderQuiz() {
    const { step } = quizState;
    const total = DATA.quiz.length;
    const q = DATA.quiz[step];
    $("#quizBody").innerHTML = `
      <div class="quiz-head"><span class="lia-avatar">${icon("spark")}</span><div><small>LÍA · AGENTE STEAM</small><b id="quizTitle">Descubramos tu señal de talento</b></div></div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${step + 1}"><i style="width:${((step + 1) / total) * 100}%"></i></div>
      <small class="step-count">PREGUNTA ${step + 1} DE ${total} · usa las teclas 1 a 5</small>
      <h2 class="quiz-question">${q.question}</h2>
      <div class="answer-list">
        ${q.options.map(([label, value], i) => `<button type="button" data-answer="${value}"><span>${i + 1}</span>${label}${icon("arrow")}</button>`).join("")}
      </div>
      ${step > 0 ? `<button type="button" class="quiz-back" data-quiz-back>← Volver a la pregunta anterior</button>` : ""}`;
    const first = $(".answer-list button", $("#quizBody"));
    if (first) first.focus({ preventScroll: true });
  }

  function answerQuiz(value) {
    quizState.answers.push(value);
    if (quizState.step < DATA.quiz.length - 1) {
      quizState.step += 1;
      renderQuiz();
    } else {
      showResult(computeScores(quizState.answers));
    }
  }

  function computeScores(answers) {
    const scores = Object.fromEntries(DATA.areas.map((a) => [a.key, 0]));
    answers.forEach((k) => (scores[k] += 1));
    // Desempate: gana la última respuesta elegida entre las empatadas (refleja la decisión final).
    const max = Math.max(...Object.values(scores));
    const tied = Object.keys(scores).filter((k) => scores[k] === max);
    const winner = [...answers].reverse().find((k) => tied.includes(k));
    return { scores, winner };
  }

  function showResult({ scores, winner }) {
    const plan = DATA.plans[winner];
    const area = areaByKey(winner);
    const mentor = profileById(plan.mentor);
    const total = DATA.quiz.length;
    storage.set(STORAGE.result, { winner, scores, date: new Date().toISOString() });
    renderLastResult();

    $("#quizBody").innerHTML = `
      <div class="result">
        <div class="result-badge" style="--result:${area.color}">${winner}<span>${icon("spark")}</span></div>
        <small>TU RUTA DE MAYOR AFINIDAD · ${area.name.toUpperCase()}</small>
        <h2 id="quizTitle">${plan.role}</h2>
        <p>${plan.intro}</p>
        <div class="score-bars" aria-label="Afinidad por área">
          ${DATA.areas.map((a) => `<div class="score-row"><span>${a.name}</span><div><i style="--w:${(scores[a.key] / total) * 100}%; background:${a.color}"></i></div><b>${Math.round((scores[a.key] / total) * 100)}%</b></div>`).join("")}
        </div>
        <div class="result-grid">
          <div><b>Plan de 90 días</b>${plan.skills.map((s, i) => `<span><i>${i + 1}</i>${s}</span>`).join("")}</div>
          <div><b>Roles para explorar</b>${plan.jobs.map((j) => `<span>${icon("arrow")}${j}</span>`).join("")}</div>
        </div>
        ${mentor && mentor.linkedin ? `<div class="mentor-card" style="--accent:${mentor.accent}">
          <div class="mentor-copy"><small>REFERENTE SUGERIDA</small><b>${escapeHtml(mentor.shortName)}</b><span>${escapeHtml(mentor.role)}</span>
            <button type="button" class="text-link" data-profile-open="${mentor.id}">Leer su historia ${icon("arrow")}</button></div>
          <a class="qr-link small" href="${mentor.linkedin}" target="_blank" rel="noopener" aria-label="Abrir LinkedIn de ${escapeHtml(mentor.name)}">${qrSvg(mentor.linkedin, `QR LinkedIn ${mentor.name}`)}</a>
        </div>` : ""}
        <div class="result-actions">
          <button type="button" class="button primary" data-share-result="${winner}">${icon("share")} Compartir resultado</button>
          <button type="button" class="button ghost" data-action="open-quiz">Repetir diagnóstico</button>
        </div>
        <small class="result-note">Siguiente nivel: desarrollo sostenible · emprendimiento · innovación</small>
      </div>`;
    confetti(area.color);
  }

  function renderLastResult() {
    const last = storage.get(STORAGE.result);
    const el = $("#lastResult");
    if (!last || !DATA.plans[last.winner]) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = `Tu último resultado: <b>${DATA.plans[last.winner].role}</b> (${areaByKey(last.winner).name}).`;
  }

  function initQuiz() {
    const body = $("#quizBody");
    body.addEventListener("click", (e) => {
      const a = e.target.closest("[data-answer]");
      if (a) return answerQuiz(a.dataset.answer);
      if (e.target.closest("[data-quiz-back]")) { quizState.step -= 1; quizState.answers.pop(); return renderQuiz(); }
      const sh = e.target.closest("[data-share-result]");
      if (sh) {
        const plan = DATA.plans[sh.dataset.shareResult];
        return share({ title: "Mi ruta STEAM", text: `Mi ruta STEAM es: ${plan.role}. ¡Descubre la tuya!`, url: location.href.split("#")[0] });
      }
      const po = e.target.closest("[data-profile-open]");
      if (po) { $("#quizDialog").close(); openProfile(po.dataset.profileOpen); }
    });
    $("#quizDialog").addEventListener("keydown", (e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 5) {
        const btn = $$("[data-answer]", body)[n - 1];
        if (btn) { e.preventDefault(); btn.click(); }
      }
    });
    renderLastResult();
  }

  /* =========================================================
   * Autores y logo institucional
   * ======================================================= */
  function initAuthors() {
    $("#authorGrid").innerHTML = DATA.authors
      .map(
        (a, i) => `<article class="author-card reveal" style="--delay:${i * 120}ms">
          <div class="author-avatar">${icon("user")}<span>${escapeHtml(a.initials)}</span></div>
          <h3>${escapeHtml(a.name)}</h3>
          <p>${escapeHtml(a.role)}</p>
          <small>${escapeHtml(a.institution)}</small>
          <div class="author-links">
            ${a.linkedin ? `<a href="${a.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn de ${escapeHtml(a.name)}">${icon("linkedin")}</a>` : ""}
            ${a.github ? `<a href="${a.github}" target="_blank" rel="noopener" aria-label="GitHub de ${escapeHtml(a.name)}">${icon("github")}</a>` : ""}
          </div>
        </article>`
      )
      .join("");

<<<<<<< HEAD
    if (DATA.course) {
      $("#courseNote").innerHTML = `Docente: <b>${escapeHtml(DATA.course.teacher)}</b> · ${escapeHtml(DATA.course.name)} · ${escapeHtml(DATA.course.period)}`;
    }

=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
    const logo = $("#uniLogo");
    const useFallback = () => {
      if (logo.dataset.fallback && !logo.src.endsWith(logo.dataset.fallback)) logo.src = logo.dataset.fallback;
    };
    logo.addEventListener("error", useFallback, { once: true });
    if (logo.complete && logo.naturalWidth === 0) useFallback();
  }

  /* =========================================================
   * Confeti (canvas, sin librerías)
   * ======================================================= */
  function confetti(accent) {
    if (reducedMotion) return;
    const canvas = $("#confetti");
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.scale(dpr, dpr);
    const colors = [accent || "#7357e8", "#d7f65c", "#62d6bd", "#ff7d6e", "#ffbf4b", "#55b5ec"];
    const parts = Array.from({ length: 140 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 200,
      y: innerHeight / 3,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -12 - 4,
      s: Math.random() * 7 + 4,
      r: Math.random() * Math.PI,
      c: colors[Math.floor(Math.random() * colors.length)],
    }));
    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p) => {
        p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += 0.1; p.vx *= 0.99;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      });
      if (++frame < 150) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, innerWidth, innerHeight);
    };
    draw();
  }

  /* =========================================================
   * Acciones globales (delegación de eventos)
   * ======================================================= */
  function initGlobalActions() {
    document.addEventListener("click", (e) => {
      const action = e.target.closest("[data-action]");
      if (action) {
        const name = action.dataset.action;
        if (name === "open-quiz") { e.preventDefault(); openQuiz(); }
        if (name === "to-top") window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        if (name === "share-site") share({ title: document.title, text: "Descubre tu ruta STEAM y conecta con mujeres que inspiran.", url: location.href.split("#")[0] });
      }
      const copy = e.target.closest("[data-copy]");
      if (copy) copyText(copy.dataset.copy);
      const dl = e.target.closest("[data-download]");
      if (dl) {
        const p = profileById(dl.dataset.download);
        if (p && p.linkedin) downloadQrPng(p.linkedin, p.shortName, "Conecta en LinkedIn");
      }
    });
    $("#year").textContent = new Date().getFullYear();
  }

  /* =========================================================
   * Arranque
   * ======================================================= */
  function init() {
    if (!DATA || typeof window.qrcode !== "function") {
      console.error("Faltan js/data.js o js/vendor/qrcode-generator.js");
      return;
    }
    initTheme();
    initNav();
    initGlobalActions();
    initHero();
    initAreas();
    initChatPreview();
    initStories();
    initQrWall();
    initAuthors();
    initQuiz();
    initDialogs();
    hydrateStaticQrs();
    initReveal();
    initCountdown();
    initPledge();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
