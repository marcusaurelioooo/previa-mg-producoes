import Image from "next/image";

const WHATSAPP = "https://wa.me/5500000000000?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60 hidden md:block" aria-hidden />
      <div
        className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full blur-2xl md:blur-[80px] opacity-30"
        style={{ background: "radial-gradient(circle, #4ade80 0%, transparent 70%)" }}
        aria-hidden
      />
      <div
        className="absolute -bottom-40 -left-40 w-[350px] h-[350px] rounded-full blur-2xl md:blur-[80px] opacity-20"
        style={{ background: "radial-gradient(circle, #b9f24a 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-20 md:pt-28 md:pb-32">
        <div className="grid md:grid-cols-2 gap-12 md:gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/30 rounded-full px-3 py-1 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
              Eventos audiovisuais profissionais
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.05] tracking-tight mb-6">
              Som, luz e estrutura <br />
              que <span className="gradient-text">elevam</span> seu evento.
            </h1>

            <p className="text-base sm:text-lg text-foreground/70 mb-8 max-w-lg">
              Locação completa de equipamentos audiovisuais — som profissional, iluminação cênica,
              telões LED e cobertura técnica para shows, eventos corporativos e celebrações.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-6 py-3 rounded-full text-center"
              >
                Solicitar Orçamento
              </a>
              <a
                href="#servicos"
                className="btn-outline px-6 py-3 rounded-full text-center"
              >
                Ver Serviços
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-12 max-w-md">
              <div className="hover-zoom cursor-default">
                <div className="text-2xl sm:text-3xl font-black gradient-text">+10</div>
                <div className="text-xs text-muted">anos no mercado</div>
              </div>
              <div className="hover-zoom cursor-default">
                <div className="text-2xl sm:text-3xl font-black gradient-text">+500</div>
                <div className="text-xs text-muted">eventos realizados</div>
              </div>
              <div className="hover-zoom cursor-default">
                <div className="text-2xl sm:text-3xl font-black gradient-text">24h</div>
                <div className="text-xs text-muted">retorno garantido</div>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 rounded-3xl glow" aria-hidden />
            <div className="relative animate-float">
              <Image
                src="/mg-logo.png"
                alt="MG Produções"
                width={520}
                height={320}
                priority
                className="w-full max-w-md h-auto drop-shadow-[0_0_40px_rgba(74,222,128,0.35)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
