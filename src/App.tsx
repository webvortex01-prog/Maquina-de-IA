import { Zap } from 'lucide-react';
import React, { useEffect, useState } from 'react';

export default function App() {
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 55); // 14:55 in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    const ms = Math.floor(Math.random() * 99); // fake ms for urgency
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}:${ms.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col overflow-x-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#00FF00] opacity-10 rounded-full blur-[100px] md:blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-[#00FF00] opacity-5 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>

      {/* Top Navigation / Status */}
      <nav className="flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-6 border-b border-white/10 z-10 gap-4 md:gap-0">
        <div className="text-2xl font-black tracking-tighter italic text-[#00FF00]">MÁQUINA·IA</div>
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center md:text-left">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold text-white/50">Turma 07 • Acesso Vitalício</span>
          <div className="px-4 py-2 md:py-1 border border-[#00FF00] text-[#00FF00] text-[10px] md:text-xs font-bold uppercase tracking-widest bg-[#00FF00]/5 animate-pulse">
            Vagas: 04 Restantes
          </div>
        </div>
      </nav>

      {/* Main Hero Section */}
      <main className="flex-1 flex flex-col justify-center px-6 md:px-10 py-12 md:py-16 z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Headline and Copy */}
          <div className="col-span-1 lg:col-span-8 flex flex-col">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full w-fit mb-6">
              <Zap className="w-4 h-4 text-[#00FF00]" />
              <span className="text-xs font-bold tracking-widest uppercase text-white/70">O Segredo dos Bastidores</span>
            </div>
            
            <h1 className="text-6xl md:text-[80px] lg:text-[100px] leading-[0.9] font-black uppercase tracking-tighter mb-8">
              DO ZERO AO <span className="text-[#00FF00]">PIX DIÁRIO</span> COM IA
            </h1>
            
            <p className="text-lg md:text-xl font-light text-white/70 max-w-2xl leading-relaxed">
              Pare de trocar seu tempo por migalhas. Entre na mente dos seus clientes e aprenda a usar ferramentas secretas de IA para dominar o mercado de Freelance. Fature em <span className="text-white font-bold bg-[#00FF00]/10 px-1">Dólar e Real</span> enquanto os robôs fazem 90% do trabalho sujo por você.
            </p>
            
            {/* CTA Area */}
            <div className="mt-12 flex flex-col md:flex-row items-start md:items-center gap-8 bg-white/5 p-6 md:p-8 border border-white/10 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#00FF00]"></div>
              
              <div className="flex flex-col flex-1 w-full">
                <span className="text-[#00FF00] font-black text-xl mb-1 uppercase tracking-tight">Oportunidade Low Ticket 🤯</span>
                <span className="text-sm text-white/40 line-through tracking-wide mb-1">DE R$ 997,00</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-white/60">POR APENAS</span>
                  <span className="text-4xl md:text-5xl font-black tracking-tighter text-white">R$ 14,47</span>
                </div>
                <span className="text-xs text-white/50 mt-2 uppercase tracking-widest font-bold">*Papo de mudança de vida!*</span>
              </div>

              <a href="https://pay.kiwify.com.br/C0rk0OQ" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto bg-[#00FF00] text-black px-8 py-6 text-xl font-black uppercase tracking-tight hover:scale-105 transition-transform hover:bg-[#00FF00]/90 shadow-[0_0_30px_rgba(0,255,0,0.3)] text-center flex items-center justify-center">
                QUERO MINHA LIBERDADE
              </a>
            </div>
          </div>

          {/* Right: Success Indicators */}
          <div className="col-span-1 lg:col-span-4 flex flex-col justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="border-l-2 border-white/10 pl-6 md:pl-8 space-y-10 md:space-y-12">
              <div className="transform hover:-translate-x-2 transition-transform cursor-default">
                <div className="text-4xl md:text-5xl font-black text-[#00FF00] drop-shadow-[0_0_15px_rgba(0,255,0,0.5)]">+200</div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-white/50 font-bold mt-1">Alunos Faturando Hoje</div>
              </div>
              
              <div className="transform hover:-translate-x-2 transition-transform cursor-default">
                <div className="text-4xl md:text-5xl font-black text-white">FREELAS</div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-white/50 font-bold mt-1">Método Validado na Gringa</div>
              </div>
              
              <div className="bg-gradient-to-br from-white/10 to-transparent p-6 border border-white/10 rounded-lg relative">
                <div className="absolute -top-3 -left-3 text-4xl text-[#00FF00] font-serif">"</div>
                <p className="text-sm italic font-serif leading-relaxed text-white/80 relative z-10">
                  Mano, eu não sabia nada de IA. Na primeira semana fiz R$ 1.200 vendendo copy e logo no automático. O bagulho é zika demais!
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#00FF00] to-gray-800 p-[2px]">
                    <div className="w-full h-full rounded-full bg-gray-900 border border-black"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-black uppercase tracking-wider text-white">@bruno.mkt</span>
                    <span className="text-[9px] text-[#00FF00] uppercase tracking-widest">Aluno Turma 06</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </main>

      {/* NEW SECTION: RESULTS & REVIEWS */}
      <section className="relative z-10 border-t border-white/10 bg-[#050505] py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
              A GALERA TÁ <span className="text-[#00FF00]">SAQUEANDO</span> O MERCADO
            </h2>
            <p className="text-white/60 text-lg max-w-2xl font-light">
              Não é sorte, é método. Dá uma olhada no que acontece quando você para de desculpas e começa a usar a IA do jeito certo. Papo reto, olha isso:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Review 1 */}
            <div className="bg-white/5 border border-white/10 p-8 hover:border-[#00FF00]/50 transition-colors relative group">
              <div className="absolute top-0 right-0 bg-[#00FF00] text-black text-[10px] font-black uppercase px-2 py-1 tracking-widest">
                VERIFICADO
              </div>
              <div className="flex items-center gap-2 mb-4 text-[#00FF00]">
                {Array(5).fill(0).map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                ))}
              </div>
              <p className="text-white/80 italic text-sm md:text-base leading-relaxed mb-6">
                "Mano, cê é louco. Primeira vez que saco dinheiro na Kiwify. 800 conto num logo e copy que a IA fez em 10 min. O bagulho é bizarro!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00FF00] to-slate-800 p-[2px]">
                  <div className="w-full h-full rounded-full bg-gray-900 border border-black overflow-hidden flex items-center justify-center text-xs font-bold text-white/50">CH</div>
                </div>
                <div className="flex flex-col">
                  <span className="font-black uppercase text-sm tracking-wider">Carlos Hustle</span>
                  <span className="text-[10px] text-[#00FF00] uppercase tracking-widest">+ R$ 2.450 essa semana</span>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white/5 border border-white/10 p-8 hover:border-[#00FF00]/50 transition-colors relative group transform md:-translate-y-4">
              <div className="absolute top-0 right-0 bg-[#00FF00] text-black text-[10px] font-black uppercase px-2 py-1 tracking-widest">
                VERIFICADO
              </div>
              <div className="flex items-center gap-2 mb-4 text-[#00FF00]">
                {Array(5).fill(0).map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                ))}
              </div>
              <p className="text-white/80 italic text-sm md:text-base leading-relaxed mb-6">
                "Papo reto, achei que era caô. Mas peguei um gringo pagando em dólar. Eu só traduzi o prompt, colei na IA e entreguei. O cara me pagou $150 limpo."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00FF00] to-slate-800 p-[2px]">
                  <div className="w-full h-full rounded-full bg-gray-900 border border-black overflow-hidden flex items-center justify-center text-xs font-bold text-white/50">RF</div>
                </div>
                <div className="flex flex-col">
                  <span className="font-black uppercase text-sm tracking-wider">Rafa Freela</span>
                  <span className="text-[10px] text-[#00FF00] uppercase tracking-widest">Faturando em USD</span>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-white/5 border border-white/10 p-8 hover:border-[#00FF00]/50 transition-colors relative group">
              <div className="absolute top-0 right-0 bg-[#00FF00] text-black text-[10px] font-black uppercase px-2 py-1 tracking-widest">
                VERIFICADO
              </div>
              <div className="flex items-center gap-2 mb-4 text-[#00FF00]">
                {Array(5).fill(0).map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                ))}
              </div>
              <p className="text-white/80 italic text-sm md:text-base leading-relaxed mb-6">
                "Já tinha tentado dropshipping, PLR e os caralho, só perdi grana. Com esse método eu não gasto nada de anúncio, só recebo o pix. Vlw demais!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00FF00] to-slate-800 p-[2px]">
                  <div className="w-full h-full rounded-full bg-gray-900 border border-black overflow-hidden flex items-center justify-center text-xs font-bold text-white/50">MD</div>
                </div>
                <div className="flex flex-col">
                  <span className="font-black uppercase text-sm tracking-wider">Math Designer</span>
                  <span className="text-[10px] text-[#00FF00] uppercase tracking-widest">Virou a chave</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: ARSENAL */}
      <section className="relative z-10 bg-[#00FF00] py-16 px-6 md:px-10 text-black">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 leading-none">
              O SEU ARSENAL <br/> POR R$ 14,47
            </h2>
            <p className="text-black/80 font-bold mb-8 text-lg">
              Literalmente o preço de um lanche pra você ter acesso ao mapa da mina. Olha o que você leva na hora:
            </p>
            <ul className="space-y-4">
              {[
                'Prompt Secreto: O "Ctrl+C / Ctrl+V" de R$ 500/dia',
                'Como caçar gringos que pagam em Dólar (Sem falar inglês)',
                'Kit Portfólio Automático: Prove que você é bom usando IA',
                'Scripts de Venda Anti-Vácuo para fechar clientes rápido',
                'Certificado de Conclusão para ostentar autoridade'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 bg-black rounded-full p-1 shrink-0">
                    <svg className="w-3 h-3 text-[#00FF00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-black uppercase tracking-tight text-sm md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-black p-8 rounded-2xl border-4 border-black/10 shadow-2xl transform md:rotate-1 hover:rotate-0 transition-transform">
            <h3 className="text-[#00FF00] font-black uppercase text-2xl tracking-tighter mb-2">Acesso Imediato</h3>
            <p className="text-white/60 text-sm mb-6">O login e a senha chegam no seu email em 10 segundos.</p>
            
            <a href="https://pay.kiwify.com.br/C0rk0OQ" target="_blank" rel="noopener noreferrer" className="w-full bg-[#00FF00] text-black px-6 py-5 text-xl font-black uppercase tracking-tight hover:scale-105 transition-transform flex justify-center items-center gap-3">
              DESTRAVAR AGORA
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <div className="mt-4 flex items-center justify-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Pagamento 100% Seguro
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: FAQ / ANONIMATO */}
      <section className="relative z-10 bg-[#050505] py-20 px-6 md:px-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
              PERGUNTAS <span className="text-[#00FF00]">FREQUENTES</span>
            </h2>
            <p className="text-white/60 text-lg font-light">
              Tirando a sua dúvida antes de você dar a desculpa.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 p-6 md:p-8 hover:border-[#00FF00]/30 transition-colors">
              <h3 className="font-black text-[#00FF00] uppercase text-xl mb-3">PRECISO MOSTRAR MEU ROSTO OU GRAVAR VÍDEOS?</h3>
              <p className="text-white/70 font-light leading-relaxed">
                NÃO! 100% do trabalho de um freelancer de IA pode ser feito nos bastidores. Você conversa por texto, entrega o serviço e recebe o Pix. Ninguém precisa saber quem você é. É o mercado perfeito pra quem é tímido ou não quer se expor.
              </p>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-6 md:p-8 hover:border-[#00FF00]/30 transition-colors">
              <h3 className="font-black text-[#00FF00] uppercase text-xl mb-3">NÃO TENHO RESULTADOS AINDA, POSSO VENDER ASSIM MESMO?</h3>
              <p className="text-white/70 font-light leading-relaxed">
                Com certeza. O cliente não quer saber se você tem 10 anos de experiência, ele quer saber se você resolve o problema dele HOJE. E com a IA, você entrega um serviço nível agência em 5 minutos. No curso eu te ensino a criar um portfólio "fake" (porém real, feito por você usando IA) pra gerar autoridade instantânea.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 md:p-8 hover:border-[#00FF00]/30 transition-colors">
              <h3 className="font-black text-[#00FF00] uppercase text-xl mb-3">NUNCA FIZ UMA VENDA NA VIDA, SERVE PRA MIM?</h3>
              <p className="text-white/70 font-light leading-relaxed">
                Sim. O treinamento foi desenhado pro zero absoluto. Você só precisa copiar os prompts que eu te dou, colar na IA, e entregar pro cliente. A máquina faz todo o trabalho difícil.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Bar: Guarantee & Scarcity */}
      <footer className="bg-[#00FF00] text-black py-6 md:py-4 px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0 z-20">
        <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
          <div className="w-10 h-10 md:w-12 md:h-12 border-[3px] border-black rounded-full flex items-center justify-center font-black italic text-xl shrink-0">
            !
          </div>
          <div className="flex flex-col">
            <span className="font-black uppercase text-sm md:text-base block leading-none mb-1">Garantia Blindada de Satisfação</span>
            <span className="text-[10px] md:text-[11px] font-black tracking-tight opacity-80 leading-tight">
              REEMBOLSO IMEDIATO NA HORA SE VOCÊ NÃO GOSTAR.<br className="hidden md:block" /> SEM PERGUNTAS. (SÓ QUE NÃO KKKK FDS)
            </span>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 md:gap-12 font-black uppercase text-xs tracking-tighter items-center w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-black/20 pt-4 md:pt-0">
          <div className="flex flex-col items-center md:items-end w-full md:w-auto">
            <span className="opacity-70 text-[10px] tracking-widest mb-1">Inscrições encerram em</span>
            <span className="text-xl md:text-2xl tracking-widest font-mono bg-black text-[#00FF00] px-3 py-1 rounded shadow-inner">
              {formatTime(timeLeft)}
            </span>
          </div>
          <div className="flex items-center gap-2 bg-black/10 px-4 py-2 rounded-full">
            <div className="w-2 h-2 md:w-3 md:h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_red]"></div>
            <span className="tracking-widest opacity-90">247 PESSOAS VENDO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

