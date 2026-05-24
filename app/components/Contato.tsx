const WHATSAPP = "https://wa.me/5500000000000?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento";

export default function Contato() {
  return (
    <section id="contato" className="relative py-20 md:py-28 border-t border-border">
      <div
        className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full blur-[80px] opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #b9f24a 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            Vamos conversar
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
            Conta pra gente <span className="gradient-text">seu evento.</span>
          </h2>
          <p className="text-foreground/70">
            Responda em poucos minutos com os detalhes — retornamos com orçamento personalizado em até 24h.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          <form className="md:col-span-3 card rounded-2xl p-6 sm:p-8 flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="nome" className="block text-xs font-medium text-foreground/70 mb-2">
                  Seu nome
                </label>
                <input
                  id="nome"
                  type="text"
                  required
                  placeholder="João da Silva"
                  className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 outline-none focus:border-accent transition-colors"
                />
              </div>
              <div>
                <label htmlFor="telefone" className="block text-xs font-medium text-foreground/70 mb-2">
                  WhatsApp
                </label>
                <input
                  id="telefone"
                  type="tel"
                  required
                  placeholder="(00) 90000-0000"
                  className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="evento" className="block text-xs font-medium text-foreground/70 mb-2">
                Tipo de evento
              </label>
              <input
                id="evento"
                type="text"
                placeholder="Casamento, corporativo, show…"
                className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label htmlFor="mensagem" className="block text-xs font-medium text-foreground/70 mb-2">
                Conte sobre o evento
              </label>
              <textarea
                id="mensagem"
                rows={4}
                placeholder="Data, local, número de convidados, serviços que precisa…"
                className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 outline-none focus:border-accent transition-colors resize-none"
              />
            </div>

            <button type="submit" className="btn-primary px-6 py-3 rounded-full mt-2">
              Enviar Solicitação
            </button>
          </form>

          <aside className="md:col-span-2 flex flex-col gap-4">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="card rounded-2xl p-6 flex items-start gap-4 hover:border-accent"
            >
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#4ade80">
                  <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.49 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.92-7.03A9.86 9.86 0 0 0 12.04 2zm5.85 14.06c-.25.7-1.43 1.34-1.99 1.42-.53.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.73-.64-3.05-1.32-5.03-4.39-5.19-4.59-.15-.2-1.24-1.65-1.24-3.15s.79-2.24 1.07-2.55c.28-.31.61-.39.81-.39.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.07.94 2.22.08.15.13.33.03.53-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.6.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.36 2.46 1.51.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.2-.3.4-.25.69-.15.28.1 1.81.85 2.12 1.01.31.15.51.23.59.36.08.13.08.74-.17 1.45z"/>
                </svg>
              </div>
              <div>
                <div className="font-bold mb-1">WhatsApp</div>
                <div className="text-sm text-foreground/60">(XX) 9XXXX-XXXX</div>
                <div className="text-xs text-accent mt-1">Toque pra conversar →</div>
              </div>
            </a>

            <div className="card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <div className="font-bold mb-1">Atendemos</div>
                <div className="text-sm text-foreground/60">[Sua cidade e região]</div>
              </div>
            </div>

            <div className="card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div>
                <div className="font-bold mb-1">Atendimento</div>
                <div className="text-sm text-foreground/60">Seg a Sáb · 8h às 20h</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
