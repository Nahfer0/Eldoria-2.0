// --- Variables y referencias al DOM ---
const historiaEl = document.getElementById("historia");
const opcionesEl = document.getElementById("opciones");
const introSection = document.getElementById("intro-section");
const aventuraSection = document.getElementById("aventura-section");
const nombreForm = document.getElementById("nombre-form");
const mensajeEl = document.getElementById("mensaje");
const reiniciarBtn = document.getElementById("reiniciar");

// --- Estado del jugador ---
let jugador = {
  nombre: "",
  escenaActual: "inicio",
  decisiones: []
};

// --- Definición de las escenas y opciones del juego ---
const escenas = {
  inicio: {
    texto: (nombre) => `
      En un tiempo olvidado, en el corazón del antiguo reino de Eldoria, el equilibrio del mundo pende de un hilo.
      Los cielos se tornan grises y los susurros de oscuridad crecen cada día.
      Tú, valiente ${nombre}, eres el último descendiente de los guardianes ancestrales, destinado a restaurar la paz.
      ¿Qué camino elegirás para comenzar tu aventura?
    `,
    opciones: [
      { texto: "Adentrarte en el Bosque Encantado por tu cuenta en busca de nuevos poderes", siguiente: "bosque" },
      { texto: "Buscar pistas en la Ciudadela", siguiente: "ciudad" }
    ]
  },
  bosque: {
    texto: `
      El Bosque Encantado te recibe con un manto de niebla espesa y árboles que susurran secretos milenarios.
      Mientras avanzas, una figura envuelta en túnicas emerje de entre los árboles.
      Es Eldrin, el viejo mago que custodia el saber prohibido.
      Él te ofrece un don, pero solo si estás dispuesto a afrontar su prueba.
      ¿Aceptas aprender magia o prefieres continuar tu camino sin ella?
    `,
    opciones: [
      { texto: "Aceptar la enseñanza del mago", siguiente: "magia" },
      { texto: "Rechazar y continuar mi camino", siguiente: "camino" }
    ]
  },
  magia: {
    texto: `
      Eldrin te guía a través de antiguos rituales y encantamientos.
      La magia comienza a fluir por tus venas, otorgándote poder y responsabilidad.
      Con tu nueva fuerza, el destino te presenta dos opciones cruciales:
      enfrentar al dragón que amenaza las aldeas o proteger a los habitantes con hechizos defensivos.
      ¿Qué eliges?
    `,
    opciones: [
      { texto: "Confrontar al dragón", siguiente: "dragon" },
      { texto: "Proteger al pueblo", siguiente: "protegerPueblo" }
    ]
  },
  camino: {
    texto: `
      Decides continuar sin la ayuda del mago.
      El sendero serpentea hasta un antiguo puente de piedra, ahora derruido y peligroso.
      El tiempo corre y el reino necesita que cruces para advertir de la amenaza inminente.
      ¿Intentarás reparar el puente o buscarás un camino alternativo, arriesgando más tiempo?
    `,
    opciones: [
      { texto: "Reparar el puente", siguiente: "repararPuente" },
      { texto: "Buscar un nuevo camino", siguiente: "buscarCamino" }
    ]
  },
  ciudad: {
    texto: `
      La Ciudadela bulle de actividad y conspiraciones.
      Frente al trono del rey, te ofrecen dos misiones vitales:
      recuperar una reliquia perdida que contiene el poder ancestral
      o investigar rumores oscuros que podrían revelar traiciones en el consejo.
      ¿Cuál misión aceptarás?
    `,
    opciones: [
      { texto: "Buscar la reliquia perdida", siguiente: "reliquia" },
      { texto: "Investigar las traiciones", siguiente: "traicion" }
    ]
  },
  reliquia: {
    texto: `
      La reliquia descansa en una cámara oculta bajo la fortaleza,
      protegida por un guardián ancestral con fuerza y magia.
      Puedes enfrentarlo en batalla o intentar razonar con él para obtener el artefacto.
      ¿Qué camino tomas?
    `,
    opciones: [
      { texto: "Enfrentar al guardián", siguiente: "lucharGuardián" },
      { texto: "Intentar negociar", siguiente: "negociarGuardián" }
    ]
  },
  traicion: {
    texto: `
      Tus pesquisas revelan que un consejero cercano al rey conspira para usurpar el trono.
      Decidirás si lo denunciarás inmediatamente o tratarás de convencerlo para que abandone sus oscuros planes y salve el reino de una guerra civil.
      ¿Qué decides hacer?
    `,
    opciones: [
      { texto: "Denunciar al traidor", siguiente: "denunciar" },
      { texto: "Intentar convencerlo", siguiente: "convencer" }
    ]
  },
  lucharGuardián: {
    texto: `
      La batalla es rápida, al no haberte preparado el guardián te derrota con facilidad.
      Sus golpes desgarran tu carne en cada impacto, logras escapar por los pelos,
      pero la vergüenza y el fracaso te persiguen y nunca logras recuperar tu espíritu.
      Finalmente falleces, anciano y solo en una cabaña en el bosque sin haber alcanzado tus objetivos.
    `,
    opciones: []
  },
  negociarGuardián: {
    texto: `
      Con palabras sabias y paciencia, logras convencer al guardián de tus buenas intenciones y que necesitas la reliquia para salvar a la ciudadela.
      La reliquia pasa a tus manos sin derramar sangre, con ella en tu poder nadie se atreverá a amenazar la seguridad del rey o la ciudadela.
      El rey, agradecido, te recompensa con honor y confianza para liderar los tiempos venideros.
    `,
    opciones: []
  },
  denunciar: {
    texto: `
      Alertas al rey y el consejero es apresado antes de poder ejecutar su traición.
      La paz reina nuevamente en Eldoria gracias a tu valentía y lealtad.
    `,
    opciones: []
  },
  convencer: {
    texto: `
      En qué pensabas!? El consejero es malvado y tu no estás preparado!
      Saca una daga de su morral y te apuñala en el estómago, no piensa dejar cabos sueltos.
      Te deja en el suelo helado, desangrándote lentamente hasta la hora de tu muerte.
      Cómo pudiste pensar que funcionaría??
    `,
    opciones: []
  },
  dragon: {
    texto: `
      El dragón escupe fuego y ruge con furia ancestral.
      Gracias a la magia aprendida, esquivas sus ataques y lanzas hechizos poderosos.
      Finalmente, vences a la bestia, y el reino te aclama como un héroe legendario.
    `,
    opciones: []
  },
  protegerPueblo: {
    texto: `
      Con tus hechizos, levantas escudos de luz que protegen las aldeas.
      La gente canta canciones en tu honor y se siente segura bajo tu guardia.
      Tu nombre es sinónimo de protección y esperanza.
    `,
    opciones: []
  },
  repararPuente: {
    texto: `
      Usas tu ingenio y fuerza para reconstruir el puente roto y decídes cruzarlo.
      En qué pensabas!? Jamás habías construído nada antes!!
      Tu puente improvizado se derrumba bajo tus pies y caes al río.
      Enredado entre las maderas podridas y las sogas que usaste para construírlo 
      no puedes nadar correctamente y finalmente mueres ahogado...
    `,
    opciones: []
  },
  buscarCamino: {
    texto: `
      Aventurándote por senderos desconocidos, acabas perdido en lo más profundo del bosque olvidado.
      Vagas por sus caminos encantados por días hasta que tu cuerpo se rinde y mueres deshidratado.
      En que pensabas!? claramente no estabas preparado para esta aventura...
    `,
    opciones: []
  }
};

