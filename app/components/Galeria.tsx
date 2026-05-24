import Image from "next/image";

const fotos = [
  {
    src: "https://images.unsplash.com/photo-1518972559570-7cc1309f3229?w=800&q=75&auto=format&fit=crop",
    alt: "Mesa de som digital em close-up",
  },
  {
    src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=75&auto=format&fit=crop",
    alt: "Equipamento de áudio profissional",
  },
  {
    src: "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?w=800&q=75&auto=format&fit=crop",
    alt: "Pickups e mixer de DJ",
  },
  {
    src: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&q=75&auto=format&fit=crop",
    alt: "Sistema de som line array",
  },
  {
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=75&auto=format&fit=crop",
    alt: "Show com iluminação cênica",
  },
  {
    src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&q=75&auto=format&fit=crop",
    alt: "Show ao vivo com público",
  },
];

export default function Galeria() {
  const fotosLoop = [...fotos, ...fotos];

  return (
    <section id="galeria" className="relative overflow-hidden py-20 md:py-28 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-12">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            Nosso trabalho
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
            Eventos que <span className="gradient-text">marcaram.</span>
          </h2>
          <p className="text-foreground/70">
            Uma amostra do que fazemos quando o palco está pronto.
          </p>
        </div>
      </div>

      <div
        className="carousel-wrapper relative"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <div className="carousel-track">
          {fotosLoop.map((foto, i) => (
            <div
              key={`${foto.src}-${i}`}
              className="group relative aspect-[4/3] w-[300px] sm:w-[360px] shrink-0 overflow-hidden rounded-2xl border border-border transition-all duration-500 hover:border-accent hover:shadow-[0_0_60px_-10px_rgba(74,222,128,0.6)] hover:scale-[1.03]"
            >
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="360px"
                loading="lazy"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
