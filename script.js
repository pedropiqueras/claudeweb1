// =============================================
// FlipEnglish — Lógica principal
// =============================================

// --- 100 palabras con categoría ---
const allWords = [
  // Saludos y frases comunes
  { en: "Hello",           es: "Hola",            cat: "saludos" },
  { en: "Goodbye",         es: "Adiós",            cat: "saludos" },
  { en: "Please",          es: "Por favor",        cat: "saludos" },
  { en: "Thank you",       es: "Gracias",          cat: "saludos" },
  { en: "Sorry",           es: "Lo siento",        cat: "saludos" },
  { en: "Yes",             es: "Sí",               cat: "saludos" },
  { en: "No",              es: "No",               cat: "saludos" },
  { en: "Good morning",    es: "Buenos días",      cat: "saludos" },
  { en: "Good night",      es: "Buenas noches",    cat: "saludos" },
  { en: "How are you?",    es: "¿Cómo estás?",     cat: "saludos" },

  // Números
  { en: "One",             es: "Uno",              cat: "numeros" },
  { en: "Two",             es: "Dos",              cat: "numeros" },
  { en: "Three",           es: "Tres",             cat: "numeros" },
  { en: "Four",            es: "Cuatro",           cat: "numeros" },
  { en: "Five",            es: "Cinco",            cat: "numeros" },
  { en: "Six",             es: "Seis",             cat: "numeros" },
  { en: "Seven",           es: "Siete",            cat: "numeros" },
  { en: "Eight",           es: "Ocho",             cat: "numeros" },
  { en: "Nine",            es: "Nueve",            cat: "numeros" },
  { en: "Ten",             es: "Diez",             cat: "numeros" },

  // Colores
  { en: "Red",             es: "Rojo",             cat: "colores" },
  { en: "Blue",            es: "Azul",             cat: "colores" },
  { en: "Green",           es: "Verde",            cat: "colores" },
  { en: "Yellow",          es: "Amarillo",         cat: "colores" },
  { en: "Black",           es: "Negro",            cat: "colores" },
  { en: "White",           es: "Blanco",           cat: "colores" },
  { en: "Orange",          es: "Naranja",          cat: "colores" },
  { en: "Pink",            es: "Rosa",             cat: "colores" },
  { en: "Purple",          es: "Morado",           cat: "colores" },
  { en: "Brown",           es: "Marrón",           cat: "colores" },

  // Animales
  { en: "Dog",             es: "Perro",            cat: "animales" },
  { en: "Cat",             es: "Gato",             cat: "animales" },
  { en: "Bird",            es: "Pájaro",           cat: "animales" },
  { en: "Fish",            es: "Pez",              cat: "animales" },
  { en: "Horse",           es: "Caballo",          cat: "animales" },
  { en: "Cow",             es: "Vaca",             cat: "animales" },
  { en: "Lion",            es: "León",             cat: "animales" },
  { en: "Elephant",        es: "Elefante",         cat: "animales" },
  { en: "Rabbit",          es: "Conejo",           cat: "animales" },
  { en: "Bear",            es: "Oso",              cat: "animales" },

  // Familia
  { en: "Mother",          es: "Madre",            cat: "familia" },
  { en: "Father",          es: "Padre",            cat: "familia" },
  { en: "Brother",         es: "Hermano",          cat: "familia" },
  { en: "Sister",          es: "Hermana",          cat: "familia" },
  { en: "Son",             es: "Hijo",             cat: "familia" },
  { en: "Daughter",        es: "Hija",             cat: "familia" },
  { en: "Friend",          es: "Amigo/a",          cat: "familia" },
  { en: "Baby",            es: "Bebé",             cat: "familia" },
  { en: "Grandfather",     es: "Abuelo",           cat: "familia" },
  { en: "Grandmother",     es: "Abuela",           cat: "familia" },

  // Comida
  { en: "Water",           es: "Agua",             cat: "comida" },
  { en: "Bread",           es: "Pan",              cat: "comida" },
  { en: "Milk",            es: "Leche",            cat: "comida" },
  { en: "Apple",           es: "Manzana",          cat: "comida" },
  { en: "Banana",          es: "Plátano",          cat: "comida" },
  { en: "Rice",            es: "Arroz",            cat: "comida" },
  { en: "Egg",             es: "Huevo",            cat: "comida" },
  { en: "Cheese",          es: "Queso",            cat: "comida" },
  { en: "Chicken",         es: "Pollo",            cat: "comida" },
  { en: "Coffee",          es: "Café",             cat: "comida" },

  // Casa y objetos
  { en: "House",           es: "Casa",             cat: "casa" },
  { en: "Door",            es: "Puerta",           cat: "casa" },
  { en: "Window",          es: "Ventana",          cat: "casa" },
  { en: "Chair",           es: "Silla",            cat: "casa" },
  { en: "Table",           es: "Mesa",             cat: "casa" },
  { en: "Bed",             es: "Cama",             cat: "casa" },
  { en: "Book",            es: "Libro",            cat: "casa" },
  { en: "Phone",           es: "Teléfono",         cat: "casa" },
  { en: "Car",             es: "Coche",            cat: "casa" },
  { en: "Key",             es: "Llave",            cat: "casa" },

  // Cuerpo humano
  { en: "Eye",             es: "Ojo",              cat: "cuerpo" },
  { en: "Ear",             es: "Oreja",            cat: "cuerpo" },
  { en: "Nose",            es: "Nariz",            cat: "cuerpo" },
  { en: "Mouth",           es: "Boca",             cat: "cuerpo" },
  { en: "Hand",            es: "Mano",             cat: "cuerpo" },
  { en: "Foot",            es: "Pie",              cat: "cuerpo" },
  { en: "Head",            es: "Cabeza",           cat: "cuerpo" },
  { en: "Hair",            es: "Cabello",          cat: "cuerpo" },
  { en: "Arm",             es: "Brazo",            cat: "cuerpo" },
  { en: "Leg",             es: "Pierna",           cat: "cuerpo" },

  // Verbos básicos
  { en: "To eat",          es: "Comer",            cat: "verbos" },
  { en: "To drink",        es: "Beber",            cat: "verbos" },
  { en: "To sleep",        es: "Dormir",           cat: "verbos" },
  { en: "To run",          es: "Correr",           cat: "verbos" },
  { en: "To walk",         es: "Caminar",          cat: "verbos" },
  { en: "To read",         es: "Leer",             cat: "verbos" },
  { en: "To write",        es: "Escribir",         cat: "verbos" },
  { en: "To speak",        es: "Hablar",           cat: "verbos" },
  { en: "To listen",       es: "Escuchar",         cat: "verbos" },
  { en: "To learn",        es: "Aprender",         cat: "verbos" },

  // Lugares
  { en: "School",          es: "Escuela",          cat: "lugares" },
  { en: "Hospital",        es: "Hospital",         cat: "lugares" },
  { en: "Market",          es: "Mercado",          cat: "lugares" },
  { en: "Park",            es: "Parque",           cat: "lugares" },
  { en: "Street",          es: "Calle",            cat: "lugares" },
  { en: "City",            es: "Ciudad",           cat: "lugares" },
  { en: "Beach",           es: "Playa",            cat: "lugares" },
  { en: "Mountain",        es: "Montaña",          cat: "lugares" },
  { en: "Airport",         es: "Aeropuerto",       cat: "lugares" },
  { en: "Hotel",           es: "Hotel",            cat: "lugares" },
];