// --- Funciones ---

/**
 * Guarda el estado actual del jugador en localStorage.
 */
function guardarEstado() {
  localStorage.setItem("jugador", JSON.stringify(jugador));
}

/**
 * Carga el estado del jugador desde localStorage.
 * @returns {boolean} true si se cargó un estado, false si no hay guardado.
 */
function cargarEstado() {
  const estadoGuardado = localStorage.getItem("jugador");
  if (estadoGuardado) {
    jugador = JSON.parse(estadoGuardado);
    return true;
  }
  return false;
}

/**
 * Muestra una escena determinada, actualiza el texto y las opciones.
 * @param {string} escenaId - El ID de la escena a mostrar.
 */
function mostrarEscena(escenaId) {
  const escena = escenas[escenaId];
  jugador.escenaActual = escenaId;

  // Mostrar el texto de la escena (puede ser función o string)
  const textoEscena = (typeof escena.texto === "function")
    ? escena.texto(jugador.nombre)
    : escena.texto;

  historiaEl.textContent = textoEscena.trim();

  // Limpiar opciones anteriores
  opcionesEl.innerHTML = "";

  if (escena.opciones.length === 0) {
    // Si no hay opciones, es el fin del juego
    opcionesEl.innerHTML = "<p><em>Fin de la aventura.</em></p>";
    reiniciarBtn.classList.remove("hidden");
  } else {
    reiniciarBtn.classList.add("hidden");
    // Crear botones para cada opción
    escena.opciones.forEach(opcion => {
      const btn = document.createElement("button");
      btn.textContent = opcion.texto;
      btn.addEventListener("click", () => {
        jugador.decisiones.push({ escena: escenaId, opcion: opcion.texto });
        mostrarEscena(opcion.siguiente);
        guardarEstado();
  actualizarProgreso();
      });
      opcionesEl.appendChild(btn);
    });
  }
  guardarEstado();
  actualizarProgreso();
}

