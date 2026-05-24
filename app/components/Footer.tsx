import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <Image
              src="/mg-logo.png"
              alt="MG Produções"
              width={140}
              height={56}
              className="h-10 w-auto mb-4"
            />
            <p className="text-sm text-foreground/60 max-w-sm">
              Som, iluminação, telões LED e cobertura técnica para eventos
              que merecem o melhor.
            </p>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-4">
              Navegue
            </div>
            <ul className="space-y-2 text-sm">
              <li><a href="#sobre" className="text-foreground/70 hover:text-accent transition-colors">Sobre</a></li>
              <li><a href="#servicos" className="text-foreground/70 hover:text-accent transition-colors">Serviços</a></li>
              <li><a href="#galeria" className="text-foreground/70 hover:text-accent transition-colors">Galeria</a></li>
              <li><a href="#contato" className="text-foreground/70 hover:text-accent transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-4">
              Redes
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/70 hover:text-accent transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/70 hover:text-accent transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5500000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/70 hover:text-accent transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.49 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.92-7.03A9.86 9.86 0 0 0 12.04 2z"/>
                  </svg>
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div>© {new Date().getFullYear()} MG Produções — Som e Acessórios. Todos os direitos reservados.</div>
          <div>Site em construção · Versão prévia</div>
        </div>
      </div>
    </footer>
  );
}
