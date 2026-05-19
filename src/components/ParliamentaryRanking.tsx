"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Search,
  Filter,
  MapPin,
  TrendingUp,
  TrendingDown,
  Minus,
  Medal,
  AlertTriangle,
} from "lucide-react";
import {
  PARLIAMENTARY_RANKING,
  PARLIAMENTARY_RANKING_FEDERAL,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

interface RankingProps {
  sphere: "state" | "federal";
}

export function ParliamentaryRanking({ sphere }: RankingProps) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedRegion, setSelectedRegion] = React.useState("Todas");

  const data =
    sphere === "state" ? PARLIAMENTARY_RANKING : PARLIAMENTARY_RANKING_FEDERAL;

  const regions =
    sphere === "state"
      ? [
          "Todas",
          "Triângulo Mineiro",
          "Norte de Minas",
          "Sul de Minas",
          "Zona da Mata",
          "Região Central",
          "Vale do Jequitinhonha",
        ]
      : ["Todas", "Federal - MG"];

  const filteredDeputies = data.filter((dep) => {
    const matchesSearch =
      dep.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dep.party.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion =
      selectedRegion === "Todas" || dep.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="space-y-8">
      {/* Search and Filters Bar */}
      <div className="glass-card p-6 border-slate-800/50 flex flex-col md:flex-row gap-6 items-center">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
          <input
            type="text"
            placeholder="Pesquisar parlamentar ou partido..."
            className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-white text-sm font-bold focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-600"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64 group">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-white text-sm font-bold appearance-none focus:outline-none focus:border-indigo-500/50 transition-all"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <button className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white hover:border-slate-700 transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Ranking List */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {filteredDeputies.map((dep, index) => (
          <motion.div
            key={dep.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass-card p-6 border-slate-800/50 hover:border-indigo-500/30 group transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                {/* Profile and Rank Badge */}
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-slate-800 group-hover:border-indigo-500/50 transition-all">
                    <img
                      src={dep.image}
                      alt={dep.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className={cn(
                      "absolute -top-3 -left-3 w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shadow-2xl border border-white/10",
                      dep.position <= 3
                        ? "bg-amber-500 text-white"
                        : "bg-slate-800 text-slate-400",
                    )}
                  >
                    #{dep.position}
                  </div>
                </div>

                {/* Identity and Termômetro */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                    <h3 className="text-xl font-black text-white truncate uppercase tracking-tighter italic">
                      {dep.name}
                    </h3>
                    <div
                      className={cn(
                        "flex items-center gap-2 px-3 py-1 rounded-full border text-[9px] font-black uppercase tracking-widest w-fit",
                        dep.impact === "Ally"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : "bg-rose-500/10 text-rose-400 border-rose-500/20",
                      )}
                    >
                      {dep.impact === "Ally" ? (
                        <Medal className="w-3 h-3" />
                      ) : (
                        <AlertTriangle className="w-3 h-3" />
                      )}
                      {dep.impact === "Ally"
                        ? "Aliado Municipalista"
                        : "Alvo de Alerta"}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    <span>{dep.party}</span>
                    <div className="w-1 h-1 bg-slate-800 rounded-full" />
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3" />
                      {dep.region}
                    </span>
                  </div>
                </div>
              </div>

              {/* Global Score */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t border-slate-800/30 sm:border-0 pt-3 sm:pt-0 mt-2 sm:mt-0 text-right">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest sm:mb-1">
                  Pontuação
                </p>
                <div className="flex items-center justify-end gap-2">
                  {dep.trend === "up" && (
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  )}
                  {dep.trend === "down" && (
                    <TrendingDown className="w-4 h-4 text-rose-500" />
                  )}
                  {dep.trend === "neutral" && (
                    <Minus className="w-4 h-4 text-slate-500" />
                  )}
                  <span
                    className={cn(
                      "text-3xl font-black tracking-tighter",
                      dep.score >= 80
                        ? "text-emerald-400"
                        : dep.score >= 50
                          ? "text-amber-400"
                          : "text-rose-400",
                    )}
                  >
                    {dep.score}
                  </span>
                </div>
              </div>
            </div>

            {/* Performance Indicators Grid */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-6 border-t border-slate-800/50">
              {[
                {
                  label: "Votações",
                  val: dep.indicators.votes,
                  color: "indigo",
                },
                {
                  label: "Emendas",
                  val: dep.indicators.amendments,
                  color: "blue",
                },
                {
                  label: "Projetos",
                  val: dep.indicators.projects,
                  color: "violet",
                },
              ].map((ind) => (
                <div key={ind.label} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">
                      {ind.label}
                    </span>
                    <span className="text-xs font-black text-white">
                      {ind.val}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${ind.val}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={cn(
                        "h-full rounded-full",
                        ind.val >= 70
                          ? "bg-emerald-500"
                          : ind.val >= 40
                            ? "bg-amber-500"
                            : "bg-rose-500",
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
