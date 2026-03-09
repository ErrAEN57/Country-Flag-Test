import { useState, useEffect, useCallback, useRef } from 'react';
import {
  countries,
  continents,
  difficulties,
  getFlagUrl,
  getFilteredCountries,
  getCountryName,
  getCapitalName,
  type Country,
  type Lang,
  type GameMode,
} from './data/countries';
import { tr } from './data/translations';

type Screen = 'menu' | 'continent' | 'difficulty' | 'language' | 'mode' | 'game' | 'result';

const MAX_LIVES = 3;

interface GameState {
  score: number;
  correct: number;
  wrong: number;
  lives: number;
  questionTimer: number;
  currentCountry: Country | null;
  options: Country[];
  answered: boolean;
  selectedAnswer: string | null;
  questionCount: number;
  timedOut: boolean;
}

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const difficultyNames: Record<number, Record<Lang, string>> = {
  0: { tr: "Kolay", en: "Easy", es: "Fácil" },
  1: { tr: "Orta", en: "Medium", es: "Medio" },
  2: { tr: "Zor", en: "Hard", es: "Difícil" },
  3: { tr: "Uzman", en: "Expert", es: "Experto" },
};

const difficultyDescs: Record<number, Record<Lang, string>> = {
  0: { tr: "Popüler ülkeler • 15 saniye", en: "Popular countries • 15 seconds", es: "Países populares • 15 segundos" },
  1: { tr: "Karma ülkeler • 10 saniye", en: "Mixed countries • 10 seconds", es: "Países mixtos • 10 segundos" },
  2: { tr: "Tüm ülkeler • 7 saniye", en: "All countries • 7 seconds", es: "Todos los países • 7 segundos" },
  3: { tr: "Her şey karışık • 5 saniye", en: "Everything mixed • 5 seconds", es: "Todo mezclado • 5 segundos" },
};

const continentNameMap: Record<string, Record<Lang, string>> = {
  "Tümü": { tr: "Tümü", en: "All", es: "Todos" },
  "Avrupa": { tr: "Avrupa", en: "Europe", es: "Europa" },
  "Asya": { tr: "Asya", en: "Asia", es: "Asia" },
  "Afrika": { tr: "Afrika", en: "Africa", es: "África" },
  "Kuzey Amerika": { tr: "Kuzey Amerika", en: "North America", es: "América del Norte" },
  "Güney Amerika": { tr: "Güney Amerika", en: "South America", es: "América del Sur" },
  "Okyanusya": { tr: "Okyanusya", en: "Oceania", es: "Oceanía" },
};

const langOptions = [
  { code: 'tr' as Lang, flag: '🇹🇷', emoji: '🇹🇷', color: 'from-red-500 to-rose-600' },
  { code: 'en' as Lang, flag: '🇬🇧', emoji: '🇬🇧', color: 'from-blue-500 to-indigo-600' },
  { code: 'es' as Lang, flag: '🇪🇸', emoji: '🇪🇸', color: 'from-yellow-500 to-orange-500' },
];

