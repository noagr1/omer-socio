import React, { useState, useEffect } from "react";
import { sociologyConcepts, SociologyConcept } from "../data";
import { Timer, Trophy, RotateCcw, ShieldCheck, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface MatchTile {
  id: string; // Unique tile instance id
  conceptId: string; // Refers to the original SociologyConcept
  type: "term" | "definition";
  text: string;
  isMatched: boolean;
}

export default function MatchingGame() {
  const [tiles, setTiles] = useState<MatchTile[]>([]);
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [wrongMatchIds, setWrongMatchIds] = useState<string[]>([]);
  
  // Game metrics
  const [gameStarted, setGameStarted] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [timeElapsed, setTimeLeft] = useState(0); // in seconds
  const [highScore, setHighScore] = useState<number | null>(null);

  // Load highscore from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("sociology_match_highscore");
    if (stored) setHighScore(parseInt(stored));
  }, []);

  // Update timer during play
  useEffect(() => {
    if (!gameStarted || gameFinished) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameStarted, gameFinished]);

  const initGame = () => {
    // Select 6 random concepts
    const shuffled = [...sociologyConcepts].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5); // 5 pairs is a perfect size for screen real-estate

    const termTiles: MatchTile[] = selected.map((concept) => ({
      id: `term-${concept.id}`,
      conceptId: concept.id,
      type: "term",
      text: concept.term,
      isMatched: false,
    }));

    const definitionTiles: MatchTile[] = selected.map((concept) => ({
      id: `def-${concept.id}`,
      conceptId: concept.id,
      type: "definition",
      text: concept.definition,
      isMatched: false,
    }));

    // Combine and shuffle everything
    const combinedShuffled = [...termTiles, ...definitionTiles].sort(() => 0.5 - Math.random());

    setTiles(combinedShuffled);
    setSelectedTileId(null);
    setWrongMatchIds([]);
    setTimeLeft(0);
    setGameFinished(false);
    setGameStarted(true);
  };

  const handleTileClick = (clickedTile: MatchTile) => {
    if (clickedTile.isMatched || wrongMatchIds.includes(clickedTile.id)) return;

    // First tile selection
    if (selectedTileId === null) {
      setSelectedTileId(clickedTile.id);
      return;
    }

    // Double clicking the same tile de-selects it
    if (selectedTileId === clickedTile.id) {
      setSelectedTileId(null);
      return;
    }

    const firstTile = tiles.find((t) => t.id === selectedTileId);
    if (!firstTile) return;

    // Check if matching pairs refer to the same raw concept but have different card types
    const isPairMatch =
      firstTile.conceptId === clickedTile.conceptId && firstTile.type !== clickedTile.type;

    if (isPairMatch) {
      // It's a match! Clear them
      setTiles((prev) =>
        prev.map((t) =>
          t.conceptId === clickedTile.conceptId ? { ...t, isMatched: true } : t
        )
      );
      setSelectedTileId(null);

      // Check if all are cleared
      setTimeout(() => {
        setTiles((currentTiles) => {
          const allMatched = currentTiles.every((t) => t.isMatched);
          if (allMatched) {
            setGameFinished(true);
            // Persistence of best High-Score
            const currentTotal = timeElapsed + 1; // get snapshot safely
            const stored = localStorage.getItem("sociology_match_highscore");
            if (!stored || currentTotal < parseInt(stored)) {
              localStorage.setItem("sociology_match_highscore", currentTotal.toString());
              setHighScore(currentTotal);
            }
          }
          return currentTiles;
        });
      }, 300);
    } else {
      // Fail Flash - Highlight briefly in Red, then reset
      setWrongMatchIds([firstTile.id, clickedTile.id]);
      setSelectedTileId(null);

      setTimeout(() => {
        setWrongMatchIds([]);
      }, 800);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6" dir="rtl">
      {/* Game Header panel */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            מרוץ התאמת מושגים סוציולוגיים
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            התאימו במהירות המרבית בין המושגים לבין ההגדרות המתאימות להם.
          </p>
        </div>

        {gameStarted && !gameFinished && (
          <div className="flex items-center gap-6">
            {highScore !== null && (
              <div className="text-slate-500 text-xs">
                שיא אישי: <strong className="text-slate-800 font-bold">{highScore} שניות</strong>
              </div>
            )}
            <div className="bg-indigo-50 text-indigo-900 border border-indigo-100 px-4 py-2 rounded-xl flex items-center gap-2">
              <Timer className="h-5 w-5 text-indigo-600 animate-pulse" />
              <span className="font-mono text-sm font-black">
                זמן מרוץ: {timeElapsed} שניות
              </span>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!gameStarted ? (
          /* Lobby card */
          <motion.div
            key="matching-lobby"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-10 border border-slate-200/60 shadow-lg text-center space-y-6"
          >
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center">
              <Star className="h-8 w-8 text-amber-500 fill-amber-500" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-slate-900">מוכנים למרוץ הבגרות?</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                הלוח יכיל 10 אריחים מבולבלים (5 מושגים ו-5 הגדרות). המטרה שלכם היא לחבר בין כל המושגים והגדרותיהם בזמן הקצר ביותר!
              </p>
            </div>

            <button
              onClick={initGame}
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl text-sm shadow-md cursor-pointer transition-colors"
            >
              התחל להתאים אריחים!
            </button>
          </motion.div>
        ) : gameFinished ? (
          /* Complete splash */
          <motion.div
            key="matching-complete"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 border border-slate-100 shadow-lg text-center space-y-6"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center">
              <Trophy className="h-10 w-10 text-emerald-600" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900">כל הכבוד! סיימתם בהצלחה!</h3>
              <p className="text-slate-500 text-sm">
                פיצחתם את כל הזיווגים של המושגים בתוך:
              </p>
              <p className="text-3xl font-black text-emerald-600 my-2">{timeElapsed} שניות</p>
              
              {highScore !== null && timeElapsed <= highScore && (
                <span className="inline-block bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold px-3 py-1.5 rounded-full animate-bounce">
                  🏆 שיא אישי חדש שלכם! מדהים!
                </span>
              )}
            </div>

            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                onClick={initGame}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black cursor-pointer transition-all flex items-center gap-1.5"
              >
                <RotateCcw className="h-4 w-4" />
                שחק שוב
              </button>
            </div>
          </motion.div>
        ) : (
          /* Play Grid area */
          <motion.div
            key="matching-active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {tiles.map((tile) => {
              const isSelected = selectedTileId === tile.id;
              const isWrong = wrongMatchIds.includes(tile.id);
              
              let cardStyle = "border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:shadow-sm";
              
              if (tile.isMatched) {
                cardStyle = "border-transparent bg-emerald-50/40 text-emerald-800 opacity-0 pointer-events-none scale-90";
              } else if (isSelected) {
                cardStyle = "border-indigo-600 bg-indigo-50/50 text-indigo-950 scale-102 ring-2 ring-indigo-500/20";
              } else if (isWrong) {
                cardStyle = "border-red-500 bg-red-50 text-red-950 animate-shake";
              }

              return (
                <motion.div
                  key={tile.id}
                  layout
                  onClick={() => handleTileClick(tile)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 flex flex-col justify-center min-h-[110px] text-right space-y-1.5 ${cardStyle}`}
                >
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                    {tile.type === "term" ? "מושג סוציולוגי" : "הגדרה לימודית"}
                  </span>
                  <p className={`leading-relaxed text-sm ${tile.type === "term" ? "font-black text-slate-900 text-base" : "font-semibold text-slate-700 text-xs"}`}>
                    {tile.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
