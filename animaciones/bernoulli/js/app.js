/**
 * app.js
 * Lógica de la aventura: estado, guía (Ada), retos, progreso, navegación y efectos.
 * Depende de matematicas.js y etapas.js (cargados antes en index.html).
 */
"use strict";

(function (B) {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* Estado ------------------------------------------------------------------ */
  const LOGROS = ["s1", "m1", "r2", "u", "quiz", "end"]; // cuentan para la barra de progreso
  const logrados = new Set();
  const insignias = [];
  const retos = {};
  const pasos = {};
  let etapa = 0;
  let filas = 0;

  /* Tema y modo incrustado (cuando se abre dentro de la página principal) ---- */
  const params = new URLSearchParams(location.search);
  if (params.get("tema") === "oscuro") document.documentElement.dataset.theme = "dark";
  if (params.get("tema") === "claro") document.documentElement.dataset.theme = "light";
  if (window.self !== window.top || params.has("incrustado")) document.body.classList.add("embedded");

  /* Fondo de símbolos flotantes */
  $("#bg").innerHTML = [..."1+2×3★π∑½B∞"]
    .map((c, i) => `<i style="left:${(i * 9 + 3) % 95}%;top:${(i * 23 + 8) % 88}%;font-size:${22 + (i % 4) * 10}px;animation-delay:${-i * 1.3}s">${c}</i>`)
    .join("");

  /* Guía: Ada habla y cambia de expresión (happy | oops | think) ------------ */
  B.say = function (texto, animo = "happy") {
    const bub = $("#bub");
    bub.innerHTML = "<small>ADA LOVELACE</small>";
    bub.append(texto);
    bub.style.animation = "none";
    void bub.offsetWidth;
    bub.style.animation = "";
    $("#mas").setAttribute("class", animo);
  };

  function saltar() {
    const ada = $("#mas");
    const animo = ada.getAttribute("class") || "happy";
    ada.setAttribute("class", animo);
    void ada.getBoundingClientRect();
    ada.classList.add("jump");
    setTimeout(() => ada.classList.remove("jump"), 700);
  }

  /* Confeti */
  function confeti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 28; i++) {
      const e = document.createElement("span");
      e.className = "cf";
      e.textContent = ["⭐", "🎉", "✨", "💚", "💜"][i % 5];
      e.style.cssText = `left:${Math.random() * 100}%;animation-delay:${Math.random() * 0.6}s;font-size:${18 + Math.random() * 16}px`;
      document.body.appendChild(e);
      setTimeout(() => e.remove(), 3000);
    }
  }

  /* Progreso e insignias ---------------------------------------------------- */
  B.ganar = function (id, insignia) {
    if (logrados.has(id)) return;
    logrados.add(id);
    if (insignia) insignias.push(insignia);
    actualizar();
  };

  function actualizar() {
    const p = (LOGROS.filter((x) => logrados.has(x)).length / LOGROS.length) * 100;
    $("#pb").style.width = p + "%";
    $("[role=progressbar]").setAttribute("aria-valuenow", Math.round(p));
    $("#bd").innerHTML = insignias.map(([emoji, titulo]) => `<span title="${titulo}">${emoji}</span>`).join("");
  }

  /* Retos de opción múltiple ------------------------------------------------ */
  B.registrarReto = function (id, correcta, explicacion, pista, insignia) {
    retos[id] = { correcta, explicacion, pista, insignia };
  };

  B.reto = function (id, pregunta, opciones) {
    return `<p><b>${pregunta}</b></p>
      <div class="opts" data-q="${id}">${opciones.map((x, i) => `<button class="opt" type="button" data-i="${i}">${x}</button>`).join("")}</div>
      <div class="fb" id="fb${id}" aria-live="polite"></div>`;
  };

  function responder(boton) {
    const grupo = boton.parentNode;
    const id = grupo.dataset.q;
    const r = retos[id];
    const fb = $("#fb" + id);
    if (Number(boton.dataset.i) === r.correcta) {
      grupo.querySelectorAll(".opt").forEach((b) => (b.disabled = true));
      boton.classList.add("ok");
      fb.textContent = "🎉 " + r.explicacion;
      B.say("¡Muy bien! ¡Lo descubriste! " + r.explicacion);
      saltar();
      confeti();
      B.ganar(id, r.insignia);
      if (id.startsWith("c")) comprobarFinal();
    } else {
      boton.classList.add("no");
      setTimeout(() => boton.classList.remove("no"), 500);
      fb.textContent = "💡 " + r.pista;
      B.say("¡No te preocupes! Los descubrimientos también necesitan intentos. " + r.pista, "oops");
    }
  }

  function comprobarFinal() {
    if (!["c1", "c2", "c3"].every((c) => logrados.has(c))) return;
    $("#fin").innerHTML = '<div class="tile win">🏅 ¡Exploradora de Bernoulli! 🎉</div>';
    confeti();
    B.ganar("quiz", ["🏅", "¡Exploradora de Bernoulli!"]);
  }

  /* Pestañas ---------------------------------------------------------------- */
  function pestana(k) {
    const p = B.PESTANAS[k];
    $("#tb").innerHTML = p.html();
    $$(".tabs .btn").forEach((x, i) => x.classList.toggle("alt", i !== k));
    B.say(p.dialogo);
    if (k === 2) B.ganar("u");
  }

  /* Acciones de los botones (delegación de eventos) ------------------------- */
  const acciones = {
    start: () => ir(1),
    star: () => {
      filas = Math.min(5, filas + 1);
      $("#sa").innerHTML = Array.from({ length: filas }, (_, r) => `<div class="stars">${"<span>⭐</span>".repeat(r + 1)}</div>`).join("");
      $("#sum").textContent = [...Array(filas)].map((_, i) => i + 1).join(" + ") + " = " + (filas * (filas + 1)) / 2;
      B.say(filas < 5 ? "¡Otra fila! Mira cómo crece." : "¡1+2+3+4+5 = 15! Pero con muchísimas filas necesitaríamos un truco…", "think");
      if (filas === 5) { confeti(); saltar(); B.ganar("s1"); }
    },
    starreset: () => {
      filas = 0;
      $("#sa").innerHTML = "";
      $("#sum").textContent = "1 + 2 + 3 + 4 + 5 = ?";
    },
    pat: () => {
      $$(".z").forEach((z) => z.classList.add("hi"));
      $("#pt").textContent = "¿Te diste cuenta? ¡Los números impares después de B₁ son cero! Parece una regla secreta.";
      B.say("¡Descubriste un patrón! B₃, B₅ y B₇ valen 0.");
      confeti();
    },
    step: (k) => {
      const datos = B.PASOS[k];
      const i = Math.min(datos.formulas.length - 1, (pasos[k] = (pasos[k] || 0) + 1));
      const caja = $("#d" + k);
      caja.innerHTML = B.mm(datos.formulas[i]);
      caja.classList.remove("step");
      void caja.offsetWidth;
      caja.classList.add("step");
      B.say(datos.dialogos[i]);
      if (i === datos.formulas.length - 1) {
        confeti();
        saltar();
        B.ganar("r" + k);
        if (k === "2") B.say("¡Lo conseguimos! Para encontrar un número nuevo, usamos los que ya conocemos. ¡Es como construir una torre, pieza por pieza!");
      }
    },
    sr: (k) => {
      pasos[k] = 0;
      $("#d" + k).innerHTML = B.mm(B.PASOS[k].formulas[0]);
    },
    tab: (k) => pestana(Number(k)),
    again: () => {
      logrados.clear();
      insignias.length = 0;
      Object.keys(retos).forEach((k) => delete retos[k]);
      actualizar();
      ir(0);
    },
    rev: () => ir(2),
  };

  document.addEventListener("click", (e) => {
    const opt = e.target.closest(".opt");
    if (opt) return responder(opt);
    const b = e.target.closest("[data-a]");
    if (b && acciones[b.dataset.a]) acciones[b.dataset.a](b.dataset.k);
  });

  /* Navegación entre etapas ------------------------------------------------- */
  function ir(i) {
    etapa = Math.max(0, Math.min(B.ETAPAS.length - 1, i));
    filas = 0;
    pasos[1] = pasos[2] = 0;
    $("#st").innerHTML = `<div class="card">${B.ETAPAS[etapa]()}</div>`;
    saltar();
    actualizar();
    $("#prev").style.visibility = etapa ? "visible" : "hidden";
    $("#next").style.visibility = etapa === B.ETAPAS.length - 1 ? "hidden" : "visible";
    if (etapa === 4) pestana(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $("#prev").addEventListener("click", () => ir(etapa - 1));
  $("#next").addEventListener("click", () => ir(etapa + 1));
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight") ir(etapa + 1);
    if (e.key === "ArrowLeft") ir(etapa - 1);
  });

  ir(0);
})(window.Bernoulli);
