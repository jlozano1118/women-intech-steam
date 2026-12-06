# STEAM Ella · Rumbo a 5 millones de mujeres en STEAM para 2030

Sitio web interactivo (segunda iteración del prototipo de Figma) que invita a niñas y mujeres a descubrir su ruta en **Ciencia, Tecnología, Ingeniería, Arte y Matemáticas**, conocer a referentes de **Women in Tech® Colombia** y conectar con ellas en LinkedIn mediante **códigos QR funcionales**.

<<<<<<< HEAD
> Proyecto académico · Universidad Católica de Colombia. Women in Tech® es una marca de su organización; este sitio no es oficial.

=======
> Proyecto académico · Universidad Católica de Colombia. Women in Tech® 
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
## ✨ Funcionalidades

- **QR reales y clicables**: cada referente tiene un QR generado en el navegador que lleva a su LinkedIn. Se puede escanear, hacer clic, copiar el enlace o descargarlo en PNG (con nombre) para pósters.
- **Muro de QR** con las cuatro referentes y QR de la comunidad Women in Tech® Colombia.
- **Lía, agente de ruta STEAM**: quiz de 5 preguntas (también con teclas 1-5), barras de afinidad por área, plan de 90 días, roles sugeridos y una **mentora recomendada con su QR**. El último resultado se guarda en el navegador y se puede compartir.
- **Historias**: filtros por área STEAM, búsqueda por nombre/rol/habilidad, ventana de perfil con logros, acordeones, fuentes y navegación con flechas ← →.
- **Enlaces directos a perfiles**: `index.html#perfil-giovanna`, `#perfil-solangie`, `#perfil-patricia`, `#perfil-juliana`.
- **Meta 2030** animada, cuenta regresiva de días y botón “Me sumo” (guardado local) con confeti.
<<<<<<< HEAD
- **Animación interactiva con Ada Lovelace**: “La aventura de los números de Bernoulli”, para niñas, se abre desde la tarjeta y el perfil de Ada (carpeta `animaciones/`).
=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
- Carrusel de referentes, pestañas STEAM accesibles con teclado, chat animado, animaciones al hacer scroll.
- **Modo claro/oscuro**, diseño responsive, barra de progreso de lectura, botón volver arriba.
- Accesibilidad: HTML semántico, `<dialog>` nativo (Esc para cerrar), foco visible, enlace “Saltar al contenido”, respeta `prefers-reduced-motion`.

## 📁 Estructura

```
women-intech-steam/
├── index.html                 # Estructura (llama al CSS con <link> y al JS con <script>)
├── css/
│   └── styles.css             # Estilos externos
<<<<<<< HEAD
├── animaciones/               # Animaciones interactivas (cada una con su html, css y js)
│   └── bernoulli/             # La aventura de los números de Bernoulli con Ada Lovelace
=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
├── js/
│   ├── data.js                # CONTENIDO: perfiles, autores, quiz, enlaces
│   ├── app.js                 # Lógica e interactividad
│   └── vendor/
│       └── qrcode-generator.js  # Librería QR (MIT, Kazuhiko Arase)
└── assets/img/
    ├── women/                 # Fotos de las referentes y pioneras
    └── brand/                 # Logo de la universidad
```

Stack de tecnologias: HTML, CSS y JavaScript 

## 📚 Fuentes

- Meta de 5 millones de mujeres y niñas en STEAM para 2030 y cifras de Women in Tech® Colombia: [NTN24](https://www.ntn24.com/noticias-economia/women-in-tech-colombia-celebra-su-primer-ano-trabajando-para-cerrar-la-brecha-de-genero-y-empoderar-a-las-mujeres-en-los-campos-steam-541552)
- Equipo de Women in Tech® Colombia (Patricia Helena Fierro, directora; Solangie Paola Garavito, Technology Lead): [women-in-tech.org/colombia](https://women-in-tech.org/colombia/)
- Giovanna Estefanía Ramírez Ruiz: [IEEE AESS](https://ieee-aess.org/node/771), [El Tiempo](https://www.eltiempo.com/vida/ciencia/la-ingeniera-colombiana-que-quiere-llegar-al-espacio-giovanna-ramirez-694921), [JCI TOYP](https://toyp.jci.cc/toyp_honoree/giovanna-estefania-ramirez-ruiz/)

## 👥 Autores

- Dayana Carolina Ovalle Ninco · Universidad Católica de Colombia
- Juan Sebastian Lozano Calderon · Universidad Católica de Colombia

Docente: Hellien Parra Riveros - Formulacion y evaluacion de proyectos 2026-3

## Créditos de terceros

- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) © Kazuhiko Arase, licencia MIT. “QR Code” es marca registrada de DENSO WAVE INCORPORATED.
- Tipografías DM Sans y Manrope vía Google Fonts (SIL Open Font License).
