import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { PixIcon, CardIcon, BoletoIcon } from '@/components/icons';

const features = [
  "Certificado de Conclusão Válido",
  "Suporte Individual e em Grupo",
  "Acesso Vitalício às Aulas e Atualizações",
  "Bônus: eBook Guia do Frio",
  "Bônus: Checklist de Ferramentas Essenciais",
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto bg-black border-primary shadow-2xl shadow-primary/20">
          <CardHeader className="text-center p-8">
            <CardTitle className="text-3xl font-black text-primary">Acesso Vitalício + Bônus Exclusivos</CardTitle>
            <CardDescription className="text-muted-foreground text-lg mt-2">Tudo que você precisa para se tornar um Mestre do Ar.</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <p className="text-neutral-400 line-through text-2xl">De R$697</p>
              <p className="text-5xl font-extrabold text-foreground mt-2">12x de <span className="text-primary">R$29,90</span></p>
              <p className="text-muted-foreground mt-2">ou R$297 à vista</p>
            </div>
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xl py-8 rounded-lg transition-transform duration-300 hover:scale-105 shadow-lg shadow-primary/30">
              Quero Garantir Minha Vaga
            </Button>
            <div className="flex justify-center items-center space-x-4 mt-6 text-neutral-400">
              <PixIcon className="h-6 w-auto" />
              <CardIcon className="h-8 w-auto" />
              <BoletoIcon className="h-8 w-auto" />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
