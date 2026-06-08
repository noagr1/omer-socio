import React, { useState, useEffect } from "react";
import { sociologyConcepts, SociologyConcept } from "../data";
import { ChevronRight, ChevronLeft, ToggleLeft, HelpCircle, Check, RotateCcw, AlertCircle, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FlashcardsProps {
  knownStatus: Record<string, boolean>;
  onToggleKnown: (id: string, isKnown: boolean) => void;
}

export default function Flashcards({ knownStatus, onToggleKnown }: FlashcardsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("הכל");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const categories = ["הכל", "תרבות נעורים וצריכה", "עולם העבודה וארגונים", "גלובליזציה", "דיסציפלינה סוציולוגית"];

  const filteredConcepts = sociologyConcepts.filter(
    (c) => selectedCategory === "הכל" || c.category === selectedCategory
  );

  // Reset index when category changes
  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [selectedCategory]);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredConcepts.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredConcepts.length) % filteredConcepts.length);
    }, 150);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const currentConcept: SociologyConcept | undefined = filteredConcepts[currentIndex];
  const isKnown = currentConcept ? !!knownStatus[currentConcept.id] : false;

  const handleMarkStatus = (status: boolean) => {
    if (!currentConcept) return;
    onToggleKnown(currentConcept.id, status);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto" dir="rtl">
      {/* Category selector header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            כרטיסיות שינון אקטיביות
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            סננו את תחומי הלימוד לפי נושאי הבחינה וסובבו את הכרטיסייה על מנת לבחון את עצמכם.
          </p>
        </div>

        {/* Categories Pill list */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredConcepts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border">
          <span className="text-slate-400">לא נמצאו מושגים בקטגוריה זו.</span>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Card container */}
          <div className="relative w-full h-[360px] perspective group block">
            <motion.div
              onClick={handleFlip}
              className="relative w-full h-full transform-style-3d cursor-pointer"
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {/* Front Side (Term) */}
              <div className="absolute inset-0 w-full h-full bg-white rounded-3xl p-8 border-2 border-slate-100 shadow-md flex flex-col items-center justify-between backface-invisible">
                {/* Header indicators */}
                <div className="w-full flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                    {currentConcept?.category}
                  </span>
                  <span>
                    מושג {currentIndex + 1} מתוך {filteredConcepts.length}
                  </span>
                </div>

                {/* Term display */}
                <div className="text-center space-y-4">
                  <span className="text-[11px] text-indigo-600 font-black tracking-widest uppercase">
                    לחצו כדי להפוך
                  </span>
                  <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                    {currentConcept?.term}
                  </h3>
                  <p className="text-sm font-mono text-slate-400 font-semibold">
                    {currentConcept?.englishTerm}
                  </p>
                </div>

                {/* Footer instructions/status */}
                <div className="w-full flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
                    <span className="text-slate-500 font-medium">לחיצה על הכרטיס הופכת אותו</span>
                  </div>
                  {isKnown ? (
                    <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full">
                      <Check className="h-3.5 w-3.5" />
                      מסומן כסיכום שנלמד בהצלחה!
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold px-3 py-1 rounded-full">
                      <HelpCircle className="h-3.5 w-3.5" />
                      טרם סומק כנלמד
                    </span>
                  )}
                </div>
              </div>

              {/* Back Side (Definition) */}
              <div className="absolute inset-0 w-full h-full bg-slate-900 text-white rounded-3xl p-8 border-2 border-indigo-500/20 shadow-xl flex flex-col items-center justify-between rotate-y-180 backface-invisible">
                {/* Header indicators */}
                <div className="w-full flex items-center justify-between text-xs font-bold">
                  <span className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/30">
                    הגדרה וניתוח
                  </span>
                  <span className="text-slate-400">
                    מושג {currentIndex + 1} מתוך {filteredConcepts.length}
                  </span>
                </div>

                {/* Definition display */}
                <div className="w-full text-right space-y-4 max-h-[190px] overflow-y-auto custom-scrollbar px-2">
                  <h4 className="text-xl font-black text-amber-400 leading-tight">
                    {currentConcept?.term}
                  </h4>
                  <p className="text-sm md:text-base leading-relaxed text-indigo-50/90 font-medium">
                    {currentConcept?.definition}
                  </p>
                  <p className="text-[12px] text-slate-300 leading-relaxed border-t border-slate-800 pt-3">
                    {currentConcept?.explanation}
                  </p>
                  {currentConcept?.mnemonic && (
                    <div className="bg-amber-400/10 border border-amber-300/20 rounded-xl p-3 text-xs text-amber-300 mt-2">
                      <strong className="text-amber-200">עזר זיכרון:</strong> {currentConcept?.mnemonic}
                    </div>
                  )}
                </div>

                {/* Footer instructions/status */}
                <div className="w-full flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
                  <span className="text-slate-400 font-medium">לחצו להחזיר למושג</span>
                  <span className="text-slate-400 font-medium">{currentConcept?.subCategory}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Navigation Controls & Status Toggler */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Prev/Next Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="bg-white hover:bg-slate-50 text-slate-900 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors shadow-sm"
              >
                <ChevronRight className="h-6 w-6" /> {/* RTL is reversed, so chevronRight goes prev. Let's make it intuitive */}
              </button>
              <span className="text-sm font-bold text-slate-600 bg-slate-100 px-4 py-2 rounded-xl">
                {currentIndex + 1} / {filteredConcepts.length}
              </span>
              <button
                onClick={handleNext}
                className="bg-white hover:bg-slate-50 text-slate-900 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors shadow-sm"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            </div>

            {/* Re-learn status marking buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleMarkStatus(false)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold cursor-pointer transition-colors border ${
                  !isKnown
                    ? "bg-amber-500/10 text-amber-700 border-amber-300"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <AlertCircle className="h-4 w-4" />
                צריך/ה לשנן
              </button>

              <button
                onClick={() => handleMarkStatus(true)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold cursor-pointer transition-colors border ${
                  isKnown
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Check className="h-4 w-4" />
                אני יודע/ת את המושג!
              </button>
            </div>
          </div>

          {/* Tips section */}
          <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100 flex gap-4 text-xs leading-relaxed text-blue-900">
            <RefreshCw className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-blue-950 font-bold block mb-1">איך פועלות כרטיסיות השינון אצלנו?</strong>
              לחצו על הכרטיס הלבן כדי לסובב אותו ולחשוף את ההגדרה המלאה המאושרת לבגרות כולל הסבר מקיף של המורה. לאחר מכן, בחרו את הסטטוס שלכם לגבי המושג. הסיכומים שתסמנו כ&quot;יודע/ת&quot; ייצברו ישירות למד ההתקדמות הכללי שלכם בדף הבית ויישמרו לפעם הבאה שתיכנסו לאתר!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
