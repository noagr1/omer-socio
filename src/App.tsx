import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import Flashcards from "./components/Flashcards";
import Quiz from "./components/Quiz";
import MatchingGame from "./components/MatchingGame";
import StudyMap from "./components/StudyMap";
import { sociologyConcepts } from "./data";
import { GraduationCap, Layers, Flame, BookOpen, Network, HelpCircle, CheckCircle } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [knownStatus, setKnownStatus] = useState<Record<string, boolean>>({});

  // Synchronize with local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem("sociology_known_concepts");
    if (stored) {
      try {
        setKnownStatus(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse known status:", e);
      }
    }
  }, []);

  const handleToggleKnown = (id: string, isKnown: boolean) => {
    const updated = { ...knownStatus, [id]: isKnown };
    setKnownStatus(updated);
    localStorage.setItem("sociology_known_concepts", JSON.stringify(updated));
  };

  const knownCount = Object.values(knownStatus).filter(Boolean).length;
  const totalConcepts = sociologyConcepts.length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans p-3 sm:p-6" dir="rtl">
      {/* Navigation Top Header Box - Styled exactly like the Bento Grid spec's header */}
      <header className="sticky top-4 z-50 max-w-7xl w-full mx-auto bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Logo Title section */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md shadow-indigo-200">
            ס
          </div>
          <div className="text-right">
            <h1 className="text-xl font-black text-slate-800 tracking-tight leading-none">
              סוציו-מאסטר
            </h1>
            <p className="text-xs text-slate-400 font-bold mt-1">
              הכנה למבחן הבגרות בסוציולוגיה תשפ&quot;ו
            </p>
          </div>
        </div>

        {/* Navigation Pill links (Bento style) */}
        <nav className="flex flex-wrap items-center justify-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200/50">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "dashboard"
                ? "bg-white text-indigo-700 shadow-sm border border-slate-100"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50/50"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            מילון ורווחה
          </button>
          <button
            onClick={() => setActiveTab("flashcards")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "flashcards"
                ? "bg-white text-indigo-700 shadow-sm border border-slate-100"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50/50"
            }`}
          >
            <Layers className="h-4 w-4" />
            כרטיסיות שינון
          </button>
          <button
            onClick={() => setActiveTab("quiz")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "quiz"
                ? "bg-white text-indigo-700 shadow-sm border border-slate-100"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50/50"
            }`}
          >
            <Flame className="h-4 w-4" />
            סימולטור מבחן
          </button>
          <button
            onClick={() => setActiveTab("matching")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "matching"
                ? "bg-white text-indigo-700 shadow-sm border border-slate-100"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50/50"
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            משחק התאמה
          </button>
          <button
            onClick={() => setActiveTab("map")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "map"
                ? "bg-white text-indigo-700 shadow-sm border border-slate-100"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50/50"
            }`}
          >
            <Network className="h-4 w-4" />
            מפת מושגים
          </button>
        </nav>

        {/* Level stats & Streak count */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              התקדמות כללית ({knownCount}/{totalConcepts})
            </span>
            <div className="w-28 h-2 bg-slate-200 rounded-full mt-1 overflow-hidden">
              <div 
                className="h-full bg-indigo-600 transition-all duration-500" 
                style={{ width: `${Math.min(100, Math.round((knownCount / totalConcepts) * 100))}%` }}
              />
            </div>
          </div>
          <div className="bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full text-xs font-black flex items-center gap-1 shrink-0">
            🔥 12 ימים ברצף
          </div>
        </div>

      </header>

      {/* Main Container Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "dashboard" && (
          <Dashboard
            onSelectTab={setActiveTab}
            knownCount={knownCount}
            totalConcepts={totalConcepts}
          />
        )}
        {activeTab === "flashcards" && (
          <Flashcards knownStatus={knownStatus} onToggleKnown={handleToggleKnown} />
        )}
        {activeTab === "quiz" && <Quiz />}
        {activeTab === "matching" && <MatchingGame />}
        {activeTab === "map" && <StudyMap />}
      </main>

      {/* Humble Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2 text-slate-500 text-xs">
          <p className="font-bold text-slate-700">
            הכרויות עם נורמות, קבוצות שווים וסמלים בסוציולוגיה תשפ&quot;ו
          </p>
          <p>
            האתר נבנה למטרות התכוננות לבגרות בסוציולוגיה על בסיס מכלול חומרי השינון ומפות המושגים.
          </p>
        </div>
      </footer>
    </div>
  );
}