const modeNames: Record<GameMode, Record<Lang, string>> = {
  flag: { tr: "Bayrak Modu", en: "Flag Mode", es: "Modo Bandera" },
  capital: { tr: "Başkent Modu", en: "Capital Mode", es: "Modo Capital" },
};

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem('flagQuizLang') as Lang) || 'tr';
  });
  const [gameMode, setGameMode] = useState<GameMode>(() => {
    return (localStorage.getItem('flagQuizMode') as GameMode) || 'flag';
  });
  const [screen, setScreen] = useState<Screen>('menu');
  const [selectedContinent, setSelectedContinent] = useState('Tümü');
  const [selectedDifficulty, setSelectedDifficulty] = useState(1);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('flagQuizHighScore') || '0');
  });
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [scoreAnim, setScoreAnim] = useState<{ value: number; key: number } | null>(null);
  const [flagLoaded, setFlagLoaded] = useState(false);
  const [lostHeartIndex, setLostHeartIndex] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const usedCountriesRef = useRef<Set<string>>(new Set());

  const difficultyConfig = difficulties[selectedDifficulty];
  const questionTime = difficultyConfig.time;

  const T = useCallback((key: string) => tr(key, lang), [lang]);

  const changeLang = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem('flagQuizLang', newLang);
    setScreen('menu');
  };

  const changeMode = (newMode: GameMode) => {
    setGameMode(newMode);
    localStorage.setItem('flagQuizMode', newMode);
    setScreen('menu');
  };

  const getContinentDisplay = (id: string) => continentNameMap[id]?.[lang] || id;
  const getDifficultyDisplay = (level: number) => difficultyNames[level]?.[lang] || '';
  const getDifficultyDesc = (level: number) => difficultyDescs[level]?.[lang] || '';
  const getName = (country: Country) => getCountryName(country, lang);
  const getCapital = (country: Country) => getCapitalName(country, lang);

  // In capital mode, show capital. In flag mode, show country name.
  const getOptionLabel = (country: Country) => {
    return gameMode === 'capital' ? getCapital(country) : getName(country);
  };

  const getLangName = (code: Lang) => {
    const key = code === 'tr' ? 'langTr' : code === 'en' ? 'langEn' : 'langEs';
    return T(key);
  };

  const getCurrentLangFlag = () => {
    const opt = langOptions.find(l => l.code === lang);
    return opt ? opt.flag : '🌐';
  };

  const [game, setGame] = useState<GameState>({
    score: 0,
    correct: 0,
    wrong: 0,
    lives: MAX_LIVES,
    questionTimer: questionTime,
    currentCountry: null,
    options: [],
    answered: false,
    selectedAnswer: null,
    questionCount: 0,
    timedOut: false,
  });

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const generateQuestion = useCallback(() => {
    const pool = getFilteredCountries(selectedContinent, selectedDifficulty);
    if (pool.length < 4) return;

    let available = pool.filter(c => !usedCountriesRef.current.has(c.code));
    if (available.length < 4) {
      usedCountriesRef.current.clear();
      available = pool;
    }

    const correctCountry = available[Math.floor(Math.random() * available.length)];
    usedCountriesRef.current.add(correctCountry.code);

    // For capital mode, ensure wrong options have different capital names
    let wrongPool = countries.filter(c => c.code !== correctCountry.code);
    if (gameMode === 'capital') {
      const correctCapital = getCapitalName(correctCountry, lang);
      wrongPool = wrongPool.filter(c => getCapitalName(c, lang) !== correctCapital);
    }

    const wrongOptions = shuffleArray(wrongPool).slice(0, 3);
    const options = shuffleArray([correctCountry, ...wrongOptions]);

    setFlagLoaded(false);
    setGame(prev => ({
      ...prev,
      currentCountry: correctCountry,
      options,
      answered: false,
      selectedAnswer: null,
      questionCount: prev.questionCount + 1,
      questionTimer: questionTime,
      timedOut: false,
    }));
  }, [selectedContinent, selectedDifficulty, questionTime, gameMode, lang]);

  const endGame = useCallback((currentGame: GameState) => {
    clearTimer();
    const newRecord = currentGame.score > highScore;
    if (newRecord) {
      setHighScore(currentGame.score);
      localStorage.setItem('flagQuizHighScore', currentGame.score.toString());
      setIsNewRecord(true);
    }
    setTimeout(() => setScreen('result'), 600);
  }, [highScore, clearTimer]);

  const loseLifeOnWrongAnswer = useCallback(() => {
    setGame(prev => {
      const newLives = prev.lives - 1;
      setLostHeartIndex(newLives);
      setTimeout(() => setLostHeartIndex(null), 700);

      if (newLives <= 0) {
        const updatedGame = { ...prev, lives: 0 };
        setTimeout(() => endGame(updatedGame), 1000);
        return updatedGame;
      } else {
        setTimeout(() => generateQuestion(), 1000);
        return { ...prev, lives: newLives };
      }
    });
  }, [endGame, generateQuestion]);

  const startGame = useCallback(() => {
    usedCountriesRef.current.clear();
    setIsNewRecord(false);
    setLostHeartIndex(null);
    setGame({
      score: 0,
      correct: 0,
      wrong: 0,
      lives: MAX_LIVES,
      questionTimer: questionTime,
      currentCountry: null,
      options: [],
      answered: false,
      selectedAnswer: null,
      questionCount: 0,
      timedOut: false,
    });
    setScreen('game');
  }, [questionTime]);

  useEffect(() => {
    if (screen === 'game' && game.questionCount === 0) {
      generateQuestion();
    }
  }, [screen, game.questionCount, generateQuestion]);

  const handleTimeout = useCallback(() => {
    clearTimer();
    setScoreAnim({ value: -5, key: Date.now() });

    setGame(prev => {
      if (prev.answered) return prev;
      const newScore = Math.max(0, prev.score - 5);
      const newWrong = prev.wrong + 1;
      const newLives = prev.lives - 1;

      setLostHeartIndex(newLives);
      setTimeout(() => setLostHeartIndex(null), 700);

      if (newLives <= 0) {
        const updatedGame = { ...prev, score: newScore, wrong: newWrong, lives: 0, answered: true, timedOut: true, questionTimer: 0 };
        setTimeout(() => {
          endGame(updatedGame);
        }, 1200);
        return updatedGame;
      }

      setTimeout(() => {
        generateQuestion();
      }, 1200);

      return { ...prev, score: newScore, wrong: newWrong, lives: newLives, answered: true, timedOut: true, questionTimer: 0 };
    });
  }, [clearTimer, endGame, generateQuestion]);

  useEffect(() => {
    if (screen !== 'game' || game.answered || !game.currentCountry) return;

    clearTimer();
    timerRef.current = setInterval(() => {
      setGame(prev => {
        if (prev.answered) return prev;
        if (prev.questionTimer <= 1) {
          setTimeout(() => handleTimeout(), 0);
          return { ...prev, questionTimer: 0 };
        }
        return { ...prev, questionTimer: prev.questionTimer - 1 };
      });
    }, 1000);

    return () => clearTimer();
  }, [screen, game.currentCountry, game.questionCount, clearTimer, handleTimeout]);

  const handleAnswer = (country: Country) => {
    if (game.answered || !game.currentCountry) return;
    clearTimer();

    const isCorrect = country.code === game.currentCountry.code;
    setScoreAnim({ value: isCorrect ? 10 : -5, key: Date.now() });

    setGame(prev => ({
      ...prev,
      answered: true,
      selectedAnswer: country.code,
      score: isCorrect ? prev.score + 10 : Math.max(0, prev.score - 5),
      correct: isCorrect ? prev.correct + 1 : prev.correct,
      wrong: isCorrect ? prev.wrong : prev.wrong + 1,
    }));

    if (isCorrect) {
      setTimeout(() => generateQuestion(), 1000);
    } else {
      loseLifeOnWrongAnswer();
    }
  };

  const getOptionStyle = (country: Country) => {
    if (!game.answered || !game.currentCountry) {
      return 'bg-white/90 hover:bg-white hover:scale-[1.02] hover:shadow-lg text-gray-800 border-2 border-white/50';
    }
    if (country.code === game.currentCountry.code) {
      return 'bg-gradient-to-r from-green-400 to-emerald-500 text-white scale-[1.02] shadow-lg shadow-green-500/30 border-2 border-green-300 animate-correct';
    }
    if (country.code === game.selectedAnswer && country.code !== game.currentCountry.code) {
      return 'bg-gradient-to-r from-red-400 to-rose-500 text-white border-2 border-red-300 animate-shake';
    }
    return 'bg-white/40 text-gray-400 border-2 border-white/20';
  };

  const accuracy = game.correct + game.wrong > 0
    ? Math.round((game.correct / (game.correct + game.wrong)) * 100)
    : 0;

  const getRank = () => {
    if (game.score >= 200 && accuracy >= 90) return { rank: 'S', label: T('rankS'), color: 'from-yellow-300 via-amber-400 to-yellow-500', textColor: 'text-yellow-900', emoji: '👑' };
    if (game.score >= 150 && accuracy >= 80) return { rank: 'A', label: T('rankA'), color: 'from-purple-400 to-violet-500', textColor: 'text-white', emoji: '🌟' };
    if (game.score >= 100 && accuracy >= 70) return { rank: 'B', label: T('rankB'), color: 'from-blue-400 to-cyan-500', textColor: 'text-white', emoji: '💪' };
    if (game.score >= 50 && accuracy >= 50) return { rank: 'C', label: T('rankC'), color: 'from-green-400 to-emerald-500', textColor: 'text-white', emoji: '👍' };
    if (game.score >= 20) return { rank: 'D', label: T('rankD'), color: 'from-orange-400 to-amber-500', textColor: 'text-white', emoji: '🙂' };
    return { rank: 'F', label: T('rankF'), color: 'from-red-400 to-rose-500', textColor: 'text-white', emoji: '💪' };
  };

  // ============ SUB COMPONENTS ============

  const FloatingElements = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute top-10 left-10 text-6xl opacity-20 animate-float">🌍</div>
      <div className="absolute top-20 right-16 text-5xl opacity-15 animate-float-slow" style={{ animationDelay: '1s' }}>🏳️</div>
      <div className="absolute bottom-20 left-20 text-5xl opacity-15 animate-float" style={{ animationDelay: '2s' }}>🌎</div>
      <div className="absolute bottom-32 right-10 text-6xl opacity-20 animate-float-slow" style={{ animationDelay: '0.5s' }}>🌏</div>
      <div className="absolute top-1/2 left-5 text-4xl opacity-10 animate-float" style={{ animationDelay: '3s' }}>✈️</div>
      <div className="absolute top-1/3 right-5 text-4xl opacity-10 animate-float-slow" style={{ animationDelay: '1.5s' }}>🗺️</div>
    </div>
  );

  const Hearts = ({ lives, lostIndex }: { lives: number; lostIndex: number | null }) => (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: MAX_LIVES }).map((_, i) => (
        <span
          key={i}
          className={`text-2xl transition-all duration-300 ${
            i === lostIndex
              ? 'animate-heart-break'
              : i < lives
                ? 'animate-heart-pop'
                : 'grayscale opacity-30'
          }`}
          style={i === lostIndex ? {} : { animationDelay: `${i * 0.1}s` }}
        >
          {i < lives ? '❤️' : '🖤'}
        </span>
      ))}
    </div>
  );

  const CircularTimer = ({ time, maxTime }: { time: number; maxTime: number }) => {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const progress = (time / maxTime) * circumference;
    const isLow = time <= 3;
    const strokeColor = isLow ? '#ef4444' : time <= 5 ? '#f59e0b' : '#34d399';

    return (
      <div className={`relative w-24 h-24 ${isLow ? 'animate-timer-pulse' : ''}`}>
        <svg className="w-24 h-24" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
          <circle
            cx="50" cy="50" r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            className="timer-ring-fill"
            style={{ filter: isLow ? `drop-shadow(0 0 8px ${strokeColor})` : 'none' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-3xl font-black ${isLow ? 'text-red-400' : 'text-white'}`}>
            {time}
          </span>
        </div>
      </div>
    );
  };

  // ============ SCREENS ============

  // --- MENU ---
  if (screen === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 animate-gradient flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <FloatingElements />

        <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center">
          {/* Title */}
          <div className="text-center mb-10 animate-slide-down">
            <div className="text-7xl mb-4 drop-shadow-lg" style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }}>🏳️</div>
            <h1 className="text-4xl md:text-5xl font-black text-white text-shadow-lg leading-tight">
              {T('title1')}
            </h1>
            <h1 className="text-4xl md:text-5xl font-black text-yellow-300 text-shadow-lg leading-tight">
              {T('title2')}
            </h1>
            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="text-2xl">❤️❤️❤️</span>
              <p className="text-white/70 text-lg font-medium">
                {T('menuSubtitle')} {questionTime} {T('menuSubtitleSuffix')}
              </p>
            </div>
          </div>

          {/* Menu Cards */}
          <div className="w-full space-y-3 animate-slide-up">
            {/* Play */}
            <button
              onClick={startGame}
              className="w-full glass card-hover btn-press rounded-2xl p-5 flex items-center gap-4 text-left group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                🎮
              </div>
              <div className="flex-1">
                <div className="text-white font-bold text-xl">{T('play')}</div>
                <div className="text-white/60 text-sm">{T('playDesc')}</div>
              </div>
              <div className="text-white/40 text-2xl group-hover:translate-x-1 transition-transform">→</div>
            </button>

            {/* Language */}
            <button
              onClick={() => setScreen('language')}
              className="w-full glass card-hover btn-press rounded-2xl p-5 flex items-center gap-4 text-left group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                {getCurrentLangFlag()}
              </div>
              <div className="flex-1">
                <div className="text-white font-bold text-xl">{T('language')}</div>
                <div className="text-white/60 text-sm">{T('languageDesc')} • {getLangName(lang)}</div>
              </div>
              <div className="text-white/40 text-2xl group-hover:translate-x-1 transition-transform">→</div>
            </button>

            {/* Game Mode */}
            <button
              onClick={() => setScreen('mode')}
              className="w-full glass card-hover btn-press rounded-2xl p-5 flex items-center gap-4 text-left group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-fuchsia-400 to-pink-500 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                {gameMode === 'flag' ? '🏴' : '🏛️'}
              </div>
              <div className="flex-1">
                <div className="text-white font-bold text-xl">{T('gameMode')}</div>
                <div className="text-white/60 text-sm">{T('currentMode')} {modeNames[gameMode][lang]}</div>
              </div>
              <div className="text-white/40 text-2xl group-hover:translate-x-1 transition-transform">→</div>
            </button>

            {/* Continent */}
            <button
              onClick={() => setScreen('continent')}
              className="w-full glass card-hover btn-press rounded-2xl p-5 flex items-center gap-4 text-left group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                🌍
              </div>
              <div className="flex-1">
                <div className="text-white font-bold text-xl">{T('selectContinent')}</div>
                <div className="text-white/60 text-sm">{T('selectContinentNow')} {getContinentDisplay(selectedContinent)}</div>
              </div>
              <div className="text-white/40 text-2xl group-hover:translate-x-1 transition-transform">→</div>
            </button>

            {/* Difficulty */}
            <button
              onClick={() => setScreen('difficulty')}
              className="w-full glass card-hover btn-press rounded-2xl p-5 flex items-center gap-4 text-left group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                ⚡
              </div>
              <div className="flex-1">
                <div className="text-white font-bold text-xl">{T('difficultyLevel')}</div>
                <div className="text-white/60 text-sm">{T('difficultyNow')} {getDifficultyDisplay(selectedDifficulty)} {difficultyConfig.emoji}</div>
              </div>
              <div className="text-white/40 text-2xl group-hover:translate-x-1 transition-transform">→</div>
            </button>

            {/* High Score */}
            <div className="w-full glass rounded-2xl p-5 flex items-center gap-4 animate-pulse-glow">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center text-2xl shadow-lg">
                🏆
              </div>
              <div className="flex-1">
                <div className="text-white font-bold text-xl">{T('highScore')}</div>
                <div className="text-yellow-300 text-2xl font-black">{highScore}</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-white/40 text-sm text-center">
            {countries.length} {T('footer')}
          </div>
        </div>
      </div>
    );
  }

  // --- MODE SELECT ---
  if (screen === 'mode') {
    const modes: { id: GameMode; emoji: string; color: string }[] = [
      { id: 'flag', emoji: '🏴', color: 'from-blue-500 to-indigo-600' },
      { id: 'capital', emoji: '🏛️', color: 'from-fuchsia-500 to-pink-600' },
    ];

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 animate-gradient flex flex-col items-center p-4 relative overflow-hidden">
        <FloatingElements />
        <div className="relative z-10 w-full max-w-lg mx-auto pt-6">
          <button
            onClick={() => setScreen('menu')}
            className="glass rounded-xl px-4 py-2 text-white font-bold flex items-center gap-2 btn-press hover:bg-white/20 transition mb-6"
          >
            {T('back')}
          </button>

          <div className="text-center mb-8 animate-slide-down">
            <div className="text-5xl mb-3">🎯</div>
            <h2 className="text-3xl font-black text-white text-shadow">{T('selectMode')}</h2>
            <p className="text-white/60 mt-1">{T('selectModeDesc')}</p>
          </div>

          <div className="space-y-4 animate-slide-up">
            {modes.map((m, i) => (
              <button
                key={m.id}
                onClick={() => changeMode(m.id)}
                className={`w-full rounded-2xl p-6 flex items-center gap-5 text-left card-hover btn-press transition-all
                  ${gameMode === m.id
                    ? 'bg-white/25 border-2 border-white/50 shadow-lg shadow-white/10'
                    : 'glass hover:bg-white/15 border-2 border-transparent'
                  }`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-3xl shadow-lg`}>
                  {m.emoji}
                </div>
                <div className="flex-1">
                  <div className="text-white font-bold text-xl">{T(m.id === 'flag' ? 'flagMode' : 'capitalMode')}</div>
                  <div className="text-white/50 text-sm mt-0.5">{T(m.id === 'flag' ? 'flagModeDesc' : 'capitalModeDesc')}</div>
                </div>
                {gameMode === m.id && (
                  <div className="w-8 h-8 rounded-full bg-white/30 flex items-center justify-center text-white animate-badge-bounce">✓</div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- LANGUAGE SELECT ---
  if (screen === 'language') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 animate-gradient flex flex-col items-center p-4 relative overflow-hidden">
        <FloatingElements />
        <div className="relative z-10 w-full max-w-lg mx-auto pt-6">
          <button
            onClick={() => setScreen('menu')}
            className="glass rounded-xl px-4 py-2 text-white font-bold flex items-center gap-2 btn-press hover:bg-white/20 transition mb-6"
          >
            {T('back')}
          </button>

          <div className="text-center mb-8 animate-slide-down">
            <div className="text-5xl mb-3">🌐</div>
            <h2 className="text-3xl font-black text-white text-shadow">{T('selectLanguage')}</h2>
            <p className="text-white/60 mt-1">{T('selectLanguageDesc')}</p>
          </div>

          <div className="space-y-3 animate-slide-up">
            {langOptions.map((opt, i) => (
              <button
                key={opt.code}
                onClick={() => changeLang(opt.code)}
                className={`w-full rounded-2xl p-5 flex items-center gap-4 text-left card-hover btn-press transition-all
                  ${lang === opt.code
                    ? 'bg-white/25 border-2 border-white/50 shadow-lg shadow-white/10'
                    : 'glass hover:bg-white/15 border-2 border-transparent'
                  }`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${opt.color} flex items-center justify-center text-3xl shadow-md`}>
                  {opt.emoji}
                </div>
                <div className="flex-1">
                  <div className="text-white font-bold text-xl">{getLangName(opt.code)}</div>
                  <div className="text-white/50 text-sm">
                    {opt.code === 'tr' ? 'Türkçe' : opt.code === 'en' ? 'English' : 'Español'}
                  </div>
                </div>
                {lang === opt.code && (
                  <div className="w-8 h-8 rounded-full bg-white/30 flex items-center justify-center text-white animate-badge-bounce">✓</div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- CONTINENT SELECT ---
  if (screen === 'continent') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 animate-gradient flex flex-col items-center p-4 relative overflow-hidden">
        <FloatingElements />
        <div className="relative z-10 w-full max-w-lg mx-auto pt-6">
          <button
            onClick={() => setScreen('menu')}
            className="glass rounded-xl px-4 py-2 text-white font-bold flex items-center gap-2 btn-press hover:bg-white/20 transition mb-6"
          >
            {T('back')}
          </button>

          <div className="text-center mb-8 animate-slide-down">
            <div className="text-5xl mb-3">🌍</div>
            <h2 className="text-3xl font-black text-white text-shadow">{T('selectContinentTitle')}</h2>
            <p className="text-white/60 mt-1">{T('selectContinentDesc')}</p>
          </div>

          <div className="space-y-3 animate-slide-up">
            {continents.map((c, i) => (
              <button
                key={c.id}
                onClick={() => { setSelectedContinent(c.id); setScreen('menu'); }}
                className={`w-full rounded-2xl p-4 flex items-center gap-4 text-left card-hover btn-press transition-all
                  ${selectedContinent === c.id
                    ? 'bg-white/25 border-2 border-white/50 shadow-lg shadow-white/10'
                    : 'glass hover:bg-white/15 border-2 border-transparent'
                  }`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-xl shadow-md`}>
                  {c.emoji}
                </div>
                <div className="flex-1">
                  <div className="text-white font-bold text-lg">{getContinentDisplay(c.id)}</div>
                  <div className="text-white/50 text-sm">{c.count} {T('countryUnit')}</div>
                </div>
                {selectedContinent === c.id && (
                  <div className="w-8 h-8 rounded-full bg-white/30 flex items-center justify-center text-white animate-badge-bounce">✓</div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- DIFFICULTY SELECT ---
  if (screen === 'difficulty') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 animate-gradient flex flex-col items-center p-4 relative overflow-hidden">
        <FloatingElements />
        <div className="relative z-10 w-full max-w-lg mx-auto pt-6">
          <button
            onClick={() => setScreen('menu')}
            className="glass rounded-xl px-4 py-2 text-white font-bold flex items-center gap-2 btn-press hover:bg-white/20 transition mb-6"
          >
            {T('back')}
          </button>

          <div className="text-center mb-8 animate-slide-down">
            <div className="text-5xl mb-3">⚡</div>
            <h2 className="text-3xl font-black text-white text-shadow">{T('difficultyTitle')}</h2>
            <p className="text-white/60 mt-1">{T('difficultyDesc')}</p>
          </div>

          <div className="space-y-3 animate-slide-up">
            {difficulties.map((d, i) => (
              <button
                key={d.level}
                onClick={() => { setSelectedDifficulty(d.level); setScreen('menu'); }}
                className={`w-full rounded-2xl p-5 flex items-center gap-4 text-left card-hover btn-press transition-all
                  ${selectedDifficulty === d.level
                    ? 'bg-white/25 border-2 border-white/50 shadow-lg shadow-white/10'
                    : 'glass hover:bg-white/15 border-2 border-transparent'
                  }`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${d.color} flex items-center justify-center text-2xl shadow-md`}>
                  {d.emoji}
                </div>
                <div className="flex-1">
                  <div className="text-white font-bold text-xl">{getDifficultyDisplay(d.level)}</div>
                  <div className="text-white/50 text-sm">{getDifficultyDesc(d.level)}</div>
                </div>
                {selectedDifficulty === d.level && (
                  <div className="w-8 h-8 rounded-full bg-white/30 flex items-center justify-center text-white animate-badge-bounce">✓</div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- GAME SCREEN ---
  if (screen === 'game') {
    const questionText = gameMode === 'capital' ? T('questionTextCapital') : T('questionText');
    const correctAnswerLabel = game.currentCountry
      ? (gameMode === 'capital' ? getCapital(game.currentCountry) : getName(game.currentCountry))
      : '';

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-900 to-gray-900 flex flex-col items-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        {/* Score Animation */}
        {scoreAnim && (
          <div
            key={scoreAnim.key}
            className={`fixed top-28 left-1/2 -translate-x-1/2 z-50 text-3xl font-black animate-score-fly ${
              scoreAnim.value > 0 ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {scoreAnim.value > 0 ? `+${scoreAnim.value}` : scoreAnim.value}
          </div>
        )}

        {/* Timeout flash */}
        {game.questionTimer === 0 && game.answered && (
          <div className="fixed inset-0 bg-red-500/20 animate-timeout-flash pointer-events-none z-40" />
        )}

        <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col min-h-screen p-4">
          {/* TOP BAR */}
          <div className="animate-slide-down">
            <div className="flex items-center justify-between mb-4">
              <Hearts lives={game.lives} lostIndex={lostHeartIndex} />
              <div className="glass rounded-xl px-5 py-2 flex items-center gap-2">
                <span className="text-lg">⭐</span>
                <span className="font-black text-2xl text-yellow-300">{game.score}</span>
              </div>
              <div className="glass rounded-xl px-4 py-2 flex items-center gap-3">
                <span className="text-green-400 font-bold">✓ {game.correct}</span>
                <span className="text-white/20">|</span>
                <span className="text-red-400 font-bold">✗ {game.wrong}</span>
              </div>
            </div>

            {/* Mode indicator */}
            <div className="flex justify-center mb-2">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                gameMode === 'capital'
                  ? 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30'
                  : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
              }`}>
                {gameMode === 'capital' ? '🏛️' : '🏴'} {modeNames[gameMode][lang]}
              </span>
            </div>
          </div>

          {/* FLAG AREA */}
          <div className="flex-1 flex flex-col items-center justify-center">
            {game.currentCountry && (
              <div className="w-full animate-scale-in">
                {/* Question number + Timer */}
                <div className="flex items-center justify-between mb-3 px-2">
                  <span className="glass rounded-full px-4 py-1.5 text-white/60 text-sm font-semibold inline-block">
                    {T('questionLabel')} #{game.questionCount}
                  </span>
                  <CircularTimer time={game.questionTimer} maxTime={questionTime} />
                </div>

                {/* Flag */}
                <div className="relative mx-auto mb-6 flex items-center justify-center">
                  <div className="relative">
                    {!flagLoaded && (
                      <div className="w-64 h-40 md:w-80 md:h-52 rounded-2xl bg-white/10 flex items-center justify-center">
                        <div className="text-5xl animate-spin-slow">🌍</div>
                      </div>
                    )}
                    <img
                      src={getFlagUrl(game.currentCountry.code)}
                      alt="Flag"
                      className={`w-64 h-40 md:w-80 md:h-52 object-cover rounded-2xl flag-shadow transition-all duration-300 ${
                        flagLoaded ? 'opacity-100' : 'opacity-0 absolute top-0 left-0'
                      }`}
                      onLoad={() => setFlagLoaded(true)}
                      onError={() => setFlagLoaded(true)}
                      draggable={false}
                    />
                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 flex items-center justify-center text-sm shadow-lg">
                      {gameMode === 'capital' ? '🏛️' : '🏳️'}
                    </div>
                  </div>
                </div>

                {/* Question Text */}
                <h2 className="text-center text-white text-2xl font-black mb-5 text-shadow">
                  {questionText}
                </h2>

                {/* Timeout message */}
                {game.questionTimer === 0 && game.answered && (
                  <div className="text-center mb-3 animate-bounce-in">
                    <span className="bg-red-500/30 text-red-300 font-bold text-sm px-4 py-2 rounded-full border border-red-500/30">
                      {T('timeUp')} {T('correctAnswer')} {correctAnswerLabel}
                    </span>
                  </div>
                )}

                {/* OPTIONS */}
                <div className="grid grid-cols-1 gap-3">
                  {game.options.map((opt, i) => (
                    <button
                      key={`${game.questionCount}-${opt.code}`}
                      onClick={() => handleAnswer(opt)}
                      disabled={game.answered}
                      className={`option-btn w-full rounded-2xl p-4 font-bold text-lg transition-all duration-200 shadow-md ${getOptionStyle(opt)}`}
                      style={{
                        opacity: 0,
                        animation: `slide-up 0.3s ease-out ${i * 0.08}s forwards`,
                      }}
                    >
                      <div className="flex items-center justify-center gap-3">
                        {game.answered && opt.code === game.currentCountry?.code && (
                          <span>✅</span>
                        )}
                        {game.answered && opt.code === game.selectedAnswer && opt.code !== game.currentCountry?.code && (
                          <span>❌</span>
                        )}
                        <span>{getOptionLabel(opt)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Exit */}
          <div className="mt-4 flex justify-center pb-2">
            <button
              onClick={() => { clearTimer(); setScreen('menu'); }}
              className="glass rounded-xl px-5 py-2 text-white/50 text-sm font-semibold hover:text-white/80 hover:bg-white/10 transition btn-press"
            >
              {T('exit')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- RESULT SCREEN ---
  if (screen === 'result') {
    const rankInfo = getRank();
    const totalQuestions = game.correct + game.wrong;

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* BG effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        </div>

        {/* Confetti */}
        {isNewRecord && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className="absolute text-2xl"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `-5%`,
                  animation: `confetti-fall ${2 + Math.random() * 3}s linear ${Math.random() * 2}s infinite`,
                }}
              >
                {['🎉', '🎊', '⭐', '✨', '🏆', '🥇', '🎯', '💫'][Math.floor(Math.random() * 8)]}
              </div>
            ))}
          </div>
        )}

        <div className="relative z-10 w-full max-w-md mx-auto">
          {/* New Record Badge */}
          {isNewRecord && (
            <div className="text-center mb-5 animate-bounce-in">
              <span className="bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-yellow-900 font-black text-lg px-8 py-3 rounded-full shadow-lg shadow-amber-500/40 inline-flex items-center gap-2 animate-glow-pulse">
                {T('newRecord')}
              </span>
            </div>
          )}

          {/* Game Over / Congrats */}
          <div className="text-center mb-4 animate-fade-in">
            <h1 className="text-2xl font-black text-white/60">
              {game.lives === 0 ? T('gameOver') : T('congratulations')}
            </h1>
          </div>

          {/* Rank Badge */}
          <div className="flex justify-center mb-6">
            <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${rankInfo.color} flex flex-col items-center justify-center shadow-2xl animate-rank-reveal`}>
              <span className="text-3xl mb-0.5">{rankInfo.emoji}</span>
              <span className={`text-5xl font-black ${rankInfo.textColor}`}>{rankInfo.rank}</span>
            </div>
          </div>

          {/* Rank Label */}
          <div className="text-center mb-6 animate-fade-in" style={{ animationDelay: '0.3s', opacity: 0 }}>
            <h2 className="text-3xl font-black text-white text-shadow-lg">{rankInfo.label}</h2>
            <p className="text-white/50 mt-1 font-medium">
              {difficultyConfig.emoji} {getDifficultyDisplay(selectedDifficulty)} • {getContinentDisplay(selectedContinent)}
            </p>
            <p className="text-white/40 text-sm mt-0.5">
              {gameMode === 'capital' ? '🏛️' : '🏴'} {modeNames[gameMode][lang]}
            </p>
          </div>

          {/* Score Display */}
          <div className="text-center mb-8 animate-number-pop" style={{ animationDelay: '0.5s', opacity: 0 }}>
            <div className="inline-flex items-center gap-3 glass rounded-2xl px-8 py-5 animate-glow-pulse">
              <span className="text-4xl animate-trophy-shine">🏅</span>
              <div>
                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-500">
                  {game.score}
                </div>
                <div className="text-white/40 text-sm font-bold tracking-widest">{T('totalScore')}</div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="result-card rounded-2xl p-4 text-center animate-slide-in-left" style={{ animationDelay: '0.6s', opacity: 0 }}>
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">✅</span>
              </div>
              <div className="text-3xl font-black text-green-400">{game.correct}</div>
              <div className="text-white/40 text-xs font-bold mt-1">{T('correctLabel')}</div>
            </div>

            <div className="result-card rounded-2xl p-4 text-center animate-counter-up" style={{ animationDelay: '0.7s', opacity: 0 }}>
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">❌</span>
              </div>
              <div className="text-3xl font-black text-red-400">{game.wrong}</div>
              <div className="text-white/40 text-xs font-bold mt-1">{T('wrongLabel')}</div>
            </div>

            <div className="result-card rounded-2xl p-4 text-center animate-slide-in-right" style={{ animationDelay: '0.8s', opacity: 0 }}>
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">📊</span>
              </div>
              <div className="text-3xl font-black text-blue-400">{totalQuestions}</div>
              <div className="text-white/40 text-xs font-bold mt-1">{T('totalLabel')}</div>
            </div>
          </div>

          {/* Accuracy Bar */}
          <div className="result-card rounded-2xl p-5 mb-5 animate-fade-in" style={{ animationDelay: '0.9s', opacity: 0 }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-white/70 font-bold text-sm">{T('accuracyRate')}</span>
              <span className={`font-black text-xl ${
                accuracy >= 80 ? 'text-green-400' : accuracy >= 50 ? 'text-yellow-400' : 'text-red-400'
              }`}>
                %{accuracy}
              </span>
            </div>
            <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full stat-bar ${
                  accuracy >= 80 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                  accuracy >= 50 ? 'bg-gradient-to-r from-yellow-400 to-amber-500' :
                  'bg-gradient-to-r from-red-400 to-rose-500'
                }`}
                style={{ width: `${accuracy}%`, animationDelay: '1s' }}
              />
            </div>
          </div>

          {/* Hearts & High Score */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="result-card rounded-2xl p-4 animate-fade-in" style={{ animationDelay: '1s', opacity: 0 }}>
              <div className="text-white/40 text-xs font-bold mb-2 text-center">{T('livesLabel')}</div>
              <div className="flex justify-center gap-1">
                {Array.from({ length: MAX_LIVES }).map((_, i) => (
                  <span key={i} className={`text-2xl ${i < game.lives ? '' : 'grayscale opacity-30'}`}>
                    {i < game.lives ? '❤️' : '🖤'}
                  </span>
                ))}
              </div>
              <div className="text-center mt-1 text-white/50 text-xs">
                {game.lives === 0 ? T('allLivesLost') : `${game.lives} ${T('livesRemaining')}`}
              </div>
            </div>

            <div className="result-card rounded-2xl p-4 animate-fade-in" style={{ animationDelay: '1.1s', opacity: 0 }}>
              <div className="text-white/40 text-xs font-bold mb-2 text-center">{T('highScoreLabel')}</div>
              <div className="text-center">
                <span className="text-3xl font-black text-yellow-400">🏆 {highScore}</span>
              </div>
              <div className="text-center mt-1 text-white/50 text-xs">
                {isNewRecord ? T('newRecordShort') : T('canBreak')}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-3 animate-slide-up" style={{ animationDelay: '1.2s' }}>
            <button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white font-black text-xl rounded-2xl py-4 shadow-lg shadow-green-500/30 btn-press card-hover transition-all flex items-center justify-center gap-2"
            >
              {T('playAgain')}
            </button>
            <button
              onClick={() => setScreen('menu')}
              className="w-full glass hover:bg-white/20 text-white font-bold text-lg rounded-2xl py-3 transition btn-press flex items-center justify-center gap-2"
            >
              {T('mainMenu')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
