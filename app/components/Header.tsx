import Image from "next/image";
import Link from "next/link";

const WHATSAPP = "https://wa.me/5500000000000?text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 shrink-0 backdrop-blur-md bg-background/70 border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="#hero" className="flex items-center gap-3">
          <Image
            src="/mg-logo.png"
            alt="MG Produções"
            width={140}
            height={56}
            priority
            className="h-9 w-auto"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm">
          <a href="#sobre" className="text-foreground/80 hover:text-accent transition-colors">Sobre</a>
          <a href="#servicos" className="text-foreground/80 hover:text-accent transition-colors">Serviços</a>
          <a href="#galeria" className="text-foreground/80 hover:text-accent transition-colors">Galeria</a>
          <a href="#depoimentos" className="text-foreground/80 hover:text-accent transition-colors">Depoimentos</a>
          <a href="#contato" className="text-foreground/80 hover:text-accent transition-colors">Contato</a>
        </nav>

        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex btn-primary px-4 py-2 rounded-full text-sm"
        >
          Orçamento
        </a>

        <details className="md:hidden relative">
          <summary className="list-none cursor-pointer p-2 -mr-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </summary>
          <div className="absolute right-0 top-12 w-60 card rounded-xl p-4 flex flex-col gap-3 text-sm">
            <a href="#sobre">Sobre</a>
            <a href="#servicos">Serviços</a>
            <a href="#galeria">Galeria</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#contato">Contato</a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 py-2 rounded-full text-center mt-1"
            >
              Solicitar Orçamento
            </a>
          </div>
        </details>
      </div>
    </header>
  );
}
