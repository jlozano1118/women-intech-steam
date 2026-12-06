/**
 * etapas.js
 * Contenido de la aventura: cada etapa dice algo con Ada y devuelve su HTML.
 * Para editar textos o retos, cambia este archivo; la lógica vive en app.js.
 */
"use strict";

window.Bernoulli = window.Bernoulli || {};

(function (B) {
  const mm = (s) => B.mm(s);

  /* Pestañas de la etapa "¿Para qué sirven?" */
  B.PESTANAS = [
    {
      dialogo: "¡Una fórmula nos ahorra mucho trabajo!",
      html: () => `<p>En lugar de sumar cada número uno por uno, usamos una fórmula:</p>
        <div class="f">${mm("1 + 2 + 3 + ... + n =")} ${B.GAUSS}</div>
        <div class="stars">${[1, 2, 3, 4, 5].map((r) => "⭐".repeat(r) + "<br>").join("")}</div>
        <p>Con n = 5: 5 × 6 ÷ 2 = <b>15</b>. ¡Dos escaleras iguales forman un rectángulo!</p>`,
    },
    {
      dialogo: "¡Los patrones están por todas partes!",
      html: () => `<div class="big">🪜➡️🔢</div>
        <p>Los números de Bernoulli ayudan a descubrir patrones que aparecen en otras fórmulas, como las de sumar cuadrados y cubos.</p>`,
    },
    {
      dialogo: "Yo soñaba con máquinas que hicieran mucho más que contar. ¡Hoy los computadores hacen ciencia todos los días!",
      html: () => `<div class="big">👩‍🔬💻📈</div>
        <p>Estos números aparecen en herramientas matemáticas que usan científicas, ingenieras y programadoras para estudiar problemas complejos. Y fueron el ejemplo que Ada eligió para mostrar que una máquina podía seguir un <b>algoritmo</b>.</p>`,
    },
  ];

  /* Etapas de la aventura (en orden) */
  B.ETAPAS = [
    // 0 · Portada
    () => {
      B.say("¡Hola, pequeña exploradora! Soy Ada Lovelace. Hace mucho tiempo escribí instrucciones para que una máquina calculara unos números muy especiales. Su nombre suena complicado, ¡pero vamos a descubrir sus secretos juntas!");
      return `<div class="center">
        <div class="big">🧪</div>
        <h1>¡La aventura de los números de Bernoulli!</h1>
        <p>Descubre con Ada Lovelace los números secretos que ayudan a las matemáticas a resolver grandes misterios.</p>
        <button class="btn big-start" type="button" data-a="start">¡Comenzar aventura!</button>
      </div>`;
    },

    // 1 · El misterio de las sumas
    () => {
      B.say("Si tienes 1 estrella, luego 2 y después 3… ¿cómo podríamos sumar muchísimas estrellas sin contarlas una por una?", "think");
      return `<h2>El misterio de las sumas</h2>
        <div class="row">
          <button class="btn" type="button" data-a="star">⭐ Añadir fila de estrellas</button>
          <button class="btn alt" type="button" data-a="starreset">Reiniciar</button>
        </div>
        <div id="sa"></div>
        <div class="tile" id="sum">1 + 2 + 3 + 4 + 5 = ?</div>
        <p>Ahora imagina sumar los cuadrados o los cubitos:</p>
        <div class="ex"><div>1 + 2 + 3 + 4 = 10</div><div>1² + 2² + 3² = 14</div><div>1³ + 2³ + 3³ = 36</div></div>
        <details open><summary>👨‍🔬 Jacob Bernoulli</summary>Hace más de 300 años, un matemático llamado Jacob Bernoulli quería calcular estas sumas de forma inteligente. Buscó patrones y descubrió una familia de números especiales. <b>Los números de Bernoulli nos ayudan a encontrar fórmulas para sumar grandes cantidades de números.</b></details>
        <details class="ada-note"><summary>📜 Ada y la Nota G</summary>En 1843, Ada Lovelace publicó unas notas sobre la Máquina Analítica de Charles Babbage. En la última, la <b>Nota G</b>, explicó paso a paso cómo esa máquina podría calcular números de Bernoulli. ¡Por eso se considera uno de los primeros programas de computador de la historia!</details>`;
    },

    // 2 · Conozcamos a los números
    () => {
      B.registrarReto("m1", 1, "¡Correcto! B₃ = 0, como los demás impares después de B₁.", "Mira B₅ y B₇: ¿qué número se repite?", "🔎");
      B.say("¡Estos son los números de Bernoulli! Algunos son positivos, otros negativos y algunos son cero. ¡Pero hay un secreto escondido!");
      const tarjetas = B.VALORES.map((x, i) => {
        const valor = x.includes("/") ? mm(x[0] === "-" ? "- " + x.slice(1) : x) : x;
        return `<div class="nb ${x === "0" && i > 1 ? "z" : ""}" style="animation-delay:${i * 0.25}s">${mm("B" + i)}<br>= ${valor}</div>`;
      }).join("");
      return `<h2>Conozcamos a los números</h2>
        <div class="nums">${tarjetas}</div>
        <div class="row"><button class="btn" type="button" data-a="pat">🔍 ¡Busca el patrón!</button></div>
        <div class="fb" id="pt"></div><hr>
        <p><b>Mini reto:</b> ${mm("B0")} = 1, ${mm("B1")} = −1/2, ${mm("B2")} = 1/6, ${mm("B3")} = ?</p>
        ${B.reto("m1", "¿Cuál va en B₃?", ["1/2", "0", "1/6"])}`;
    },

    // 3 · La receta secreta
    () => {
      B.say("Imagina una receta: para crear un número nuevo usamos ingredientes que ya tenemos, ¡los números anteriores! Así pensaba yo mis instrucciones para la máquina.");
      const paso = (k) => `<div class="f" id="d${k}">${mm(B.PASOS[k].formulas[0])}</div>
        <div class="row">
          <button class="btn" type="button" data-a="step" data-k="${k}">Siguiente paso ▶</button>
          <button class="btn alt" type="button" data-a="sr" data-k="${k}">Repetir</button>
        </div>`;
      return `<h2>Descubriendo la receta secreta</h2>
        <p>¡Los números de Bernoulli se construyen unos a partir de otros!</p>
        <div class="f">${B.FORMULA}</div>
        <details><summary>${mm("B m")}: el número nuevo que queremos descubrir</summary>Es el resultado de nuestra receta.</details>
        <details><summary>m: ¿cuál número buscamos?</summary>Si m = 2, buscamos ${mm("B2")}.</details>
        <details><summary>${mm("B k")}: los números anteriores</summary>Los ingredientes que ya conocemos.</details>
        <details><summary>C(m+1,k): cuántas combinaciones</summary>Es un número que cuenta de cuántas maneras podemos formar grupos.</details>
        <details><summary>La suma (∑)</summary>Reunimos todos los resultados, desde k = 0 hasta m − 1.</details>
        <details><summary>El signo − y la división</summary>Son los últimos pasos de la receta.</details>
        <details><summary>¿Quieres saber más?</summary>C(m+1,k) se llama <b>coeficiente binomial</b>. Por ejemplo, C(3,1) = 3: hay 3 maneras de elegir 1 cosa entre 3.</details>
        <h3>Encontremos ${mm("B1")}</h3>${paso(1)}
        <h3>Ahora ${mm("B2")}</h3>${paso(2)}`;
    },

    // 4 · ¿Para qué sirven?
    () => {
      B.say("Los números de Bernoulli son útiles de verdad. ¡Mira tres situaciones!");
      return `<h2>¿Para qué sirven?</h2>
        <div class="tabs">
          <button class="btn" type="button" data-a="tab" data-k="0">⭐ Sumar rápido</button>
          <button class="btn alt" type="button" data-a="tab" data-k="1">🪜 Patrones</button>
          <button class="btn alt" type="button" data-a="tab" data-k="2">👩‍🔬 Ciencia</button>
        </div>
        <div id="tb" style="margin-top:14px"></div>`;
    },

    // 5 · ¡Tu turno! (retos)
    () => {
      B.say("¡Tu turno, pequeña matemática! Aquí no hay penalizaciones: puedes intentarlo las veces que quieras.", "think");
      B.registrarReto("c1", 1, "¡Correcto! B₃ = 0.", "Mira los números impares después de B₁…", "🧮");
      B.registrarReto("c2", 2, "¡Correcto! Los impares mayores que B₁ valen 0.", "Recuerda B₃ y B₅…", "🔍");
      B.registrarReto("c3", 0, "¡Correcto! Sirven para encontrar fórmulas de sumas de potencias.", "Piensa en la historia de Jacob Bernoulli y las sumas.", "🌟");
      return `<h2>¡Tu turno!</h2>
        <h3>Reto 1</h3>${mm("B0")} = 1, ${mm("B1")} = −1/2, ${mm("B2")} = 1/6, ${mm("B3")} = ?
        ${B.reto("c1", "Encuentra el número perdido", ["A. 1/2", "B. 0", "C. −1/6"])}
        <h3>Reto 2</h3>${mm("B3")} = 0, ${mm("B5")} = 0, ${mm("B7")} = ?
        ${B.reto("c2", "Descubre el patrón", ["A. 1/7", "B. −1/2", "C. 0"])}
        <h3>Reto 3</h3>
        ${B.reto("c3", "¿Qué podemos hacer con estos números?", [
          "A. Ayudar a encontrar fórmulas para sumar potencias de números naturales.",
          "B. Hacer que los números desaparezcan.",
          "C. Convertir las estrellas en planetas.",
        ])}
        <div id="fin"></div>`;
    },

    // 6 · Cierre
    () => {
      B.say("¡Lo lograste! Hoy descubriste el mismo secreto matemático que yo le enseñé a una máquina en 1843. ¡Imagina lo que vas a crear tú!");
      B.ganar("end");
      const chicas = [
        ["#8d5524", "👩‍🔧", "Ingeniera"],
        ["#f1c27d", "👩‍🔬", "Científica"],
        ["#c68642", "👩‍💻", "Programadora"],
        ["#ffdbac", "👩‍🏫", "Matemática"],
      ];
      return `<div class="center">
        <h2>Las matemáticas también son para ti</h2>
        <p>Recuerda: no necesitas saberlo todo desde el principio. Cada gran descubrimiento comienza con una pregunta y las ganas de encontrar una respuesta.</p>
        <p><b>¡Quizás algún día tú seas la próxima gran matemática, científica, ingeniera o programadora!</b></p>
        <div class="girls">${chicas.map(([piel, emoji, nombre]) => `<div>
          <svg width="90" height="90" viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="42" fill="var(--lil)"/><circle cx="45" cy="38" r="22" fill="${piel}"/><path d="M22 38a23 23 0 0146 0v-4a23 23 0 00-46 0z" fill="#2b3a42"/></svg>
          <div class="emoji">${emoji}</div>${nombre}</div>`).join("")}</div>
        <div class="row center">
          <button class="btn" type="button" data-a="again">¡Volver a explorar!</button>
          <button class="btn alt" type="button" data-a="rev">Ver los números de Bernoulli</button>
        </div>
      </div>`;
    },
  ];
})(window.Bernoulli);
