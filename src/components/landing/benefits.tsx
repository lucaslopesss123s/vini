import { CheckCircle2, Users, RefreshCcw, ShieldCheck } from 'lucide-react';

const benefits = [
  { icon: <CheckCircle2 className="w-8 h-8 text-primary" />, text: "Aulas práticas e diretas" },
  { icon: <Users className="w-8 h-8 text-primary" />, text: "Grupo exclusivo de suporte" },
  { icon: <RefreshCcw className="w-8 h-8 text-primary" />, text: "Atualizações vitalícias" },
  { icon: <ShieldCheck className="w-8 h-8 text-primary" />, text: "Garantia de 7 dias" },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Por que o Mestre do Ar é Diferente?</h2>
          <p className="text-neutral-400 mt-2">Entregamos mais do que um curso, uma transformação completa.</p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center space-y-3">
              {benefit.icon}
              <p className="font-semibold text-lg">{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