// --- Definición de categorías ---
const CATEGORIES = [
  { id: "todas",    label: "Todas",        emoji: "📚" },
  { id: "saludos",  label: "Saludos",      emoji: "👋" },
  { id: "numeros",  label: "Números",      emoji: "🔢" },
  { id: "colores",  label: "Colores",      emoji: "🎨" },
  { id: "animales", label: "Animales",     emoji: "🐾" },
  { id: "familia",  label: "Familia",      emoji: "👪" },
  { id: "comida",   label: "Comida",       emoji: "🍎" },
  { id: "casa",     label: "Casa",         emoji: "🏠" },
  { id: "cuerpo",   label: "Cuerpo",       emoji: "💪" },
  { id: "verbos",   label: "Verbos",       emoji: "⚡" },
  { id: "lugares",  label: "Lugares",      emoji: "📍" },
];

// --- Claves de localStorage ---
const KEY_PROGRESS = "fe_progress";
const KEY_SESSIONS = "fe_sessions";
const KEY_WRONG    = "fe_wrong_last";

// --- Estado global ---
let state = {
  selectedCategory : "todas",
  shuffleEnabled   : false,
  currentDeck      : [],
  currentIndex     : 0,
  correctCount     : 0,
  wrongCount       : 0,
  wrongWords       : [],   // palabras falladas en la sesión actual
  isRepasoMode     : false,
};

