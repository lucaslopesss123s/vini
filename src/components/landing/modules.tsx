import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const modules = [
  { title: "Módulo 1: Introdução e Ferramentas", content: "Conheça os fundamentos da climatização, os tipos de ar condicionado e a lista completa de ferramentas essenciais para começar a trabalhar." },
  { title: "Módulo 2: Instalação de Ar Split", content: "Aprenda na prática todo o processo de instalação de um ar condicionado split, desde a passagem da tubulação até os testes finais." },
  { title: "Módulo 3: Diagnóstico de Defeitos", content: "Domine a arte de diagnosticar e consertar os problemas mais comuns, como vazamentos de gás, problemas elétricos e falhas em componentes." },
  { title: "Módulo 4: Atendimento e Fechamento", content: "Descubra como abordar clientes, apresentar orçamentos convincentes e fechar mais serviços, garantindo a satisfação do cliente." },
  { title: "Módulo 5: Empreendendo na Área", content: "Receba dicas valiosas sobre como abrir sua própria empresa, precificar seus serviços, e escalar seu negócio de climatização." },
];

export function ModulesSection() {
  return (
    <section id="modules" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Conteúdo do Curso</h2>
          <p className="text-neutral-400 mt-2">Uma jornada completa do zero ao especialista.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-3">
            {modules.map((module, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-accent border-neutral-800 rounded-lg px-6 data-[state=open]:border-primary">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline text-left">{module.title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {module.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
