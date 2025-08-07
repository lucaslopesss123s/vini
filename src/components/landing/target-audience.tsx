const items = [
  { emoji: "🔧", text: "Quem quer entrar no mercado de climatização e busca um caminho rápido e seguro." },
  { emoji: "🧰", text: "Técnicos iniciantes que buscam mais segurança e conhecimento para atender mais clientes." },
  { emoji: "💰", text: "Pessoas que querem uma nova fonte de renda, ganhando até R$5.000/mês com serviço próprio." },
  { emoji: "📈", text: "Empreendedores que desejam escalar seu negócio com uma equipe qualificada." },
];

export function TargetAudienceSection() {
  return (
    <section id="for-who" className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Para Quem é o Mestre do Ar?</h2>
          <p className="mt-2 opacity-90">Este curso foi desenhado para transformar iniciantes em especialistas e impulsionar a carreira de quem já atua na área.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-x-12 gap-y-8">
          {items.map((item, index) => (
            <div key={index} className="flex items-start space-x-4">
              <span className="text-3xl mt-1">{item.emoji}</span>
              <div>
                <p className="font-semibold text-lg">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