// =============================================
// INICIALIZACIÓN
// =============================================
function init() {
  renderCategories();
  loadSavedProgress();
  updateRepasoButton();
}

// =============================================
// PANTALLA DE INICIO
// =============================================

// Genera los botones de categoría dinámicamente
function renderCategories() {
  const grid = document.getElementById("category-grid");
  grid.innerHTML = "";

  CATEGORIES.forEach(cat => {
    const count = cat.id === "todas"
      ? allWords.length
      : allWords.filter(w => w.cat === cat.id).length;

    const btn = document.createElement("button");
    btn.className = "cat-btn" + (state.selectedCategory === cat.id ? " active" : "");
    btn.dataset.cat = cat.id;
    btn.innerHTML = `
      <span class="cat-emoji">${cat.emoji}</span>
      <span class="cat-name">${cat.label}</span>
      <span class="cat-count">${count}</span>
    `;
    btn.onclick = () => selectCategory(cat.id);
    grid.appendChild(btn);
  });
}

// Cambia la categoría seleccionada
function selectCategory(catId) {
  state.selectedCategory = catId;
  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === catId);
  });
}

// Activa o desactiva el modo barajar
function toggleShuffle() {
  state.shuffleEnabled = !state.shuffleEnabled;
  document.getElementById("toggle-shuffle").classList.toggle("on", state.shuffleEnabled);
}

// Actualiza el botón de repaso según si hay errores guardados
function updateRepasoButton() {
  const wrongLast = getWrongLastSession();
  const btn       = document.getElementById("btn-repaso");
  const badge     = document.getElementById("repaso-count");

  if (wrongLast.length > 0) {
    btn.disabled        = false;
    badge.textContent   = wrongLast.length + " palabras";
    badge.style.display = "inline";
  } else {
    btn.disabled        = true;
    badge.textContent   = "sin errores guardados";
    badge.style.display = "inline";
  }
}

// =============================================
// INICIO DE SESIÓN
// =============================================

// Inicia un mazo normal (por categoría, con o sin barajar)
function startDeck() {
  let deck = state.selectedCategory === "todas"
    ? [...allWords]
    : allWords.filter(w => w.cat === state.selectedCategory);

  if (state.shuffleEnabled) deck = shuffle(deck);

  state.currentDeck    = deck;
  state.currentIndex   = 0;
  state.correctCount   = 0;
  state.wrongCount     = 0;
  state.wrongWords     = [];
  state.isRepasoMode   = false;

  const catInfo = CATEGORIES.find(c => c.id === state.selectedCategory);
  const label   = catInfo ? catInfo.emoji + " " + catInfo.label : "Todas";
  document.getElementById("game-mode-label").textContent =
    label + (state.shuffleEnabled ? "  ·  🔀 Aleatorio" : "");

  showScreen("screen-game");
  showCard();
}

// Inicia el modo repaso (solo palabras falladas en la última sesión)
function startRepaso() {
  const wrongLast = getWrongLastSession();
  if (wrongLast.length === 0) return;

  let deck = [...wrongLast];
  if (state.shuffleEnabled) deck = shuffle(deck);

  state.currentDeck    = deck;
  state.currentIndex   = 0;
  state.correctCount   = 0;
  state.wrongCount     = 0;
  state.wrongWords     = [];
  state.isRepasoMode   = true;

  document.getElementById("game-mode-label").textContent = "📋 Modo repaso";

  showScreen("screen-game");
  showCard();
}

// Inicia el repaso desde la pantalla de resumen
function startRepasoFromSummary() {
  updateRepasoButton();
  startRepaso();
}

// =============================================
// LÓGICA DEL JUEGO
// =============================================

