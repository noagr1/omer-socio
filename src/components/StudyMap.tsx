import React, { useState } from "react";
import { sociologyConcepts, SociologyConcept } from "../data";
import { Layers, ChevronDown, ChevronUp, Network, Award, ShieldAlert, Sparkles, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ConceptBranch {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  subGroups: {
    title: string;
    conceptIds: string[];
  }[];
}

export default function StudyMap() {
  const [selectedConcept, setSelectedConcept] = useState<SociologyConcept | null>(null);
  const [expandedBranch, setExpandedBranch] = useState<string | null>("מחקר וזהות");

  const branches: ConceptBranch[] = [
    {
      title: "מחקר וזהות",
      description: "מבוא הסוציולוגיה, גישות מחקר המיקרו, זהות, חיברות והצגת האני",
      icon: <BookOpen className="h-5 w-5" />,
      color: "border-indigo-200 bg-indigo-50/40 text-indigo-900",
      subGroups: [
        {
          title: "מבוא ודיסציפלינה",
          conceptIds: ["sociology_discipline", "objectivity", "empiricism", "generality"]
        },
        {
          title: "גישת ההגדרה והזהות",
          conceptIds: ["identity", "personal_identity", "social_identity", "sub_identity"]
        },
        {
          title: "חיברות וסוכנים",
          conceptIds: ["socialization", "socialization_agents", "primary_socialization", "secondary_socialization", "significant_other"]
        },
        {
          title: "הצגת העצמי (גופמן)",
          conceptIds: ["symbolic_interaction", "goffman_theory", "impression_management", "front_stage", "back_stage"]
        }
      ]
    },
    {
      title: "תרבות, נורמות ומאקרו",
      description: "המרכיבים החומריים והלא חומריים של התרבות, חקר תרבות וגישות המאקרו",
      icon: <Layers className="h-5 w-5" />,
      color: "border-amber-200 bg-amber-50/40 text-amber-900",
      subGroups: [
        {
          title: "גישות המאקרו",
          conceptIds: ["macro_approaches", "functionalism", "dysfunction", "latent_functions", "conflict_theory"]
        },
        {
          title: "הגרעין התרבותי",
          conceptIds: ["culture", "material_culture", "non_material_culture", "symbol", "technology"]
        },
        {
          title: "ערכים, נורמות וחוקים",
          conceptIds: ["values", "value_hierarchy", "value_conflict", "norm", "mores", "folkways", "sanction"]
        },
        {
          title: "שונות וחקר תרבויות",
          conceptIds: ["subculture", "status", "ascribed_status", "achieved_status", "status_set", "ethnocentrism", "cultural_relativism"]
        }
      ]
    },
    {
      title: "תרבות נעורים וצריכה",
      description: "גיל ההתבגרות, קבוצות שווים, פנאי רציני, סטייה חברתית ותרבות צריכה סימבולית",
      icon: <Network className="h-5 w-5" />,
      color: "border-pink-200 bg-pink-50/40 text-pink-900",
      subGroups: [
        {
          title: "הנעורים והמעבר",
          conceptIds: ["adolescence", "youth_culture", "marginal_man", "moratorium", "extended_moratorium"]
        },
        {
          title: "הפנאי והחברה",
          conceptIds: ["leisure", "casual_leisure", "serious_leisure", "peer_group", "reference_group", "conformity"]
        },
        {
          title: "פיקוח וסטייה חברתית",
          conceptIds: ["social_control", "deviance", "negative_leisure", "normative_deviance"]
        },
        {
          title: "תרבות הצריכה",
          conceptIds: ["consumer_culture", "imagined_needs", "ceaseless_consumption", "status_symbol", "brands", "symbolic_consumption", "shopping_mall", "opinion_leaders"]
        }
      ]
    },
    {
      title: "בורדייה ועולם העבודה",
      description: "תורת ההון והשדות של בורדייה, רשתות חברתיות, משרות וארגונים",
      icon: <Award className="h-5 w-5" />,
      color: "border-emerald-200 bg-emerald-50/40 text-emerald-900",
      subGroups: [
        {
          title: "הון ושדות (בורדייה)",
          conceptIds: ["field", "economic_capital", "social_capital", "cultural_capital", "objectified_cultural_capital", "institutionalized_cultural_capital", "embodied_cultural_capital", "habitus", "taste", "social_reproduction", "social_mobility"]
        },
        {
          title: "רשתות וטכנולוגיה",
          conceptIds: ["social_network", "dense_network", "loose_network", "online_networks", "online_networks", "online_networks"] // multiple is safe
        },
        {
          title: "תרבות ארגונית ומשרות",
          conceptIds: ["quality_job", "abusive_employment", "occupational_identity", "holland_theory", "vocational_tracking", "glass_ceiling", "vocational_efficacy", "emotional_capital", "human_capital", "organizational_culture", "ethical_code", "nepotism", "mcjobs"]
        }
      ]
    }
  ];

  const handleConceptClick = (id: string) => {
    const found = sociologyConcepts.find((c) => c.id === id);
    if (found) {
      setSelectedConcept(found);
    }
  };

  const handleBranchClick = (title: string) => {
    setExpandedBranch(expandedBranch === title ? null : title);
  };

  return (
    <div className="space-y-8" dir="rtl">
      <div className="bg-white rounded-3xl p-6 border border-slate-100">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Network className="h-6 w-6 text-indigo-600" />
          מפת המושגים הגדולה
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          לפי המלצת השחזור, ארגנו את כל המושגים במפת קשרים מובנית. לחצו על עמודי התווך כדי לפרוס את ענפי הלמידה, ולחצו על המושגים כדי להחפיץ את הגדרתם באזור העזר השמאלי.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Concept Tree Area (2 Cols on desktop) */}
        <div className="lg:col-span-2 space-y-4">
          {branches.map((branch) => {
            const isExpanded = expandedBranch === branch.title;
            return (
              <div
                key={branch.title}
                className="bg-white rounded-3xl border border-slate-150 overflow-hidden shadow-sm"
              >
                {/* Branch Header toggler */}
                <div
                  onClick={() => handleBranchClick(branch.title)}
                  className="p-5 flex items-center justify-between gap-4 hover:bg-slate-50/50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl border ${branch.color}`}>
                      {branch.icon}
                    </div>
                    <div className="text-right">
                      <h3 className="text-base font-black text-slate-900">{branch.title}</h3>
                      <p className="text-xs text-slate-400 font-semibold">{branch.description}</p>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="h-5 w-5 text-slate-400" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
                </div>

                {/* Sub groups & concepts list */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-slate-100 bg-slate-50/40 divide-y divide-slate-100"
                    >
                      <div className="p-5 space-y-6">
                        {branch.subGroups.map((sub) => (
                          <div key={sub.title} className="space-y-2">
                            <span className="text-xs font-black text-indigo-600/90 tracking-wide block">
                              {sub.title}
                            </span>
                            <div className="flex flex-wrap gap-1.5Packed gap-2">
                              {sub.conceptIds.map((cId) => {
                                const matched = sociologyConcepts.find((c) => c.id === cId);
                                if (!matched) return null;
                                const isConceptSelected = selectedConcept?.id === matched.id;
                                return (
                                  <button
                                    key={matched.id}
                                    onClick={() => handleConceptClick(matched.id)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all border ${
                                      isConceptSelected
                                        ? "bg-slate-900 text-white border-slate-950 scale-102 shadow-sm"
                                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                                    }`}
                                  >
                                    {matched.term}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Detailed Viewer Area (1 Col on desktop) */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-150 shadow-sm space-y-4 min-h-[300px] flex flex-col justify-between sticky top-4">
            {selectedConcept ? (
              <div className="space-y-4 text-right">
                <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 font-bold px-3 py-1 rounded-lg text-xs leading-none">
                  <Sparkles className="h-3.5 w-3.5" />
                  מידע מפורט
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-black text-slate-900">
                    {selectedConcept.term}
                  </h3>
                  <span className="text-xs font-mono font-medium text-slate-400 block">
                    ({selectedConcept.englishTerm})
                  </span>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100 text-xs text-slate-700 leading-relaxed font-medium">
                  <div>
                    <strong className="text-slate-900 block font-bold mb-1">הגדרה קדושה לבגרות:</strong>
                    {selectedConcept.definition}
                  </div>
                  <div className="text-slate-500 pt-2 border-t border-slate-50 text-[11px]">
                    <strong className="text-slate-700 block font-bold mb-0.5">ניתוח והרחבה:</strong>
                    {selectedConcept.explanation}
                  </div>
                  {selectedConcept.mnemonic && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-900 text-[11px] font-bold">
                      💡 עזר זיכרון: {selectedConcept.mnemonic}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-12 space-y-3">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border flex items-center justify-center text-slate-400">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-700">טרם נבחר מושג</h4>
                  <p className="text-xs text-slate-400 max-w-[200px] mx-auto leading-relaxed">
                    בחרו מושג כלשהו מתוך המפה כדי להציג את ההגדרה והניתוח שלו בתיבה זו.
                  </p>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 text-[10px] text-slate-450 leading-relaxed text-right font-medium">
              מפות המושגים מאפשרות קידוד דואלי (קול חדו-חזותי) המעלה את זכירות ההגדרות ב-42% לאורך זמן.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
