const depoimentos = [
  {
    nome: "Ricardo Almeida",
    evento: "Casamento — Recanto Vila Verde",
    texto:
      "Equipe pontual, som impecável e uma iluminação que deixou a festa em outro nível. Recomendo de olhos fechados.",
  },
  {
    nome: "Patrícia Mendes",
    evento: "Convenção corporativa — 2024",
    texto:
      "Contratamos a MG pra um evento de 800 pessoas e foi um sucesso. Profissionalismo do começo ao fim.",
  },
  {
    nome: "Daniel Souza",
    evento: "Festival local",
    texto:
      "Som limpo, telão LED com qualidade real e equipe que entende do palco. Já é a terceira vez que chamo.",
  },
];

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="relative py-20 md:py-28 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            Quem já contratou
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight">
            O que dizem <span className="gradient-text">sobre a gente.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {depoimentos.map((d) => (
            <div key={d.nome} className="card rounded-2xl p-6 flex flex-col">
              <div className="flex gap-1 mb-4 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <p className="text-foreground/80 mb-6 flex-1 leading-relaxed">&ldquo;{d.texto}&rdquo;</p>
              <div className="pt-4 border-t border-border">
                <div className="font-bold text-sm">{d.nome}</div>
                <div className="text-xs text-muted">{d.evento}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
