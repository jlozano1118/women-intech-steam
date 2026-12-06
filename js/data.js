/**
 * data.js
 * Contenido del sitio separado de la lógica.
 */
"use strict";

window.SITE_DATA = {
  /* ------------------------------------------------------------------
   * Meta global de Women in Tech®: 5 millones de mujeres y niñas en
   * STEAM para 2030 (fuente: NTN24, aniversario de Women in Tech Colombia).
   * ------------------------------------------------------------------ */
  goal: {
    target: 5000000,
    deadline: "2030-12-31T23:59:59-05:00",
    label: "mujeres y niñas en STEAM para 2030",
  },

  /* Autores del proyecto: reemplaza los nombres y enlaces. */
<<<<<<< HEAD
  /* Docente del curso (se muestra en la sección Autores). */
  course: {
    teacher: "Hellien Parra Riveros",
    name: "Formulación y evaluación de proyectos",
    period: "2026-3",
  },

=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
  authors: [
    {
      name: "Juan Sebastian Lozano Calderon",
      role: "Autor · Estudiante de Ingeniería",
      institution: "Universidad Católica de Colombia",
<<<<<<< HEAD
      initials: "JL",
      linkedin: "",
      github: "",
=======
      initials: "A1",
      linkedin: "",
      github: "",   
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
    },
    {
      name: "Dayana Carolina Ovalle Ninco",
      role: "Autora · Estudiante de Ingeniería",
      institution: "Universidad Católica de Colombia",
<<<<<<< HEAD
      initials: "DO",
=======
      initials: "A2",
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
      linkedin: "",
      github: "",
    },
  ],

  areas: [
    { key: "C", name: "Ciencia", short: "Investiga", description: "Convierte preguntas en descubrimientos que transforman la vida.", examples: ["Biotecnología", "Salud", "Investigación", "Ciencia espacial"], color: "#62d6bd", quote: "Tu curiosidad no es una distracción. Es una brújula." },
    { key: "T", name: "Tecnología", short: "Construye", description: "Diseña soluciones digitales para retos humanos y empresariales.", examples: ["IA", "Software", "Datos", "Cloud"], color: "#8c7cff", quote: "Cada línea de código es una decisión sobre el futuro." },
    { key: "I", name: "Ingeniería", short: "Resuelve", description: "Imagina sistemas, prototipos e infraestructura para el futuro.", examples: ["Electrónica", "Aeroespacial", "DevOps", "Arquitectura"], color: "#ff7d6e", quote: "Los problemas grandes se resuelven por partes pequeñas." },
    { key: "A", name: "Arte", short: "Comunica", description: "Une creatividad, cultura y tecnología para crear nuevas experiencias.", examples: ["Diseño", "UX", "Narrativas digitales", "Multimedia"], color: "#ffbf4b", quote: "Lo que se entiende, se adopta. Diseñar también es transformar." },
    { key: "M", name: "Matemáticas", short: "Descifra", description: "Encuentra patrones y toma mejores decisiones con evidencia.", examples: ["Analítica", "Finanzas", "Machine Learning", "Estadística"], color: "#55b5ec", quote: "Los datos cuentan historias a quien sabe escucharlas." },
  ],

  /* ------------------------------------------------------------------
   * Perfiles. `linkedin` genera automáticamente el QR funcional.
   * `areas` usa las claves STEAM (C, T, I, A, M) para los filtros.
   * ------------------------------------------------------------------ */
  profiles: [
    {
      id: "solangie",
      name: "Solangie Paola Garavito Mendivelso",
      shortName: "Solangie Garavito",
      role: "Technology Lead · Women in Tech® Colombia",
      tagline: "Ingeniera de Sistemas · Innovación e IA aplicada",
      badge: "WOMEN IN TECH COLOMBIA",
      areas: ["T", "I"],
      image: "assets/img/women/solangie-garavito.jpg",
      accent: "#62d6bd",
      linkedin: "https://www.linkedin.com/in/solangiegaravito/",
      highlights: ["+16 años liderando proyectos estratégicos", "Magíster en Gerencia de la Innovación Empresarial", "Technology Lead en Women in Tech® Colombia"],
      skills: ["Transformación digital", "Gestión de la innovación", "IA generativa aplicada", "Arquitectura tecnológica", "Liderazgo estratégico"],
      bio: [
        "Ingeniera de Sistemas y Magíster en Gerencia de la Innovación Empresarial, con más de 16 años liderando proyectos estratégicos donde la tecnología, la innovación y la visión de negocio se integran para generar transformación organizacional real y sostenible.",
        "Hace parte del equipo de Women in Tech® Colombia como Technology Lead, aportando su experiencia para acercar a más mujeres a la tecnología.",
      ],
      sections: [
        { title: "Inteligencia artificial aplicada", text: "Identificación y priorización de casos de uso de IA generativa para optimizar procesos, fortalecer la toma de decisiones y aumentar la productividad. Diseño y orquestación de agentes, y rutas de adopción con diagnóstico de madurez, formación, experimentación e implementación progresiva." },
        { title: "Innovación empresarial", text: "Sistemas de gestión de la innovación bajo estándares como ISO 56002 y NTC 5801. Portafolios de innovación con metodologías como Design Thinking, TRIZ y Blue Ocean Strategy." },
        { title: "Transformación digital", text: "Hojas de ruta que integran arquitectura tecnológica, automatización y tecnologías emergentes, usando marcos como el MIT Digital Capability Framework con enfoque en ROI y escalabilidad." },
        { title: "Arquitectura de software", text: "Arquitecturas AS-IS / TO-BE documentadas con ADRs, sistemas distribuidos (microservicios, monolitos modulares, event-driven), Kubernetes con IaC y GitOps, Zero Trust, FinOps y modernización con el patrón Strangler Fig." },
      ],
      sources: [{ label: "Equipo Women in Tech® Colombia", url: "https://women-in-tech.org/colombia/" }],
    },
    {
      id: "patricia",
      name: "Patricia Helena Fierro Vitola",
      shortName: "Patricia Fierro",
      role: "Directora · Women in Tech® Colombia",
      tagline: "Liderazgo ejecutivo · Tecnología · Crecimiento empresarial",
      badge: "CONIITI 2026",
      areas: ["T", "A"],
      image: "assets/img/women/patricia-fierro.jpg",
      accent: "#ff7d6e",
      linkedin: "https://www.linkedin.com/in/patriciahfierro/",
      highlights: ["+26 años de experiencia ejecutiva en América Latina", "Directora de Women in Tech® Colombia", "Conferencista en la apertura de CONIITI 2026"],
      skills: ["Comunicación", "Estrategia de negocio", "Liderazgo", "Transformación digital", "Innovación"],
      bio: [
        "Ejecutiva senior con más de 26 años de experiencia en liderazgo, tecnología y crecimiento empresarial en América Latina.",
        "Dirige Women in Tech® Colombia, donde impulsa iniciativas educativas que acercan a niñas y jóvenes mujeres de diferentes regiones del país a las áreas STEAM. Su trayectoria se destaca por la transformación digital, la innovación y el liderazgo estratégico.",
        "En la apertura de CONIITI 2026 compartió una historia de resiliencia: cómo momentos personales muy difíciles se convirtieron en libros, y cómo decidió dejar un alto cargo de tecnología para buscar un entorno que la hiciera más feliz.",
      ],
      questions: [
        "¿Hay algún otro libro que haya tenido un impacto en tu vida comparable al de las historias que compartiste en la apertura de CONIITI 2026?",
        "¿Estás escribiendo un nuevo libro? Si es así, ¿de qué tratará?",
      ],
      sources: [{ label: "Equipo Women in Tech® Colombia", url: "https://women-in-tech.org/colombia/" }],
    },
    {
      id: "juliana",
      name: "Juliana González Chacón",
      shortName: "Juliana González",
      role: "Líder Senior de Adquisición de Talento · Blen360",
      tagline: "Talento tecnológico · Reclutamiento con datos e IA",
      badge: "TALENTO TECH",
      areas: ["T", "M"],
      image: "assets/img/women/juliana-gonzalez.jpg",
      accent: "#8c7cff",
      linkedin: "https://www.linkedin.com/in/julianagonzalezchacon/",
      highlights: ["+7 años construyendo equipos tecnológicos", "Bilingüe (inglés / español)", "Experiencia en LATAM, EE. UU. y mercados internacionales"],
      skills: ["Adquisición de talento", "Reclutamiento tecnológico", "Gestión de talento global", "Estrategia de reclutamiento", "IA aplicada al reclutamiento"],
      bio: [
        "Líder Senior de Adquisición de Talento, bilingüe, con más de 7 años de experiencia en la construcción y escalamiento de equipos tecnológicos en Latinoamérica, Estados Unidos y mercados internacionales.",
        "Conecta talento, tecnología y estrategia de negocio liderando procesos de selección para perfiles de Software Engineering, QA/QE, DevOps, Cloud, Data Engineering, Inteligencia Artificial, Machine Learning, Mobile y Diseño.",
        "Trabaja con empresas SaaS, cloud, consultoría y servicios digitales con un enfoque basado en datos e inteligencia artificial, y acompaña a líderes de contratación en la definición de perfiles, nivel de seniority y planificación de talento.",
      ],
      sources: [{ label: "Perfil de LinkedIn", url: "https://www.linkedin.com/in/julianagonzalezchacon/" }],
    },
    {
      id: "giovanna",
      name: "Giovanna Estefanía Ramírez Ruiz",
      shortName: "Giovanna Ramírez",
      role: "Ingeniera electrónica · Astronauta análoga",
      tagline: "Sector aeroespacial · Educación STEM · Piloto de aviación",
      badge: "DEL LABORATORIO AL ESPACIO",
      areas: ["I", "C"],
      image: "assets/img/women/giovanna-ramirez.jpg",
      accent: "#55b5ec",
      linkedin: "https://www.linkedin.com/in/giovanna-ramirez-3468a9103/",
      highlights: ["Astronauta análoga y piloto de aviación", "Junta de Gobernadores IEEE AESS", "Premio JCI TOYP 2024 (Ten Outstanding Young Persons)"],
      skills: ["Ingeniería aeroespacial", "Gestión de proyectos", "Divulgación científica", "Investigación", "Liderazgo"],
      bio: [
        "Ingeniera electrónica de la Escuela Colombiana de Ingeniería Julio Garavito, magíster en Desarrollo y Gerencia Integral de Proyectos, piloto de aviación y astronauta análoga: participa en misiones simuladas en la Tierra que recrean hábitats y entornos extremos, con formación en centros de entrenamiento aeroespacial de Polonia.",
        "Lidera proyectos STEM en la Corporación Científica del Sector Aeroespacial (COCSA) y ha sido docente de la maestría en ingeniería aeroespacial de la Universidad de San Buenaventura y de la Escuela Colombiana de Ingeniería.",
        "En 2019 fue becaria del Global Space Consortium de Japón, donde desarrolló una misión con un satélite académico HeptaSat. Fue presidenta del capítulo Colombia de IEEE AESS (2019-2021), es miembro de su Junta de Gobernadores y Distinguished Lecturer (2023-2026). Su sueño: llegar al espacio.",
      ],
      awards: ["JCI Ten Outstanding Young Persons (TOYP) 2024", "Mujeres de Éxito Colombia 2020 · Ciencia y Tecnología", "IEEE Best Young Professional 2019", "Cátedra Internacional Galileo · COLPARMEX"],
      sources: [
        { label: "IEEE AESS · Perfil", url: "https://ieee-aess.org/node/771" },
        { label: "El Tiempo", url: "https://www.eltiempo.com/vida/ciencia/la-ingeniera-colombiana-que-quiere-llegar-al-espacio-giovanna-ramirez-694921" },
        { label: "JCI TOYP", url: "https://toyp.jci.cc/toyp_honoree/giovanna-estefania-ramirez-ruiz/" },
      ],
    },
    {
      id: "ada",
      name: "Ada Lovelace",
      shortName: "Ada Lovelace",
      role: "Pionera de la programación (1815-1852)",
      tagline: "Matemática británica · Primera programadora",
      badge: "PIONERA HISTÓRICA",
      areas: ["M", "T"],
      image: "assets/img/women/ada-lovelace.jpg",
      accent: "#ffbf4b",
      historic: true,
<<<<<<< HEAD
      activity: {
        title: "La aventura de los números de Bernoulli",
        description: "Animación interactiva para niñas: Ada te guía para descubrir los mismos números que calculó su algoritmo de 1843.",
        url: "animaciones/bernoulli/index.html",
        emoji: "🧪",
      },
=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
      highlights: ["Escribió el primer algoritmo pensado para una máquina", "Trabajó con la Máquina Analítica de Babbage", "Visionaria de la computación general"],
      skills: ["Pensamiento lógico", "Creatividad", "Visión de futuro", "Pensamiento interdisciplinario"],
      bio: [
        "Matemática británica del siglo XIX, una de las primeras personas en reconocer que una máquina podía procesar algo más que números. Trabajó con la Máquina Analítica de Charles Babbage y escribió un algoritmo destinado a ser ejecutado por ella, por lo que suele ser reconocida como la primera programadora de la historia.",
<<<<<<< HEAD
        "En 1843, en la Nota G de sus notas sobre la Máquina Analítica, describió paso a paso cómo la máquina podría calcular los números de Bernoulli: uno de los primeros programas de la historia.",
=======
>>>>>>> 10368cfc36d1c99a78e5a33854e75b2954a1b6fe
        "Anticipó conceptos fundamentales para la ingeniería de software: algoritmos, instrucciones para máquinas y la idea de que los computadores podrían manipular información de diferentes formas.",
      ],
    },
    {
      id: "marie",
      name: "Marie Curie",
      shortName: "Marie Curie",
      role: "Física y química · Dos Premios Nobel",
      tagline: "Pionera de la radiactividad",
      badge: "PIONERA HISTÓRICA",
      areas: ["C", "M"],
      image: "assets/img/women/marie-curie.jpg",
      accent: "#62d6bd",
      historic: true,
      highlights: ["Nobel de Física (1903)", "Nobel de Química (1911)", "Descubrió el polonio y el radio"],
      skills: ["Perseverancia", "Pensamiento crítico", "Rigor científico", "Investigación"],
      bio: [
        "Física y química pionera en el estudio de la radiactividad. Descubrió, junto con Pierre Curie, los elementos polonio y radio, y fue la primera persona en recibir dos Premios Nobel en distintas disciplinas científicas: Física (1903) y Química (1911).",
        "Su trabajo transformó la física y la química y contribuyó al desarrollo posterior de aplicaciones médicas de la radiación.",
      ],
    },
  ],

  quiz: [
    { question: "Cuando aparece un reto difícil, ¿qué disfrutas hacer primero?", options: [["Investigar las causas y probar una hipótesis", "C"], ["Imaginar una solución digital y construirla", "T"], ["Diseñar un sistema que funcione en el mundo real", "I"], ["Contar la historia de una forma que conecte", "A"], ["Buscar patrones en los datos", "M"]] },
    { question: "¿Qué proyecto te haría perder la noción del tiempo?", options: [["Un experimento con impacto ambiental", "C"], ["Una aplicación con inteligencia artificial", "T"], ["Un prototipo electrónico o aeroespacial", "I"], ["Una experiencia educativa interactiva", "A"], ["Un modelo para predecir resultados", "M"]] },
    { question: "¿Cuál de estas powerskills te representa más?", options: [["Curiosidad y rigor", "C"], ["Aprendizaje continuo y adaptabilidad", "T"], ["Resolución de problemas y liderazgo", "I"], ["Creatividad y comunicación", "A"], ["Pensamiento lógico y análisis", "M"]] },
    { question: "¿Qué impacto quieres generar?", options: [["Nuevos conocimientos para cuidar la vida", "C"], ["Acceso a soluciones tecnológicas útiles", "T"], ["Infraestructura y productos sostenibles", "I"], ["Nuevas perspectivas que movilicen personas", "A"], ["Decisiones más justas basadas en evidencia", "M"]] },
    { question: "Elige el entorno en el que te gustaría comenzar:", options: [["Laboratorio o centro de investigación", "C"], ["Startup o equipo de producto digital", "T"], ["Taller, planta o misión de campo", "I"], ["Estudio creativo o laboratorio de diseño", "A"], ["Equipo de analítica o estrategia", "M"]] },
  ],

  plans: {
    C: { role: "Exploradora científica", intro: "Tu curiosidad y rigor pueden convertir preguntas complejas en conocimiento que mejora vidas.", skills: ["Método científico", "Comunicación de hallazgos", "Investigación sostenible"], jobs: ["Asistente de investigación", "Analista de laboratorio", "Divulgadora científica"], mentor: "giovanna" },
    T: { role: "Creadora tecnológica", intro: "Aprendes construyendo y ves en la tecnología una herramienta para escalar soluciones.", skills: ["Fundamentos de programación", "IA aplicada", "Producto digital"], jobs: ["Desarrolladora junior", "Analista QA", "Especialista de soporte cloud"], mentor: "solangie" },
    I: { role: "Ingeniera de impacto", intro: "Tu mente sistémica conecta ideas, personas y recursos para resolver retos reales.", skills: ["Prototipado electrónico", "Gestión ágil", "Diseño sostenible"], jobs: ["Ingeniera junior", "Analista de proyectos", "Técnica de automatización"], mentor: "giovanna" },
    A: { role: "Diseñadora de futuros", intro: "Tu creatividad hace comprensible lo complejo y crea experiencias que movilizan.", skills: ["Diseño de experiencia", "Narrativa digital", "Innovación centrada en personas"], jobs: ["Diseñadora UX junior", "Creadora multimedia", "Facilitadora de innovación"], mentor: "patricia" },
    M: { role: "Estratega de datos", intro: "Tu pensamiento lógico descubre patrones y los convierte en decisiones con propósito.", skills: ["Análisis de datos", "Visualización", "Modelos predictivos"], jobs: ["Analista de datos junior", "Analista BI", "Asistente de investigación cuantitativa"], mentor: "juliana" },
  },

  community: {
    url: "https://women-in-tech.org/colombia/",
    label: "Women in Tech® Colombia",
  },
};
