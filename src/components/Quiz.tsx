import React, { useState, useEffect } from "react";
import { sociologyConcepts, SociologyConcept } from "../data";
import { Flame, Star, Award, RotateCcw, ShieldCheck, Check, X, Timer, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Question {
  concept: SociologyConcept;
  type: "term_to_def" | "def_to_term";
  questionText: string;
  options: string[];
  correctAnswer: string;
}

export default function Quiz() {
  const [selectedCategory, setSelectedCategory] = useState<string>("הכל");
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [curIndex, setCurIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  
  // Game states
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [quizFinished, setQuizFinished] = useState(false);

  const categories = ["הכל", "תרבות נעורים וצריכה", "עולם העבודה וארגונים", "גלובליזציה", "דיסציפלינה סוציולוגית"];

  // Countdown timer logic
  useEffect(() => {
    if (!quizStarted || quizFinished || hasAnswered) return;
    
    if (timeLeft <= 0) {
      handleAnswerSelect(""); // Force timeout incorrect response
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, quizStarted, quizFinished, hasAnswered]);

  // Build 10 random questions
  const startQuiz = () => {
    const list = sociologyConcepts.filter(
      (c) => selectedCategory === "הכל" || c.category === selectedCategory
    );

    if (list.length < 4) {
      alert("אין מספיק מושגים בקטגוריה זו כדי לייצר שאלון (דרושים לפחות 4 מושגים)");
      return;
    }

    // Shuffle and pick up to 10 concepts
    const shuffledConcepts = [...list].sort(() => 0.5 - Math.random()).slice(0, 10);

    const generatedQuestions: Question[] = shuffledConcepts.map((concept) => {
      const isTermToDef = Math.random() > 0.5;
      
      const questionText = isTermToDef
        ? `מהי ההגדרה המדויקת של המושג "${concept.term}"?`
        : `איזה מושג סוציולוגי מתאר את ההגדרה הבאה:\n"${concept.definition}"?`;

      const correctAnswer = isTermToDef ? concept.definition : concept.term;

      // Pull 3 incorrect answers from other concepts in the general database
      const others = sociologyConcepts.filter((o) => o.id !== concept.id);
      const shuffledOthers = [...others].sort(() => 0.5 - Math.random());
      
      const incorrectAnswers = isTermToDef
        ? shuffledOthers.slice(0, 3).map((o) => o.definition)
        : shuffledOthers.slice(0, 3).map((o) => o.term);

      // Combine and shuffle options
      const options = [correctAnswer, ...incorrectAnswers].sort(() => 0.5 - Math.random());

      return {
        concept,
        type: isTermToDef ? "term_to_def" : "def_to_term",
        questionText,
        options,
        correctAnswer,
      };
    });

    setQuestions(generatedQuestions);
    setCurIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setTimeLeft(25);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setQuizFinished(false);
    setQuizStarted(true);
  };

  const handleAnswerSelect = (option: string) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(option);
    setHasAnswered(true);

    const currentQ = questions[curIndex];
    const isCorrect = option === currentQ.correctAnswer;

    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);
      
      // Calculate score based on speed and streak combo
      const timeBonus = Math.floor(timeLeft * 4);
      const streakMultiplier = Math.min(1 + newStreak * 0.1, 2.5);
      const earned = Math.round((100 + timeBonus) * streakMultiplier);
      setScore((prev) => prev + earned);
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (curIndex + 1 < questions.length) {
      setCurIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setHasAnswered(false);
      setTimeLeft(25);
    } else {
      setQuizFinished(true);
    }
  };

  const getSocioRank = () => {
    const pct = (correctCount / questions.length) * 100;
    if (pct === 100) return "פרופסור לסוציולוגיה! 🎓 (שלמות אקדמית)";
    if (pct >= 80) return "חוקר/ת דגול/ה 🔬 (מומלץ במיוחד!)";
    if (pct >= 60) return "סוציולוג/ית מתקדם/ת 🧠 (מעבר בטוח)";
    if (pct >= 40) return "סטודנט/ית מתחיל/ה 📖 (דרוש עוד שינון)";
    return "שוליית מחקר ⚠️ (חזרו לכרטיסיות בדחיפות!)";
  };

  return (
    <div className="max-w-3xl mx-auto" dir="rtl">
      <AnimatePresence mode="wait">
        {!quizStarted ? (
          /* Lobby / Start screen */
          <motion.div
            key="lobby"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white rounded-3xl p-8 border border-slate-100 shadow-lg space-y-6 text-center"
          >
            <div className="mx-auto w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center">
              <Trophy className="h-8 w-8 text-indigo-600" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                סימולטור השאלות המהיר
              </h2>
              <p className="text-sm text-slate-500 max-w-lg mx-auto">
                בחרו נושא קורס ספציפי או את כל המיקוד, וענו על 10 שאלות שנבנות במיוחד עבורכם בזמן אמת. צברו נקודות, החזיקו ברצף תשובות (סטרייק!) ותעלו בסולם האקדומי.
              </p>
            </div>

            {/* Topic Select Widget */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 max-w-md mx-auto space-y-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
                שלב 1: בחרו את נושא הבחינה
              </span>
              <div className="grid grid-cols-2 gap-2 text-right">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`p-3 rounded-xl text-xs font-bold shadow-sm transition-all border cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-slate-900 border-slate-900 text-white"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={startQuiz}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md cursor-pointer transition-colors"
            >
              התחל סימולציות מבחן!
            </button>
          </motion.div>
        ) : quizFinished ? (
          /* Quiz Results screen */
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 border border-slate-100 shadow-lg text-center space-y-6"
          >
            <div className="mx-auto w-20 h-24 relative flex items-center justify-center">
              <Award className="h-16 w-16 text-amber-500 stroke-2" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900">הבחינה הסתיימה בהצלחה!</h3>
              <p className="text-slate-500 text-sm font-semibold">סווג האקדמיה הסוציולוגית שלך:</p>
              <p className="text-xl font-black text-indigo-600 pt-1">{getSocioRank()}</p>
            </div>

            {/* Academic Scoreboard Grid */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                <span className="text-xs text-slate-400 font-bold block mb-1">ניקוד מצטבר</span>
                <span className="text-2xl font-black text-slate-800">{score}</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                <span className="text-xs text-slate-400 font-bold block mb-1">תשובות נכונות</span>
                <span className="text-2xl font-black text-emerald-600">{correctCount} / {questions.length}</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                <span className="text-xs text-slate-400 font-bold block mb-1">סטרייק שיא</span>
                <span className="text-2xl font-black text-amber-500 flex items-center justify-center gap-1">
                  <Flame className="h-5 w-5 fill-amber-500 text-amber-500 flex-shrink-0" />
                  {bestStreak}
                </span>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-center gap-4">
              <button
                onClick={() => setQuizStarted(false)}
                className="px-6 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-xs cursor-pointer transition-colors"
              >
                חזרה ללובי
              </button>
              <button
                onClick={startQuiz}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="h-4 w-4" />
                מבחן חדש באותו נושא
              </button>
            </div>
          </motion.div>
        ) : (
          /* Active Interactive Question view */
          <motion.div
            key="active-quiz"
            className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-lg space-y-6"
          >
            {/* HUD Status Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1.5 rounded-xl">
                  שאלה {curIndex + 1} מתוך {questions.length}
                </span>
                
                {/* Active streak indicators */}
                {streak > 0 && (
                  <span className="flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-black px-2.5 py-1 rounded-xl animate-bounce">
                    <Flame className="h-4 w-4 fill-amber-500 text-amber-500" />
                    סטרייק אש x{streak}!
                  </span>
                )}
              </div>

              {/* Countdown timer widget */}
              <div className="flex items-center gap-2">
                <Timer className={`h-5 w-5 ${timeLeft < 8 ? "text-red-500 animate-pulse" : "text-slate-400"}`} />
                <span className={`text-sm font-mono font-bold ${timeLeft < 8 ? "text-red-600" : "text-slate-600"}`}>
                  זמן שנותר: {timeLeft} שנ&apos;
                </span>
              </div>
            </div>

            {/* Question Text block */}
            <div className="space-y-2 text-right">
              <span className="text-xs font-bold text-slate-400">
                נושא: {questions[curIndex]?.concept.category} • {questions[curIndex]?.concept.subCategory}
              </span>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-tight">
                {questions[curIndex]?.questionText}
              </h3>
            </div>

            {/* Answer Options list */}
            <div className="grid grid-cols-1 gap-3 pt-2">
              {questions[curIndex]?.options.map((option, idx) => {
                const isSelected = selectedAnswer === option;
                const isCorrect = option === questions[curIndex].correctAnswer;
                
                let optionStyle = "border-slate-200 text-slate-800 bg-white hover:bg-slate-50";
                
                if (hasAnswered) {
                  if (isCorrect) {
                    optionStyle = "border-emerald-500 text-emerald-950 bg-emerald-50/70";
                  } else if (isSelected) {
                    optionStyle = "border-red-500 text-red-950 bg-red-50/70";
                  } else {
                    optionStyle = "border-slate-100 text-slate-400 bg-slate-50/50 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={hasAnswered}
                    onClick={() => handleAnswerSelect(option)}
                    className={`w-full p-4 rounded-xl border text-right text-sm font-medium leading-relaxed transition-all cursor-pointer flex items-center justify-between gap-4 ${optionStyle}`}
                  >
                    <span>{option}</span>
                    {hasAnswered && isCorrect && (
                      <Check className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <X className="h-5 w-5 text-red-600 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom active feedback and control */}
            {hasAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100"
              >
                {selectedAnswer === questions[curIndex].correctAnswer ? (
                  <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold bg-emerald-50 px-4 py-2 rounded-xl">
                    <Check className="h-4 w-4" />
                    תשובה נכונה! (+100 נק&apos; + מטריית סטרייק)
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-red-700 text-xs font-bold bg-red-50 px-4 py-2 rounded-xl">
                    <X className="h-4 w-4" />
                    תשובה שגויה. התשובה היא: {questions[curIndex].correctAnswer}
                  </div>
                )}

                <button
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-950 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-sm"
                >
                  {curIndex + 1 === questions.length ? "לתוצאות המבחן" : "לשאלה הבאה"}
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