/**
 * Comienza el juego inicializando el estado del jugador y mostrando la primera escena.
 * @param {string} nombre - Nombre ingresado por el jugador.
 */
function comenzarJuego(nombre) {
  jugador.nombre = nombre;
  jugador.escenaActual = "inicio";
  jugador.decisiones = [];
  guardarEstado();
  actualizarProgreso();
  renderizarJuego();
}

/**
 * Controla la visibilidad de las secciones según si el jugador ya empezó o no.
 */
function renderizarJuego() {
  if (!jugador.nombre) {
    // Mostrar formulario para ingresar nombre
    introSection.classList.remove("hidden");
    aventuraSection.classList.add("hidden");
    mensajeEl.textContent = "";
  } else {
    // Mostrar juego
    introSection.classList.add("hidden");
    aventuraSection.classList.remove("hidden");
    mensajeEl.textContent = `¡Bienvenido, ${jugador.nombre}!`;
    mostrarEscena(jugador.escenaActual);
  }
}

// --- Event Listeners ---

// Envío del formulario para comenzar el juego
nombreForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombreInput = document.getElementById("nombre");
  const nombre = nombreInput.value.trim();
  if (nombre.length >= 2) {
    comenzarJuego(nombre);
  }
});

// Botón para reiniciar el juego
reiniciarBtn.addEventListener("click", () => {
  localStorage.removeItem("jugador");
  jugador = { nombre: "", escenaActual: "inicio", decisiones: [] };
  renderizarJuego();
});

// Al cargar la página, intentamos recuperar el estado guardado
window.addEventListener("load", () => {
  if (!cargarEstado()) {
    renderizarJuego();
  } else {
    renderizarJuego();
  }
});


function actualizarProgreso() {
  const barra = document.getElementById("barra-progreso");
  if (!barra) return;

  // Si la escena actual es final (no tiene opciones), mostrar 100%
  const escenaActual = escenas[jugador.escenaActual];
  const esFinal = escenaActual && Array.isArray(escenaActual.opciones) && escenaActual.opciones.length === 0;

  if (esFinal) {
    barra.value = 100;
    return;
  }

  // Cálculo por defecto: decisiones tomadas respecto al número de escenas 'jugables' (con opciones)
  const escenasJugables = Object.values(escenas).filter(e => Array.isArray(e.opciones) && e.opciones.length > 0).length;
  const decisionesTomadas = jugador.decisiones.length;

  const progreso = escenasJugables > 0 ? Math.min(100, (decisionesTomadas / escenasJugables) * 100) : 0;
  barra.value = progreso;
}