// Muestra la tarjeta en la posición actual
function showCard() {
  if (state.currentIndex >= state.currentDeck.length) {
    showSummary();
    return;
  }

  const word      = state.currentDeck[state.currentIndex];
  const card      = document.getElementById("card");
  const btns      = document.getElementById("answer-buttons");

  // Restablecer al estado sin voltear
  card.classList.remove("flipped");
  btns.classList.remove("visible");

  // Actualizar el texto con un pequeño retraso para que la animación de vuelta termine
  setTimeout(() => {
    document.getElementById("word-en").textContent = word.en;
    document.getElementById("word-es").textContent = word.es;
  }, 150);

  updateProgressUI();
  saveProgress();
}

// Voltear la tarjeta al hacer clic
document.getElementById("card").addEventListener("click", () => {
  const card = document.getElementById("card");
  const btns = document.getElementById("answer-buttons");

  if (!card.classList.contains("flipped")) {
    card.classList.add("flipped");
    setTimeout(() => btns.classList.add("visible"), 400);
  }
});

// Registrar la respuesta del usuario
function answer(knew) {
  if (knew) {
    state.correctCount++;
  } else {
    state.wrongCount++;
    state.wrongWords.push(state.currentDeck[state.currentIndex]);
  }
  state.currentIndex++;
  showCard();
}

// Actualizar la barra de progreso y contadores
function updateProgressUI() {
  const total = state.currentDeck.length;
  const done  = state.currentIndex;
  const pct   = total > 0 ? (done / total) * 100 : 0;

  document.getElementById("progress-bar").style.width  = pct + "%";
  document.getElementById("progress-text").textContent = `Tarjeta ${done + 1} de ${total}`;
  document.getElementById("score-text").textContent    = `✅ ${state.correctCount}   ❌ ${state.wrongCount}`;
}

// =============================================
// RESUMEN
// =============================================
function showSummary() {
  const total = state.currentDeck.length;
  const pct   = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;

  const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "💪" : "📚";
  const msg   = pct >= 80
    ? "Excelente trabajo. Sigue practicando para consolidarlo."
    : pct >= 50
    ? "Buen avance. Un poco más de práctica y lo dominas."
    : "No te rindas. La práctica constante es la clave.";

  document.getElementById("summary-title").textContent = emoji + " Sesión completada";
  document.getElementById("summary-text").innerHTML =
    `Acertaste <strong>${state.correctCount}</strong> de <strong>${total}</strong> palabras — <strong>${pct}%</strong><br>
     <span class="summary-msg">${msg}</span>`;

  // Mostrar botón de repaso solo si hay errores
  const repasoBtn = document.getElementById("btn-summary-repaso");
  if (state.wrongWords.length > 0) {
    repasoBtn.style.display = "block";
    repasoBtn.textContent   = `📋 Repasar ${state.wrongWords.length} errores`;
  } else {
    repasoBtn.style.display = "none";
  }

  // Guardar sesión y lista de errores para próximo repaso
  saveSession(total, state.correctCount, state.wrongCount);
  saveWrongLastSession(state.wrongWords);
  clearProgress();

  showScreen("screen-summary");
}

// Volver a la pantalla de inicio
function goHome() {
  clearProgress();
  renderCategories();
  updateRepasoButton();
  showScreen("screen-home");
}

// =============================================
// ESTADÍSTICAS
// =============================================
function renderStats() {
  const sessions = getSessions();
  const content  = document.getElementById("stats-content");

  if (sessions.length === 0) {
    content.innerHTML = '<p class="stats-empty">Aún no hay sesiones completadas.<br>¡Empieza a practicar!</p>';
    return;
  }

  const totalSessions = sessions.length;
  const totalWords    = sessions.reduce((a, s) => a + s.total, 0);
  const totalCorrect  = sessions.reduce((a, s) => a + s.correct, 0);
  const overallPct    = Math.round((totalCorrect / totalWords) * 100);

  let html = `
    <div class="stats-summary">
      <div class="stat-box">
        <span class="stat-num">${totalSessions}</span>
        <span class="stat-label">Sesiones</span>
      </div>
      <div class="stat-box">
        <span class="stat-num">${totalWords}</span>
        <span class="stat-label">Tarjetas</span>
      </div>
      <div class="stat-box">
        <span class="stat-num">${overallPct}%</span>
        <span class="stat-label">Precisión</span>
      </div>
    </div>
    <div class="section-title" style="margin-top:20px">Historial reciente</div>
    <div class="sessions-list">
  `;

  // Mostrar las últimas 10 sesiones, las más recientes primero
  sessions.slice().reverse().slice(0, 10).forEach(s => {
    const pct   = Math.round((s.correct / s.total) * 100);
    const color = pct >= 80 ? "#1e7e4e" : pct >= 50 ? "#3a7bd5" : "#c0392b";
    html += `
      <div class="session-row">
        <div class="session-info">
          <span class="session-cat">${s.category}</span>
          <span class="session-date">${s.date}</span>
        </div>
        <div class="session-score" style="color:${color}">
          ${s.correct}/${s.total} &nbsp;(${pct}%)
        </div>
      </div>
    `;
  });

  html += `</div>
    <button class="btn-link danger-link" onclick="clearStats()">Borrar historial</button>
  `;

  content.innerHTML = html;
}

