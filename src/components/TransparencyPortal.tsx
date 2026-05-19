'use client';

import { motion } from 'motion/react';
import { PROJECT_LAWS, PROJECT_LAWS_FEDERAL } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { CheckCircle, Clock, Download, ExternalLink, FileText, Search, X } from 'lucide-react';

interface TransparencyProps {
  sphere: 'state' | 'federal';
}

export function TransparencyPortal({ sphere }: TransparencyProps) {
  const laws = sphere === 'state' ? PROJECT_LAWS : PROJECT_LAWS_FEDERAL;

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="relative overflow-hidden glass-card p-6 sm:p-14 border-slate-800/50">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] -ml-24 -mb-24" />

        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2 sm:px-6 sm:py-2.5 rounded-2xl bg-slate-900/50 border border-slate-800/50 mb-6 sm:mb-8"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Última Atualização</span>
              <span className="text-emerald-400 text-[10px] font-black uppercase tracking-widest ml-1">15/05/2026</span>
            </div>
            <div className="w-px h-3 bg-slate-800 hidden sm:block" />
            <div className="flex items-center gap-2.5">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Próxima Atualização</span>
              <span className="text-indigo-400 text-[10px] font-black uppercase tracking-widest ml-1">22/05/2026</span>
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-6 sm:mb-8 leading-[1.15] sm:leading-[1.1] tracking-tighter"
          >
            Acompanhamento de <br className="hidden sm:inline" />
            <span className="text-gradient">Projetos de Lei</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-lg leading-relaxed mb-8 sm:mb-10 max-w-2xl"
          >
            Acompanhe o histórico e o trâmite legislativo dos Projetos de Lei de interesse municipalista.
            Garantimos visibilidade total sobre as pautas que impactam diretamente os municípios mineiros.
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="w-full sm:w-auto justify-center px-6 py-3.5 sm:px-8 sm:py-4 bg-indigo-600 text-white text-sm sm:text-base font-bold rounded-2xl flex items-center gap-3 hover:bg-indigo-500 transition-all shadow-2xl shadow-indigo-600/30 active:scale-95 group">
              <Download className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-0.5 transition-transform" />
              Exportar Relatório Mensal
            </button>
            <button className="w-full sm:w-auto justify-center px-6 py-3.5 sm:px-8 sm:py-4 bg-slate-900 text-slate-200 border border-slate-800 text-sm sm:text-base font-bold rounded-2xl flex items-center gap-3 hover:bg-slate-800 transition-all active:scale-95">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
              Busca Avançada
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Laws */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-5">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] flex items-center gap-2.5">
              <div className="w-5 h-[1px] bg-indigo-500" />
              Projetos em Destaque
            </h3>
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
              {laws.length} Resultados
            </span>
          </div>

          <div className="space-y-4">
            {laws.map((law, index) => (
              <motion.div
                key={law.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="group glass-card p-6 sm:p-8 border-slate-800/40 cursor-pointer"
              >
                <div className="flex flex-col sm:flex-row gap-8 items-start justify-between">
                  <div className="space-y-4 flex-1 w-full">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-lg bg-indigo-600/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest border border-indigo-600/20">
                        {law.number}
                      </span>
                      <span className="text-slate-500 text-[10px] font-black uppercase tracking-[0.15em] ml-2">
                        {law.category}
                      </span>
                    </div>
                    <h4 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors leading-tight">
                      {law.title}
                    </h4>
                    <p className="text-slate-500 text-sm font-medium">
                      Proponente: <span className="text-slate-300">{law.author}</span>
                    </p>

                    {/* Progress Bar */}
                    <div className="pt-4 space-y-3">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Status do Trâmite</span>
                        <span className="text-xs font-black text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded-md">{law.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${law.progress}%` }}
                          transition={{ delay: 0.8, duration: 1.5, ease: "circOut" }}
                          className="h-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-400 relative"
                        >
                          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 items-end w-full sm:w-auto">
                    <div className={cn(
                      "flex items-center gap-2.5 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-colors",
                      law.status === 'Aprovado'
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    )}>
                      {law.status === 'Aprovado' ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                      {law.status}
                    </div>
                    <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      {law.date}
                    </div>
                    <button className="mt-4 p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-indigo-600/10 hover:text-indigo-400 transition-all group/btn active:scale-90">
                      <ExternalLink className="w-5 h-5 group-hover/btn:rotate-12 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info Panel */}
        <div className="space-y-6">
          <div className="glass-card p-8 border-slate-800/40 sticky top-28">
            <h3 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-indigo-500" />
              Quadro Resumo
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Projetos Monit.', count: 42, icon: FileText, color: 'text-blue-400', bg: 'bg-blue-400/10' },
                { label: 'Aprovados 2024', count: 12, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
                { label: 'Em Tramitação', count: 28, icon: Clock, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
                { label: 'Arquivados', count: 2, icon: X, color: 'text-slate-500', bg: 'bg-slate-500/10' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/50 border border-slate-800/50 group hover:border-slate-700 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={cn("p-2.5 rounded-xl", item.bg)}>
                      <item.icon className={cn("w-4 h-4", item.color)} />
                    </div>
                    <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">{item.label}</span>
                  </div>
                  <span className="text-white font-black text-lg">{item.count}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-800/50">
              <div className="bg-indigo-600/5 border border-indigo-500/10 p-5 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/10 rounded-full blur-xl -mr-8 -mt-8" />
                <p className="text-indigo-300 text-xs font-bold leading-relaxed relative z-10 italic">
                  "O acompanhamento das pautas municipalistas no Poder Legislativo é fundamental para a defesa da autonomia e do desenvolvimento dos municípios de Minas."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
