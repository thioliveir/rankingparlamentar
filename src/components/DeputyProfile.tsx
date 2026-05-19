"use client";

import { motion } from "motion/react";
import {
  Award,
  Globe,
  Send,
  Camera,
  MessageSquare,
  Target,
  Users,
  Activity,
  CheckCircle2,
  XCircle,
  ChevronsLeftRight,
} from "lucide-react";
import {
  PARLIAMENTARY_RANKING,
  PARLIAMENTARY_RANKING_FEDERAL,
  MOCK_VOTES,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ProfileProps {
  sphere: "state" | "federal";
}

export function DeputyProfile({ sphere }: ProfileProps) {
  const ranking =
    sphere === "state" ? PARLIAMENTARY_RANKING : PARLIAMENTARY_RANKING_FEDERAL;
  const deputy = ranking[0]; // Example: showing the top ranked deputy for the sphere

  return (
    <div className="space-y-10">
      {/* Profile Banner */}
      <div className="flex flex-col xl:flex-row gap-10 items-stretch">
        {/* Profile Card */}
        <div className="xl:w-[400px] glass-card border-slate-800/50 overflow-hidden flex flex-col shadow-2xl">
          <div className="relative h-80 overflow-hidden group">
            <motion.img
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "circOut" }}
              src={deputy.image}
              alt={deputy.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent" />
            <div className="absolute top-6 right-6 bg-indigo-600 p-3 rounded-2xl shadow-2xl shadow-indigo-600/40 border border-white/10">
              <Award className="w-6 h-6 text-white" />
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-3 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2 bg-slate-950/50 backdrop-blur-md w-fit px-3 py-1 rounded-lg border border-indigo-500/20">
                <span>{deputy.party}</span>
                <div className="w-1 h-1 bg-indigo-500/50 rounded-full" />
                <span>{deputy.region}</span>
              </div>
              <h2 className="text-3xl font-black text-white leading-[1.1] tracking-tighter uppercase italic">
                {deputy.name}
              </h2>
            </div>
          </div>

          <div className="p-8 space-y-8 flex-1 bg-slate-900/40">
            <div className="grid grid-cols-2 gap-4 py-8 border-y border-slate-800/50">
              <div className="text-center">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">
                  Score AMM
                </p>
                <p className="text-4xl font-black text-emerald-400 tracking-tighter">
                  {deputy.score}
                </p>
              </div>
              <div className="text-center border-l border-slate-800">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">
                  Impacto
                </p>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-xs font-black text-white uppercase tracking-tighter italic">
                    ALIADO
                  </span>
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button className="w-full py-5 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/30 active:scale-95 group">
                <MessageSquare className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                COBRAR POSICIONAMENTO
              </button>
              <div className="flex justify-center gap-3">
                {[Send, Camera, Globe].map((Icon, i) => (
                  <button
                    key={i}
                    className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-slate-500 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all active:scale-90"
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Stats & Voting History */}
        <div className="flex-1 space-y-8">
          {/* Main Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-10 border-slate-800/40 space-y-8 group">
              <div className="flex items-center justify-between">
                <div className="p-4 bg-blue-500/10 rounded-2xl group-hover:scale-110 transition-transform border border-blue-500/20">
                  <Target className="w-7 h-7 text-blue-400" />
                </div>
                <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-lg">
                  Fidelidade Alta
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-black text-white tracking-tighter uppercase leading-tight italic">
                  Missão Legislativa
                </h3>
                <p className="text-slate-400 text-base leading-relaxed font-medium">
                  Atuação focada no fortalecimento do FPM e emendas
                  parlamentares diretas para saúde básica.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800/50 flex gap-10">
                <div>
                  <p className="text-2xl font-black text-white leading-none">
                    {deputy.indicators.votes}%
                  </p>
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-2">
                    Votos com AMM
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white leading-none">
                    {deputy.indicators.amendments}%
                  </p>
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-2">
                    Emendas/Propostas
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card p-10 border-slate-800/40 space-y-8 group">
              <div className="flex items-center justify-between">
                <div className="p-4 bg-indigo-500/10 rounded-2xl group-hover:scale-110 transition-transform border border-indigo-500/20">
                  <Users className="w-7 h-7 text-indigo-400" />
                </div>
                <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-lg">
                  Impacto Regional
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-black text-white tracking-tighter uppercase leading-tight italic">
                  Base Eleitoral
                </h3>
                <p className="text-slate-400 text-base leading-relaxed font-medium">
                  Concentra 70% das suas emendas no {deputy.region}, atendendo
                  24 prefeituras.
                </p>
              </div>
              <div className="flex -space-x-3 pt-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-xl border-2 border-slate-950 bg-slate-800 bg-center bg-cover shadow-2xl overflow-hidden hover:scale-110 transition-transform cursor-pointer"
                    style={{
                      backgroundImage: `url('https://i.pravatar.cc/100?img=${i + 40}')`,
                    }}
                  />
                ))}
                <div className="w-10 h-10 rounded-xl border-2 border-slate-950 bg-slate-900 flex items-center justify-center text-[10px] font-black text-slate-500 hover:text-white transition-colors">
                  +19
                </div>
              </div>
            </div>
          </div>

          {/* Voting History Component - Key requirement */}
          <div className="glass-card border-slate-800/40 overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-800/50 flex items-center justify-between bg-slate-900/30">
              <div>
                <h3 className="text-white font-black uppercase tracking-[0.2em] text-[11px] flex items-center gap-3 italic">
                  <Activity className="w-5 h-5 text-indigo-500" />
                  Histórico de Votações vs Orientação AMM
                </h3>
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mt-1">
                  Últimas 5 matérias de impacto municipalista
                </p>
              </div>
              <span className="px-4 py-1.5 bg-slate-950 border border-slate-800 rounded-full text-[9px] font-black text-slate-500 uppercase tracking-[0.15em]">
                Legislatura 2024.1
              </span>
            </div>

            {/* Mobile Horizontal Scroll Indicator */}
            <div className="px-6 py-3.5 bg-linear-to-r from-indigo-950/20 via-slate-900/30 to-indigo-950/20 border-b border-slate-800/30 flex items-center justify-center gap-3 md:hidden">
              <div className="relative w-12 h-6 rounded-full bg-slate-950 border border-slate-800/80 flex items-center px-1">
                <motion.div
                  animate={{ 
                    x: [0, 24, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                  }}
                  className="w-4 h-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-[0_0_8px_rgba(99,102,241,0.5)] flex items-center justify-center"
                >
                  <ChevronsLeftRight className="w-2.5 h-2.5 text-white" />
                </motion.div>
              </div>
              <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">
                Arraste para ver a tabela completa
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900/20">
                    <th className="px-10 py-5 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-slate-800/50">
                      Matéria / Projeto
                    </th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-slate-800/50 text-center">
                      Voto Deputado
                    </th>
                    <th className="px-6 py-5 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-slate-800/50 text-center">
                      Orientação AMM
                    </th>
                    <th className="px-10 py-5 text-[10px] font-black text-slate-600 uppercase tracking-widest border-b border-slate-800/50 text-right">
                      Fidelidade
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/30">
                  {MOCK_VOTES.map((vote, i) => (
                    <tr
                      key={i}
                      className="hover:bg-slate-900/30 transition-colors"
                    >
                      <td className="px-10 py-6">
                        <div className="flex flex-col">
                          <span className="text-white font-black text-sm uppercase tracking-tight">
                            {vote.project}
                          </span>
                          <span className="text-[10px] font-bold text-slate-600 mt-1">
                            {vote.date}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-6 text-center">
                        <span
                          className={cn(
                            "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border whitespace-nowrap",
                            vote.deputyVote === "Favor"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                              : "bg-rose-500/10 text-rose-400 border-rose-500/20",
                          )}
                        >
                          {vote.deputyVote === "Favor" ? "A FAVOR" : "CONTRA"}
                        </span>
                      </td>
                      <td className="px-6 py-6 text-center">
                        <span
                          className={cn(
                            "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border whitespace-nowrap",
                            vote.ammOrientation === "Favor"
                              ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                              : "bg-rose-500/10 text-rose-400 border-rose-500/20",
                          )}
                        >
                          {vote.ammOrientation === "Favor"
                            ? "A FAVOR"
                            : "CONTRA"}
                        </span>
                      </td>
                      <td className="px-10 py-6 text-right">
                        {vote.deputyVote === vote.ammOrientation ? (
                          <div className="flex items-center justify-end gap-2 text-emerald-400 whitespace-nowrap">
                            <span className="text-xs font-black uppercase italic">
                              FIEL
                            </span>
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-2 text-rose-400 whitespace-nowrap">
                            <span className="text-xs font-black uppercase italic">
                              DIVERGENTE
                            </span>
                            <XCircle className="w-5 h-5 shrink-0" />
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