// =============================================
// NAVEGACIÓN ENTRE PANTALLAS
// =============================================
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");

  if (screenId === "screen-stats") renderStats();
}

// =============================================
// UTILIDADES
// =============================================

// Mezcla un array aleatoriamente (algoritmo Fisher-Yates)
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// =============================================
// PERSISTENCIA (localStorage)
// =============================================

function saveProgress() {
  localStorage.setItem(KEY_PROGRESS, JSON.stringify({
    selectedCategory : state.selectedCategory,
    shuffleEnabled   : state.shuffleEnabled,
    currentDeck      : state.currentDeck,
    currentIndex     : state.currentIndex,
    correctCount     : state.correctCount,
    wrongCount       : state.wrongCount,
    wrongWords       : state.wrongWords,
    isRepasoMode     : state.isRepasoMode,
  }));
}

function loadSavedProgress() {
  const saved = localStorage.getItem(KEY_PROGRESS);
  if (!saved) return;

  try {
    const data = JSON.parse(saved);
    state.selectedCategory = data.selectedCategory || "todas";
    state.shuffleEnabled   = data.shuffleEnabled   || false;
    state.currentDeck      = data.currentDeck      || [];
    state.currentIndex     = data.currentIndex     || 0;
    state.correctCount     = data.correctCount     || 0;
    state.wrongCount       = data.wrongCount       || 0;
    state.wrongWords       = data.wrongWords       || [];
    state.isRepasoMode     = data.isRepasoMode     || false;

    // Sincronizar el toggle de barajar con el estado guardado
    document.getElementById("toggle-shuffle").classList.toggle("on", state.shuffleEnabled);

    // Si había una sesión en curso, reanudarla automáticamente
    if (state.currentDeck.length > 0 && state.currentIndex < state.currentDeck.length) {
      const label = state.isRepasoMode ? "📋 Modo repaso" : state.selectedCategory;
      document.getElementById("game-mode-label").textContent = label;
      showScreen("screen-game");
      showCard();
    }
  } catch (e) {
    // Si el dato es inválido, ignorarlo
    localStorage.removeItem(KEY_PROGRESS);
  }
}

function clearProgress() {
  localStorage.removeItem(KEY_PROGRESS);
}

function getSessions() {
  try {
    return JSON.parse(localStorage.getItem(KEY_SESSIONS)) || [];
  } catch (e) { return []; }
}

function saveSession(total, correct, wrong) {
  const sessions = getSessions();
  const catInfo  = CATEGORIES.find(c => c.id === state.selectedCategory);
  const catLabel = state.isRepasoMode
    ? "📋 Repaso"
    : (catInfo ? catInfo.emoji + " " + catInfo.label : state.selectedCategory);

  sessions.push({
    date     : new Date().toLocaleDateString("es-ES"),
    category : catLabel,
    total,
    correct,
    wrong,
  });
  localStorage.setItem(KEY_SESSIONS, JSON.stringify(sessions));
}

function getWrongLastSession() {
  try {
    return JSON.parse(localStorage.getItem(KEY_WRONG)) || [];
  } catch (e) { return []; }
}

function saveWrongLastSession(words) {
  localStorage.setItem(KEY_WRONG, JSON.stringify(words));
}

function clearStats() {
  if (confirm("¿Seguro que quieres borrar todo el historial de sesiones?")) {
    localStorage.removeItem(KEY_SESSIONS);
    renderStats();
  }
}

// =============================================
// ARRANCAR LA APP
// =============================================
init();
