export default function Sobre() {
  return (
    <section id="sobre" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
              Sobre a MG
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-6">
              Mais que equipamento. <br />
              <span className="gradient-text">Entrega de experiência.</span>
            </h2>
            <p className="text-foreground/70 mb-4">
              A MG Produções nasceu da paixão por transformar ambientes em experiências inesquecíveis.
              Com mais de uma década de estrada, atendemos shows, eventos corporativos, casamentos,
              formaturas e celebrações que exigem o melhor em som e iluminação.
            </p>
            <p className="text-foreground/70">
              Equipamentos de ponta, equipe técnica especializada e atenção a cada detalhe —
              da pré-produção à desmontagem. Você foca no evento; a parte técnica fica com a gente.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Equipe técnica", desc: "Operadores formados em cada show." },
              { label: "Equipamento próprio", desc: "Sem terceirização de última hora." },
              { label: "Atendimento ágil", desc: "Resposta e orçamento no mesmo dia." },
              { label: "Compromisso", desc: "Cumprimos o combinado — sempre." },
            ].map((item) => (
              <div key={item.label} className="card rounded-2xl p-5">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center mb-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="font-bold mb-1">{item.label}</div>
                <div className="text-sm text-foreground/60">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
