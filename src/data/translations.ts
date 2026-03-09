export type Lang = 'tr' | 'en' | 'es';

type Translations = Record<string, Record<Lang, string>>;

export const t: Translations = {
  // === MAIN MENU ===
  title1: { tr: "Bu Bayrak", en: "Which Flag", es: "¿De Qué País" },
  title2: { tr: "Hangi Ülke?", en: "Which Country?", es: "Es Esta Bandera?" },
  menuSubtitle: { tr: "3 can, soru başına", en: "3 lives, per question", es: "3 vidas, por pregunta" },
  menuSubtitleSuffix: { tr: "saniye!", en: "seconds!", es: "segundos!" },
  play: { tr: "Oyna", en: "Play", es: "Jugar" },
  playDesc: { tr: "Hemen oyuna başla!", en: "Start the game now!", es: "¡Empieza el juego ahora!" },
  selectContinent: { tr: "Kıta Seç", en: "Select Continent", es: "Elegir Continente" },
  selectContinentNow: { tr: "Şu an:", en: "Current:", es: "Actual:" },
  difficultyLevel: { tr: "Zorluk Seviyesi", en: "Difficulty Level", es: "Nivel de Dificultad" },
  difficultyNow: { tr: "Şu an:", en: "Current:", es: "Actual:" },
  highScore: { tr: "En Yüksek Skor", en: "High Score", es: "Puntuación Más Alta" },
  language: { tr: "Dil", en: "Language", es: "Idioma" },
  languageDesc: { tr: "Dili değiştir", en: "Change language", es: "Cambiar idioma" },
  footer: { tr: "ülke • 7 kıta • Sonsuz eğlence", en: "countries • 7 continents • Endless fun", es: "países • 7 continentes • Diversión sin fin" },

  // === GAME MODE ===
  gameMode: { tr: "Oyun Modu", en: "Game Mode", es: "Modo de Juego" },
  gameModeDesc: { tr: "Modu değiştir", en: "Change mode", es: "Cambiar modo" },
  selectMode: { tr: "Mod Seç", en: "Select Mode", es: "Elegir Modo" },
  selectModeDesc: { tr: "Nasıl oynamak istersin?", en: "How do you want to play?", es: "¿Cómo quieres jugar?" },
  flagMode: { tr: "Bayrak Modu", en: "Flag Mode", es: "Modo Bandera" },
  flagModeDesc: { tr: "Bayrağı gör, ülkeyi tahmin et", en: "See the flag, guess the country", es: "Ve la bandera, adivina el país" },
  capitalMode: { tr: "Başkent Modu", en: "Capital Mode", es: "Modo Capital" },
  capitalModeDesc: { tr: "Bayrağı gör, başkenti tahmin et", en: "See the flag, guess the capital", es: "Ve la bandera, adivina la capital" },
  currentMode: { tr: "Şu an:", en: "Current:", es: "Actual:" },

  // === LANGUAGE PANEL ===
  selectLanguage: { tr: "Dil Seçin", en: "Select Language", es: "Seleccionar Idioma" },
  selectLanguageDesc: { tr: "Oyunu hangi dilde oynamak istersiniz?", en: "Which language do you want to play in?", es: "¿En qué idioma quieres jugar?" },
  langTr: { tr: "Türkçe", en: "Turkish", es: "Turco" },
  langEn: { tr: "İngilizce", en: "English", es: "Inglés" },
  langEs: { tr: "İspanyolca", en: "Spanish", es: "Español" },

  // === CONTINENT SCREEN ===
  back: { tr: "← Geri", en: "← Back", es: "← Volver" },
  selectContinentTitle: { tr: "Kıta Seç", en: "Select Continent", es: "Elegir Continente" },
  selectContinentDesc: { tr: "Hangi kıtadan sorular gelsin?", en: "Which continent should questions come from?", es: "¿De qué continente deben venir las preguntas?" },
  countryUnit: { tr: "ülke", en: "countries", es: "países" },

  // === DIFFICULTY SCREEN ===
  difficultyTitle: { tr: "Zorluk Seviyesi", en: "Difficulty Level", es: "Nivel de Dificultad" },
  difficultyDesc: { tr: "Soru başına süre değişir", en: "Time per question varies", es: "El tiempo por pregunta varía" },

  // === GAME SCREEN ===
  questionLabel: { tr: "Soru", en: "Q", es: "P" },
  questionText: { tr: "Bu bayrak hangi ülkeye ait?", en: "Which country does this flag belong to?", es: "¿A qué país pertenece esta bandera?" },
  questionTextCapital: { tr: "Bu bayrağın başkenti nedir?", en: "What is the capital of this flag?", es: "¿Cuál es la capital de esta bandera?" },
  timeUp: { tr: "⏰ Süre Doldu!", en: "⏰ Time's Up!", es: "⏰ ¡Se Acabó el Tiempo!" },
  correctAnswer: { tr: "Doğru cevap:", en: "Correct answer:", es: "Respuesta correcta:" },
  exit: { tr: "✕ Çıkış", en: "✕ Exit", es: "✕ Salir" },

  // === RESULT SCREEN ===
  newRecord: { tr: "🏆 YENİ REKOR! 🏆", en: "🏆 NEW RECORD! 🏆", es: "🏆 ¡NUEVO RÉCORD! 🏆" },
  rankS: { tr: "Efsane!", en: "Legendary!", es: "¡Legendario!" },
  rankA: { tr: "Muhteşem!", en: "Amazing!", es: "¡Increíble!" },
  rankB: { tr: "Harika!", en: "Great!", es: "¡Genial!" },
  rankC: { tr: "İyi!", en: "Good!", es: "¡Bien!" },
  rankD: { tr: "Fena Değil", en: "Not Bad", es: "No Está Mal" },
  rankF: { tr: "Tekrar Dene!", en: "Try Again!", es: "¡Inténtalo de Nuevo!" },
  totalScore: { tr: "TOPLAM PUAN", en: "TOTAL SCORE", es: "PUNTUACIÓN TOTAL" },
  correctLabel: { tr: "DOĞRU", en: "CORRECT", es: "CORRECTAS" },
  wrongLabel: { tr: "YANLIŞ", en: "WRONG", es: "INCORRECTAS" },
  totalLabel: { tr: "TOPLAM", en: "TOTAL", es: "TOTAL" },
  accuracyRate: { tr: "Başarı Oranı", en: "Accuracy Rate", es: "Tasa de Acierto" },
  livesLabel: { tr: "CANLAR", en: "LIVES", es: "VIDAS" },
  allLivesLost: { tr: "Tüm canlar bitti!", en: "All lives lost!", es: "¡Todas las vidas perdidas!" },
  livesRemaining: { tr: "can kaldı", en: "lives left", es: "vidas restantes" },
  highScoreLabel: { tr: "EN YÜKSEK SKOR", en: "HIGH SCORE", es: "PUNTUACIÓN MÁS ALTA" },
  newRecordShort: { tr: "🔥 Yeni rekor!", en: "🔥 New record!", es: "🔥 ¡Nuevo récord!" },
  canBreak: { tr: "Kırabilirsin!", en: "You can break it!", es: "¡Puedes superarlo!" },
  playAgain: { tr: "🔄 Tekrar Oyna", en: "🔄 Play Again", es: "🔄 Jugar de Nuevo" },
  mainMenu: { tr: "🏠 Ana Menü", en: "🏠 Main Menu", es: "🏠 Menú Principal" },
  gameOver: { tr: "Oyun Bitti!", en: "Game Over!", es: "¡Fin del Juego!" },
  congratulations: { tr: "Tebrikler!", en: "Congratulations!", es: "¡Felicidades!" },
  yourResult: { tr: "Sonucunuz", en: "Your Result", es: "Tu Resultado" },
  modeLabel: { tr: "MOD", en: "MODE", es: "MODO" },

  // === CONTINENT NAMES ===
  "Tümü": { tr: "Tümü", en: "All", es: "Todos" },
  "Avrupa": { tr: "Avrupa", en: "Europe", es: "Europa" },
  "Asya": { tr: "Asya", en: "Asia", es: "Asia" },
  "Afrika": { tr: "Afrika", en: "Africa", es: "África" },
  "Kuzey Amerika": { tr: "Kuzey Amerika", en: "North America", es: "América del Norte" },
  "Güney Amerika": { tr: "Güney Amerika", en: "South America", es: "América del Sur" },
  "Okyanusya": { tr: "Okyanusya", en: "Oceania", es: "Oceanía" },
};

export function tr(key: string, lang: Lang): string {
  return t[key]?.[lang] || key;
}
