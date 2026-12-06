# Animaciones interactivas

Cada animación vive en su propia carpeta, independiente del resto del sitio, con su HTML, CSS y JS separados:

```
animaciones/
└── bernoulli/                 # La aventura de los números de Bernoulli (guía: Ada Lovelace)
    ├── index.html             # Estructura + ilustración SVG de Ada
    ├── css/bernoulli.css      # Estilos, tema claro/oscuro y animaciones
    └── js/
        ├── matematicas.js     # Fórmulas en MathML, valores y pasos de cálculo
        ├── etapas.js          # Textos, diálogos y retos de cada etapa
        └── app.js             # Lógica: progreso, insignias, retos, navegación
```

## Cómo se conecta con la página

En `js/data.js`, el perfil de Ada Lovelace tiene un campo `activity` con la ruta de la animación.
La página principal muestra un botón **“Juega con Ada”** en su tarjeta y un bloque **“Jugar ahora”** en su perfil;
al pulsarlo, la animación se abre en una ventana dentro de la página (iframe) o en pantalla completa.

La animación recibe parámetros por URL:

- `?tema=oscuro` / `?tema=claro`: usa el mismo tema que la página.
- `&incrustado`: oculta el enlace “Volver a la página” cuando se ve dentro de la ventana.

## Agregar una animación nueva

1. Crea `animaciones/<nombre>/` con la misma estructura (`index.html`, `css/`, `js/`).
2. Usa rutas relativas dentro de su carpeta.
3. En `js/data.js`, agrega a la referente que corresponda:

```js
activity: {
  title: "Título de la animación",
  description: "Una frase corta.",
  url: "animaciones/<nombre>/index.html",
  emoji: "🚀",
},
```

## Ilustración de Ada

Ada es un SVG dentro de `bernoulli/index.html` (`<svg id="mas">`). Sus expresiones se controlan con clases:
`happy` (sonríe), `oops` (preocupada) y `think` (pensando); los ojos parpadean con la clase `.lid`.
