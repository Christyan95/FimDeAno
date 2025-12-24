import React, { useState, useEffect } from 'react';
import { 
  Cpu, Sprout, Network, Zap, Code, Terminal, 
  Wifi, Share2, Rocket, Monitor, Gift, ArrowRight, Heart 
} from 'lucide-react';

// --- Componentes Auxiliares ---

// Componente de Fundo "Matrix Nature" (Binários e Folhas)
const TechBackground = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    // Mistura de elementos Tech (0, 1, <>) e Natureza (Folhas)
    const count = 60;
    const newItems = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: -20,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 10,
      size: Math.random() * 14 + 8,
      type: Math.random() > 0.7 ? 'leaf' : 'code', 
      content: Math.random() > 0.5 ? '1' : '0',
      opacity: Math.random() * 0.5 + 0.1,
    }));
    setItems(newItems);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 font-mono">
      {items.map((item) => (
        <div
          key={item.id}
          className={`absolute ${item.type === 'leaf' ? 'text-emerald-400' : 'text-emerald-500/40'}`}
          style={{
            left: `${item.left}%`,
            top: `-20px`,
            fontSize: `${item.size}px`,
            opacity: item.opacity,
            animation: `matrixFall ${item.duration}s linear ${item.delay}s infinite`,
            textShadow: item.type === 'code' ? '0 0 5px rgba(16, 185, 129, 0.5)' : 'none'
          }}
        >
          {item.type === 'leaf' ? <Sprout size={item.size} /> : item.content}
        </div>
      ))}
    </div>
  );
};

