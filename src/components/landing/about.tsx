import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench, ShieldCheck, Cpu, Handshake } from 'lucide-react';

const features = [
  {
    icon: <Wrench className="w-10 h-10 text-primary" />,
    title: "Instalação Profissional",
    description: "Aprenda o passo a passo completo para instalar qualquer modelo de ar condicionado split e inverter com perfeição."
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    title: "Manutenção Preventiva",
    description: "Domine as técnicas de manutenção que garantem o bom funcionamento e a longevidade dos aparelhos."
  },
  {
    icon: <Cpu className="w-10 h-10 text-primary" />,
    title: "Conserto e Diagnóstico",
    description: "Torne-se um expert em identificar e solucionar os problemas mais comuns e complexos em sistemas de climatização."
  },
  {
    icon: <Handshake className="w-10 h-10 text-primary" />,
    title: "Atendimento e Vendas",
    description: "Aprenda a conquistar clientes, precificar seus serviços e construir um negócio de sucesso e lucrativo."
  }
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">O Que Você Vai Aprender</h2>
          <p className="text-neutral-400 mt-4 max-w-3xl mx-auto">
            Um conteúdo direto ao ponto, com aulas práticas, técnicas reais do dia a dia e acompanhamento de especialistas.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-black border-neutral-800 text-center flex flex-col items-center p-6 shadow-lg shadow-primary/10 hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="p-0 mb-4">
                {feature.icon}
              </CardHeader>
              <CardContent className="p-0">
                <CardTitle className="text-xl font-bold mb-2">{feature.title}</CardTitle>
                <p className="text-neutral-400 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
