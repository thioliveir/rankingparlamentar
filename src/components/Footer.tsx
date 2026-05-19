import { Globe, Link, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 bg-slate-950 border-t border-slate-800/50 pt-24 pb-12 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] -mb-64 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          <div className="md:col-span-5 space-y-8">
            <div className="flex items-center gap-3 md:gap-4">
              <img
                src="/logo_amm_branca.svg"
                alt="AMM Logo"
                className="h-9 md:h-12 w-auto shrink-0"
              />
              <div className="border-l border-slate-800/50 pl-3 md:pl-4 py-1">
                <h2 className="text-base sm:text-lg md:text-xl font-black tracking-tighter text-white uppercase leading-tight">
                  Ranking Parlamentar
                  <br />
                  <span className="text-indigo-400">Municipalista Mineiro</span>
                </h2>
              </div>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed max-w-md font-medium">
              Acompanhamento estratégico do desempenho legislativo em prol dos
              municípios de Minas Gerais. Transparência e defesa dos interesses
              municipalistas.
            </p>
            <div className="flex gap-3">
              {[Globe, Link, Mail].map((Icon, i) => (
                <button
                  key={i}
                  className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-slate-500 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all active:scale-90 group"
                >
                  <Icon className="w-6 h-6 transition-transform group-hover:scale-110" />
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-8">
            <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.25em] flex items-center gap-3">
              <div className="w-4 h-[1px] bg-indigo-500" />
              Recursos
            </h4>
            <ul className="space-y-5">
              {[
                "Ranking Parlamentar",
                "Projetos de Lei (PLs)",
                "Perfil dos Deputados",
                "Pautas Municipalistas",
                "AMM em Ação",
              ].map((item) => (
                <li key={item}>
                  <button className="text-slate-500 text-sm font-bold hover:text-indigo-400 transition-colors flex items-center gap-2 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-indigo-500 transition-colors" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-8">
            <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.25em] flex items-center gap-3">
              <div className="w-4 h-[1px] bg-indigo-500" />
              Contato Institucional
            </h4>
            <div className="glass-card p-8 border-slate-800/50 space-y-6">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  Sede Administrativa
                </p>
                <p className="text-white font-bold text-sm">
                  Av. Raja Gabaglia, 385, Cidade Jardim – Belo Horizonte/MG CEP:
                  30380-090
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  Central de Atendimento
                </p>
                <p className="text-indigo-400 font-black text-xl tracking-tighter">
                  (31) 2125-2400
                </p>
              </div>
              <button className="w-full py-4 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-900 hover:text-white transition-all group">
                Suporte Técnico
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/50 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 text-center md:text-left">
          <p>
            © 2026 Associação Mineira de Municípios. Todos os direitos
            reservados.
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <span className="hover:text-slate-400 cursor-pointer transition-colors">
              Privacidade
            </span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">
              Termos
            </span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">
              Compliance
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