// --- Componente Principal ---

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [visibleSections, setVisibleSections] = useState(0);

  const handleOpen = () => {
    // Simula um carregamento de sistema antes de abrir
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setIsOpen(true);
        // Sequência de animação dos textos
        setTimeout(() => setVisibleSections(1), 500);
        setTimeout(() => setVisibleSections(2), 1200);
        setTimeout(() => setVisibleSections(3), 2000);
      }
      setLoadingProgress(progress);
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 font-sans text-white overflow-hidden relative selection:bg-emerald-500 selection:text-black">
      
      {/* Estilos Globais e Animações */}
      <style>{`
        @keyframes matrixFall {
          0% { transform: translateY(-20px); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(105vh); opacity: 0; }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .bg-grid-pattern {
          background-image: linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .glass-tech {
          background: rgba(10, 25, 15, 0.7);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(16, 185, 129, 0.2);
          box-shadow: 0 0 40px rgba(16, 185, 129, 0.15), inset 0 0 20px rgba(16, 185, 129, 0.05);
        }
        .text-glow {
          text-shadow: 0 0 10px rgba(52, 211, 153, 0.5);
        }
      `}</style>

      {/* Fundo "Grid" Cibernético */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
      
      {/* Efeito Matrix/Natureza */}
      <TechBackground />

      {/* Container Principal */}
      <div className={`relative z-10 w-full max-w-4xl transition-all duration-700 ${isOpen ? 'scale-100' : 'scale-95'}`}>
        
        {!isOpen ? (
          // --- TELA INICIAL (Dashboard de Acesso) ---
          <div className="flex flex-col items-center justify-center min-h-[80vh] animate-in fade-in zoom-in duration-500">
            <div 
              className="glass-tech p-10 md:p-16 rounded-2xl relative group cursor-pointer overflow-hidden max-w-lg w-full"
              onClick={handleOpen}
            >
              {/* Efeito de Scanline */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent h-full w-full pointer-events-none animate-[scanline_3s_linear_infinite]"></div>

              <div className="flex justify-center mb-8 relative">
                <div className="bg-emerald-500/10 p-6 rounded-full border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.3)] group-hover:scale-110 transition-transform duration-500">
                  <Cpu size={64} className="text-emerald-400" />
                </div>
                <div className="absolute -top-2 -right-2 bg-emerald-500 text-black text-xs font-bold px-2 py-1 rounded animate-pulse">
                  MENSAGEM DE FIM DE ANO
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-center mb-2 tracking-tight">
                <span className="text-emerald-400">&lt;</span> Família HortSoy <span className="text-emerald-400">/&gt;</span>
              </h1>
              <p className="text-emerald-200/60 text-center font-mono text-sm mb-8">
                Setor de Tecnologia & Inovação
              </p>

              {/* Barra de Progresso / Botão */}
              {loadingProgress > 0 && loadingProgress < 100 ? (
                <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden relative">
                  <div 
                    className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] transition-all duration-100 ease-out"
                    style={{ width: `${loadingProgress}%` }}
                  ></div>
                </div>
              ) : (
                <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-lg font-mono font-bold flex items-center justify-center gap-3 transition-all shadow-[0_0_20px_rgba(5,150,105,0.4)] group-hover:shadow-[0_0_30px_rgba(5,150,105,0.6)] border border-emerald-400/30">
                  <Terminal size={18} />
                  ABRIR_MENSAGEM.exe
                </button>
              )}
              
              <div className="mt-4 flex justify-between text-xs text-gray-500 font-mono">
                 <span>Dezembro 2025</span>
                 <span>Conexão Segura</span>
              </div>
            </div>
          </div>
        ) : (
          // --- TELA DA MENSAGEM (Interface Futurista) ---
          <div className="glass-tech rounded-xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-700 my-8 border-t-4 border-emerald-500">
            
            {/* Cabeçalho "Terminal" */}
            <div className="bg-gray-900/80 p-4 border-b border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="font-mono text-emerald-500/80 text-xs md:text-sm flex items-center gap-2">
                <Wifi size={14} className="animate-pulse" /> conectado: hortsoy_2025
              </div>
            </div>

            {/* Conteúdo Principal */}
            <div className="p-8 md:p-12 relative">
              
              {/* Título Principal */}
              <div className="text-center mb-12">
                <div className="inline-block bg-emerald-500/10 px-4 py-1 rounded-full border border-emerald-500/20 mb-4">
                  <span className="text-emerald-400 font-mono text-xs tracking-widest">PARA TODOS OS COLABORADORES</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 text-glow">
                  Inovação é estar <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Juntos</span>
                </h2>
                <p className="text-gray-400 max-w-xl mx-auto">
                  A tecnologia facilita o nosso trabalho, mas são as pessoas que fazem o coração da HortSoy bater.
                </p>
              </div>

              <div className="grid gap-8">
                
                {/* BLOCO 1: O Propósito (Simples) */}
                <div className={`flex flex-col md:flex-row gap-6 items-center transition-all duration-700 ${visibleSections >= 1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                   <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-gray-800 rounded-xl flex items-center justify-center shrink-0 border border-emerald-500/30">
                      <Heart className="text-white" size={32} />
                   </div>
                   <div className="text-center md:text-left">
                      <h3 className="text-xl font-bold text-emerald-300 mb-2 font-mono">&lt;Gratidão/&gt;</h3>
                      <p className="text-gray-300 leading-relaxed">
                        Em 2025, vimos a tecnologia ajudar no campo e no escritório, mas nossa maior alegria foi ver o esforço de cada um de vocês. O Setor de TI agradece a oportunidade de trabalhar lado a lado com um time tão dedicado.
                      </p>
                   </div>
                </div>

                {/* BLOCO 2: Agradecimento (Simples) */}
                <div className={`flex flex-col md:flex-row-reverse gap-6 items-center transition-all duration-700 delay-200 ${visibleSections >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                   <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-gray-800 rounded-xl flex items-center justify-center shrink-0 border border-cyan-500/30">
                      <Network className="text-white" size={32} />
                   </div>
                   <div className="text-center md:text-right">
                      <h3 className="text-xl font-bold text-cyan-300 mb-2 font-mono">&lt;Parceria/&gt;</h3>
                      <p className="text-gray-300 leading-relaxed">
                        Obrigado pela paciência e pela confiança em nosso trabalho. A inovação só acontece de verdade quando todos caminham juntos. Vocês são essenciais para o nosso sucesso!
                      </p>
                   </div>
                </div>

                {/* BLOCO 3: Futuro 2026 (Simples) */}
                <div className={`mt-6 bg-gradient-to-r from-emerald-900/50 to-gray-900 rounded-2xl p-8 border border-emerald-500/20 relative overflow-hidden transition-all duration-1000 delay-300 ${visibleSections >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                   {/* Decorativo de Fundo */}
                   <div className="absolute right-0 top-0 opacity-10 transform translate-x-10 -translate-y-10">
                      <Rocket size={150} />
                   </div>

                   <div className="relative z-10 text-center">
                      <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                         <span className="animate-[blink_1s_infinite] w-3 h-3 bg-emerald-400 rounded-full"></span>
                         Carregando 2026...
                      </h3>
                      <p className="text-emerald-100 text-lg mb-6">
                        Que o novo ano traga muita saúde, paz e novas conquistas para você e sua família. Estamos prontos para construir um 2026 incrível com vocês!
                      </p>
                      
                      <div className="inline-flex items-center gap-3 bg-emerald-500/20 px-6 py-3 rounded-lg border border-emerald-500/40">
                         <Gift size={20} className="text-emerald-400" />
                         <span className="font-mono text-emerald-300">Feliz Natal e Próspero Ano Novo!</span>
                      </div>
                   </div>
                </div>

              </div>

              {/* Rodapé / Assinatura */}
              <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col items-center text-center">
                 <div className="text-sm text-gray-500 font-mono mb-2">Mensagem enviada por</div>
                 <h4 className="text-lg font-bold text-white tracking-wide">
                   Christyan e Rodrigo
                 </h4>
                 <div className="text-emerald-500 text-sm font-medium mt-1">
                   Setor de Tecnologia e Inovação
                 </div>
              </div>

            </div>
          </div>
        )}
      </div>

      {/* Botão Reiniciar */}
      {isOpen && (
        <button 
          onClick={() => {
            setIsOpen(false);
            setLoadingProgress(0);
            setVisibleSections(0);
          }}
          className="fixed bottom-6 right-6 text-emerald-500/50 hover:text-emerald-400 bg-black/40 hover:bg-black/60 px-4 py-2 rounded border border-emerald-500/20 backdrop-blur-sm transition-all z-50 font-mono text-xs flex items-center gap-2"
        >
          <Share2 size={12} /> REVER_MENSAGEM
        </button>
      )}

    </div>
  );
}