import React, { useState } from "react";
import { sociologyConcepts, SociologyConcept } from "../data";
import { Search, BookOpen, GraduationCap, Flame, Star, Compass, Play, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DashboardProps {
  onSelectTab: (tab: string) => void;
  knownCount: number;
  totalConcepts: number;
}

export default function Dashboard({ onSelectTab, knownCount, totalConcepts }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("הכל");
  const [featuredTermIdx, setFeaturedTermIdx] = useState(3); // Defaults to ethnocentrism or another key term

  const categories = ["הכל", "תרבות נעורים וצריכה", "עולם העבודה וארגונים", "גלובליזציה", "דיסציפלינה סוציולוגית"];

  const filteredConcepts = sociologyConcepts.filter((c) => {
    const matchesSearch =
      c.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.englishTerm.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.definition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "הכל" || c.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const knownPercentage = Math.round((knownCount / totalConcepts) * 100) || 0;

  // Let the user cycle concepts or view a high-fidelity one
  const featuredConcept = sociologyConcepts[featuredTermIdx] || sociologyConcepts[0];

  const handleNextFeatured = () => {
    setFeaturedTermIdx((prev) => (prev + 1) % sociologyConcepts.length);
  };

  return (
    <div className="space-y-8" dir="rtl">
      
      {/* ================= BENTO GRID CORE SECTION ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Box 1: Col-span 8 - Active Concept (Definition focus) */}
        <div className="lg:col-span-8 bg-white rounded-3xl border-2 border-indigo-100 shadow-sm flex flex-col justify-between overflow-hidden">
          <div className="bg-indigo-50 p-4 border-b border-indigo-100 flex justify-between items-center">
            <span className="text-indigo-600 font-extrabold text-xs tracking-wider flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
              כרטיסייה מומלצת פעילה: {featuredConcept.category}
            </span>
            <button 
              onClick={handleNextFeatured}
              className="text-xs text-slate-400 hover:text-indigo-600 font-bold underline cursor-pointer"
            >
              החלף מושג אקראי ↻
            </button>
          </div>

          <div className="flex-grow flex flex-col items-center justify-center p-8 sm:p-12 text-center min-h-[220px]">
            <div className="text-xs font-bold text-indigo-400 mb-2 uppercase tracking-widest">
              מושג חובה בבגרות
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-4 tracking-tight">
              {featuredConcept.term}
            </h2>
            <p className="text-xs font-mono font-bold text-slate-400 mb-4">
              ({featuredConcept.englishTerm})
            </p>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-medium">
              {featuredConcept.definition}
            </p>
            {featuredConcept.mnemonic && (
              <span className="mt-3 text-xs bg-amber-50 text-amber-800 font-bold px-3 py-1 rounded-lg border border-amber-200">
                💡 עזר זיכרון: {featuredConcept.mnemonic}
              </span>
            )}
          </div>

          {/* Action buttons mirroring the design mockup */}
          <div className="p-4 sm:p-6 flex flex-wrap justify-center gap-4 bg-slate-50/80 border-t border-slate-100">
            <button 
              onClick={() => onSelectTab("flashcards")}
              className="px-6 py-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-extrabold cursor-pointer transition-colors"
            >
              פתח בכרטיסיות המלאות
            </button>
            <button 
              onClick={handleNextFeatured}
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-black shadow-lg shadow-emerald-100 cursor-pointer transition-colors"
            >
              המשך למושג הבא! ➔
            </button>
          </div>
        </div>

        {/* Box 2: Col-span 4 - Concept Master game banner */}
        <div 
          onClick={() => onSelectTab("matching")}
          className="lg:col-span-4 bg-indigo-900 rounded-3xl p-6 text-white flex flex-col justify-between shadow-xl shadow-indigo-100 relative overflow-hidden group hover:scale-[1.01] transition-all cursor-pointer min-h-[280px]"
        >
          <div className="relative z-10 space-y-2">
            <span className="bg-indigo-800 text-indigo-200 px-2.5 py-1 rounded-lg text-[10px] font-bold inline-block">
              ⏱️ אתגר מהיר
            </span>
            <h3 className="text-2xl font-black tracking-tight mt-1">אתגר המושגים</h3>
            <p className="text-indigo-200 text-xs leading-relaxed">
              משחק זיכרון מהיר ואינטראקטיבי: התאימו בין המושג הסוציולוגי להגדרתו המדויקת במינימום שניות!
            </p>
          </div>

          <div className="flex justify-between items-end relative z-10 pt-6">
            <div className="text-3xl font-black">
              מרוץ המרחב
              <span className="text-[10px] font-bold block text-indigo-300 mt-0.5">
                שברו את שיא המהירות שלכם
              </span>
            </div>
            <div className="w-12 h-12 bg-indigo-800 hover:bg-indigo-700/80 rounded-full border-4 border-indigo-400/50 flex items-center justify-center font-black text-xs transition-colors">
              שחק
            </div>
          </div>
          {/* Back glows consistent with beautiful AI-Design patterns */}
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-indigo-800 rounded-full blur-3xl opacity-50" />
          <div className="absolute top-2 -left-4 w-16 h-16 bg-pink-500 rounded-full blur-2xl opacity-20" />
        </div>

        {/* Box 3: Col-span 4 - Recent concepts statuses */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm min-h-[220px]">
          <h3 className="font-extrabold text-sm text-slate-700 mb-3 flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full" />
            מושגים אחרונים לתרגול
          </h3>
          <div className="space-y-2.5">
            <div className="p-2.5 bg-slate-50 rounded-xl flex justify-between items-center border border-slate-100">
              <span className="text-xs font-extrabold text-slate-800">פוסט-מודרניזם</span>
              <span className="text-[9px] bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-md font-bold">שולט</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl flex justify-between items-center border border-slate-100">
              <span className="text-xs font-extrabold text-slate-800">סוציאליזציה</span>
              <span className="text-[9px] bg-amber-100 text-amber-700 px-2.5 py-1 rounded-md font-bold">בתרגול</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl flex justify-between items-center border border-slate-100">
              <span className="text-xs font-extrabold text-slate-800">סטטוס הישגי</span>
              <span className="text-[9px] bg-slate-200 text-slate-600 px-2.5 py-1 rounded-md font-bold">טרם שנלמד</span>
            </div>
          </div>
        </div>

        {/* Box 4: Col-span 4 - Learning status info */}
        <div 
          onClick={() => onSelectTab("flashcards")}
          className="lg:col-span-4 bg-emerald-50 rounded-3xl border border-emerald-200 p-6 flex flex-col justify-between cursor-pointer hover:bg-emerald-100/50 transition-all min-h-[220px]"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-sm">
              🏆
            </div>
            <div>
              <h4 className="font-black text-emerald-900 text-sm">מצב לימוד: מרתון</h4>
              <p className="text-emerald-700 text-xs mt-0.5">סנכרן את הכרטיסיות על פני זמן</p>
            </div>
          </div>

          <div className="space-y-2 pt-4">
            <div className="flex justify-between items-center text-xs text-emerald-800 font-bold">
              <span>הספק שלב ראשון</span>
              <span>{knownPercentage}%</span>
            </div>
            <div className="w-full h-2.5 bg-emerald-200/60 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-600 transition-all duration-700" 
                style={{ width: `${knownPercentage}%` }}
              />
            </div>
            <span className="text-[10px] text-emerald-850/80 font-bold block pt-1">
              שיננת בהצלחה {knownCount} מתוך {totalConcepts} מושגים!
            </span>
          </div>
        </div>

        {/* Box 5: Col-span 4 - Strengths / Weaknesses summary list */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-center gap-3 shadow-sm min-h-[220px]">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mb-1">אנליטיקה קוגניטיבית</span>
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
            <span className="text-xs font-bold text-slate-700">פרקים חזקים: תרבות וערכים מורכבים</span>
          </div>
          <div className="flex items-center gap-3 pt-1">
            <div className="w-2.5 h-2.5 bg-rose-500 rounded-full" />
            <span className="text-xs font-bold text-slate-700">פרקים חלשים: מוסדות ועולם העבודה של בורדייה</span>
          </div>
          <div className="pt-3 border-t border-slate-100 text-[10px] text-slate-400 font-semibold leading-relaxed">
            מומלץ להיכנס ללשונית &quot;מפת השאלות&quot; לצפייה בקורלציות המחקר שיופיעו בבגרות.
          </div>
        </div>

      </div>

      {/* ================= LOWER DICTIONARY & SEARCH ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        
        {/* Concepts Quick Searcher */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Compass className="h-6 w-6 text-indigo-600" />
              מילון מושגים מהיר
            </h2>
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="חיפוש חופשי של מושג, הגדרה..."
                className="w-full pl-4 pr-11 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-950 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow shadow-sm"
              />
            </div>
          </div>

          {/* Topic Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                  activeCategory === cat
                    ? "bg-slate-950 text-white border-slate-950 shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Scrollable list of concepts matching search */}
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredConcepts.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
                <span className="text-slate-400 text-lg">לא נמצאו מושגים העונים על החיפוש הנוכחי</span>
              </div>
            ) : (
              filteredConcepts.map((concept) => (
                <div
                  key={concept.id}
                  className="bg-white rounded-2xl p-5 border border-slate-100 hover:border-indigo-500/20 hover:shadow-md transition-all space-y-2 group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 flex items-baseline gap-2">
                        {concept.term}
                        <span className="text-xs font-mono font-medium text-slate-400 group-hover:text-indigo-500 transition-colors">
                          ({concept.englishTerm})
                        </span>
                      </h4>
                      <span className="inline-block bg-slate-100 text-slate-600 text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1">
                        {concept.category} • {concept.subCategory}
                      </span>
                    </div>
                    {concept.mnemonic && (
                      <span className="bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold px-2.5 py-1 rounded-lg">
                        טיפ זיכרון: {concept.mnemonic}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed font-medium">
                    {concept.definition}
                  </p>
                  <p className="text-slate-500 text-xs leading-relaxed pt-1 border-t border-slate-50">
                    {concept.explanation}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pedagogical Guideline Panel (Right Col) */}
        <div className="space-y-6">
          <div className="bg-amber-50/60 rounded-3xl p-6 border border-amber-200/50 space-y-6">
            <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-amber-600" />
              מבוא פדגוגי: איך ללמוד?
            </h3>
            
            <p className="text-sm text-slate-800 leading-relaxed font-medium">
              לפי המלצות מורי המגמה לסיכום המיקוד בסוציולוגיה תשפ&quot;ו, שימוש בשיטות שינון מותאמות סגנון אישי יעניק לכם קיצור דרך משמעותי:
            </p>

            <ul className="space-y-4 text-xs text-slate-700 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-[10px]">
                  1
                </span>
                <div>
                  <strong className="text-slate-950">צמצום ומרקור:</strong> קיראו את המושגים הגדולים, צמצמו אותם להגדרות ליבה, ומסווגו אותם למפות המושגים.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-[10px]">
                  2
                </span>
                <div>
                  <strong className="text-slate-950">שינון קולי (אורלי):</strong> הקליטו את עצמכם מקריאים את ההגדרות פעמיים (פעם מהר ופעם לאט) והקשיבו לזה בריצה או בנסיעה.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-[10px]">
                  3
                </span>
                <div>
                  <strong className="text-slate-950">אסוציאציות מחשבתיות:</strong> חברו מילות קישור מפתיעות להגדרות מסובכות (למשל ראשי התיבות של הולנד: <strong className="text-amber-800">מביא ח&quot;ח</strong>).
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-[10px]">
                  4
                </span>
                <div>
                  <strong className="text-slate-950">לימוד שגריר (פעיל):</strong> הסבירו את המושג לבן משפחה או חבר. כשאתם מלמדים מישהו אחר - חקר מוח מוכיח שהחומר נרשם טוב פי 3!
                </div>
              </li>
            </ul>

            <div className="bg-amber-500/10 rounded-2xl p-4 border border-amber-500/15">
              <h4 className="text-xs font-bold text-amber-950 mb-1 flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-600" />
                איך לנתח תופעה במבחן?
              </h4>
              <p className="text-[11px] text-slate-800 leading-relaxed font-medium">
                לכל הגדרה בסוציולוגיה יש מספר מרכיבים בסיסיים. קיראו את אירוע המקרה במבחן, מרקרו את פרטיו וחברו אותם ישירות למרכיבי המושג (למשל: תרבות משנה מצריכה הוכחה של <strong>שייכות לתרבות הכללית</strong> פלוס <strong>מאפיינים ייחודיים</strong> כמו ערכים או סגנון חיים).
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
