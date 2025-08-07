import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "O curso é 100% online?", a: "Sim, o curso é totalmente online. Você pode estudar no seu próprio ritmo, de onde e quando quiser, através de qualquer dispositivo com acesso à internet." },
  { q: "Preciso de experiência prévia?", a: "Não, absolutamente nenhuma experiência é necessária. O curso Mestre do Ar foi projetado para levar você do zero absoluto ao nível profissional." },
  { q: "Quando recebo o acesso?", a: "O acesso é liberado imediatamente após a confirmação do pagamento. Você receberá um e-mail com todas as instruções para acessar a plataforma." },
  { q: "Recebo certificado?", a: "Sim! Ao concluir o curso, você receberá um certificado de conclusão válido em todo o território nacional, que comprova sua qualificação profissional." },
  { q: "Como funciona o suporte?", a: "Você terá acesso a um grupo exclusivo de alunos no WhatsApp, onde poderá tirar dúvidas diretamente com os instrutores e interagir com outros alunos." }
];

export function FaqSection() {
  return (
    <section id="faq" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Dúvidas Frequentes</h2>
          <p className="text-neutral-400 mt-2">Ainda tem perguntas? Encontre as respostas aqui.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-accent border-neutral-800 rounded-lg mb-2 px-6">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
