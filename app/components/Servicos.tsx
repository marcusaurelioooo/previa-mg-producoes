const servicos = [
  {
    titulo: "Som Profissional",
    desc: "Sistemas line array, monitores de palco, mesas digitais e operação técnica para shows, eventos corporativos e festivais.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    ),
  },
  {
    titulo: "Iluminação Cênica",
    desc: "Movings, LEDs RGB, ribaltas, máquinas de fumaça e programação de luz sincronizada com a setlist do seu evento.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
      </svg>
    ),
  },
  {
    titulo: "Telões LED",
    desc: "Painéis LED outdoor e indoor de alta resolução para projeção de conteúdo, transmissões ao vivo e cenários imersivos.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    titulo: "Cobertura Técnica",
    desc: "Box truss, treliças, palcos modulares e cobertura técnica completa para eventos indoor e ao ar livre.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 21 9-18 9 18" />
        <path d="M7.5 13h9" />
      </svg>
    ),
  },
];

const WHATSAPP = "https://wa.me/5500000000000?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento";

export default function Servicos() {
  return (
    <section id="servicos" className="relative py-20 md:py-28 border-t border-border">
      <div
        className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full blur-[80px] opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #4ade80 0%, transparent 60%)" }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 md:mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            O que entregamos
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
            Estrutura <span className="gradient-text">completa</span> para o seu evento.
          </h2>
          <p className="text-foreground/70">
            Tudo o que você precisa em um só lugar. Cada serviço pode ser contratado isolado ou em pacote.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {servicos.map((s) => (
            <div key={s.titulo} className="card rounded-2xl p-6 group">
              <div className="accent-icon-box w-14 h-14 rounded-2xl bg-accent/10 border border-accent/30 text-accent flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-background">
                {s.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-glow transition-all duration-300">{s.titulo}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed group-hover:text-foreground/80 transition-colors">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-foreground/70">Precisa de algo personalizado?</p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline px-5 py-2.5 rounded-full text-sm"
          >
            Conversar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
