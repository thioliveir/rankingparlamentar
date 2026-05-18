import { motion } from 'motion/react';
import { Trophy, AlertCircle, ArrowRight } from 'lucide-react';
import { PARLIAMENTARY_RANKING, PARLIAMENTARY_RANKING_FEDERAL } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface SummaryProps {
  sphere: 'state' | 'federal';
}

export function SummaryHighlights({ sphere }: SummaryProps) {
  const data = sphere === 'state' ? PARLIAMENTARY_RANKING : PARLIAMENTARY_RANKING_FEDERAL;
  const topDefenders = data.filter(d => d.impact === 'Ally').slice(0, 3);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
      {/* Top Defenders */}
      <div className="lg:col-span-8 glass-card p-8 border-indigo-500/20 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[80px] -mr-32 -mt-32" />

        <div className="flex items-center justify-between mb-8 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-600/30">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tighter uppercase italic">Top 3 Defensores</h2>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Maior Fidelidade Municipalista</p>
            </div>
          </div>
          <button className="text-[10px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2 hover:text-white transition-colors group/btn">
            RANKING COMPLETO
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {topDefenders.map((dep, i) => (
            <motion.div
              key={dep.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 p-4 bg-slate-900/40 rounded-2xl border border-slate-800/50 hover:border-indigo-500/30 transition-all"
            >
              <div className="relative">
                <img src={dep.image} alt={dep.name} className="w-14 h-14 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all" />
                <div className="absolute -top-2 -left-2 w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center text-[10px] font-black text-white shadow-lg">
                  {i + 1}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-black text-white leading-tight uppercase">{dep.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">{dep.party}</span>
                  <div className="w-1 h-1 bg-slate-700 rounded-full" />
                  <span className="text-sm font-black text-emerald-400">{dep.score}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Critical Voting */}
      <div className="lg:col-span-4 glass-card p-8 border-rose-500/20 bg-rose-500/5">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-rose-600 rounded-2xl shadow-xl shadow-rose-600/30 animate-pulse">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tighter uppercase italic">Votação Crítica</h2>
            <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest">Impacto Imediato no FPM</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-black text-white leading-tight uppercase">
            {sphere === 'state' ? 'PL 45/2024: Reforma do ICMS' : 'PEC 01/2024: Pacto Federativo'}
          </h3>
          <p className="text-xs text-slate-400 font-medium leading-relaxed">
            {sphere === 'state'
              ? 'Esta proposta reduz a alíquota básica repassada aos municípios mineiros, podendo gerar uma perda de R$ 400M anuais.'
              : 'Proposta que redefine a partilha do bolo tributário nacional, com potencial de aumentar o repasse do FPM em 15%.'}
          </p>
          <div className="pt-4 border-t border-rose-500/20">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Orientação AMM</span>
              <span className={cn(
                "px-3 py-1 text-[10px] font-black rounded-lg border uppercase tracking-widest",
                sphere === 'state' ? "bg-rose-600/20 text-rose-400 border-rose-500/30" : "bg-emerald-600/20 text-emerald-400 border-emerald-500/30"
              )}>
                {sphere === 'state' ? 'CONTRA' : 'A FAVOR'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</span>
              <span className="text-white text-xs font-black uppercase tracking-widest">
                {sphere === 'state' ? 'EM PAUTA (ALMG)' : 'COMISSÃO (CÂMARA)'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
