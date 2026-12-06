/**
 * matematicas.js
 * Utilidades para escribir fórmulas con MathML nativo (sin imágenes ni librerías).
 */
"use strict";

window.Bernoulli = window.Bernoulli || {};

(function (B) {
  /**
   * Convierte una expresión sencilla separada por espacios en MathML.
   *   "B2"   → B con subíndice 2
   *   "1/6"  → fracción
   *   "12"   → número
   *   otro   → operador ( "-" se muestra como "−" )
   */
  B.mm = function mm(expr) {
    const tokens = expr.split(" ").map((t) => {
      let m;
      if ((m = t.match(/^B(\d)$/))) return `<msub><mi>B</mi><mn>${m[1]}</mn></msub>`;
      if ((m = t.match(/^(\d+)\/(\d+)$/))) return `<mfrac><mn>${m[1]}</mn><mn>${m[2]}</mn></mfrac>`;
      if (/^\d+$/.test(t)) return `<mn>${t}</mn>`;
      return `<mo>${t === "-" ? "−" : t}</mo>`;
    });
    return `<math>${tokens.join("")}</math>`;
  };

  /** Fórmula recursiva de los números de Bernoulli. */
  B.FORMULA =
    '<math display="block"><msub><mi>B</mi><mi>m</mi></msub><mo>=</mo><mo>−</mo>' +
    '<mfrac><mn>1</mn><mrow><mi>m</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mo>×</mo>' +
    '<munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>0</mn></mrow><mrow><mi>m</mi><mo>−</mo><mn>1</mn></mrow></munderover>' +
    '<mrow><mi>C</mi><mo>(</mo><mi>m</mi><mo>+</mo><mn>1</mn><mo>,</mo><mi>k</mi><mo>)</mo></mrow><mo>×</mo>' +
    '<msub><mi>B</mi><mi>k</mi></msub></math>';

  /** Fórmula de Gauss para sumar 1 + 2 + … + n. */
  B.GAUSS =
    '<math><mfrac><mrow><mi>n</mi><mo>(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></mfrac></math>';

  /** Primeros números de Bernoulli (B0 … B8). */
  B.VALORES = ["1", "-1/2", "1/6", "0", "-1/30", "0", "1/42", "0", "-1/30"];

  /** Pasos para calcular B1 y B2, con lo que dice Ada en cada paso. */
  B.PASOS = {
    1: {
      formulas: ["B1 = - 1/2 × ( 1 × B0 )", "B1 = - 1/2 × ( 1 × 1 )", "B1 = - 1/2"],
      dialogos: ["Aparece la fórmula con m = 1; se ilumina B₀ = 1.", "Ponemos B₀ = 1 en la receta.", "¡B₁ = −1/2!"],
    },
    2: {
      formulas: [
        "B2 = - 1/3 × [ 1 × B0 + 3 × B1 ]",
        "B2 = - 1/3 × [ 1 × 1 + 3 × ( - 1/2 ) ]",
        "B2 = - 1/3 × [ 1 - 3/2 ]",
        "B2 = - 1/3 × [ - 1/2 ]",
        "B2 = 1/6",
      ],
      dialogos: [
        "Para m = 2 usamos B₀ y B₁.",
        "Sustituimos los valores que ya conocemos.",
        "Restamos: 1 − 3/2 = −1/2.",
        "Multiplicamos −1/3 × (−1/2).",
        "¡B₂ = 1/6!",
      ],
    },
  };
})(window.Bernoulli);
