"use client";

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const testimonials = [
  {
    quote: "Depois do curso Mestre do Ar, comecei a instalar ar-condicionado em menos de 2 semanas. Hoje já tenho clientes fixos e minha renda dobrou!",
    name: "João Pedro",
    city: "Belo Horizonte",
    image: "https://placehold.co/100x100.png"
  },
  {
    quote: "O suporte do curso é incrível. Sempre que tive dúvidas, a equipe me ajudou rapidamente. Me sinto muito mais seguro para pegar qualquer serviço.",
    name: "Maria Silva",
    city: "São Paulo",
    image: "https://placehold.co/100x100.png"
  },
  {
    quote: "Eu não sabia nada sobre ar condicionado. O curso é tão didático que hoje eu tenho meu próprio negócio. Recomendo de olhos fechados!",
    name: "Carlos Andrade",
    city: "Rio de Janeiro",
    image: "https://placehold.co/100x100.png"
  },
  {
    quote: "As aulas práticas são o diferencial. Consegui aplicar tudo no dia a dia e meus clientes notaram a qualidade do meu serviço.",
    name: "Lucas Ferreira",
    city: "Curitiba",
    image: "https://placehold.co/100x100.png"
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">O Que Nossos Alunos Estão Dizendo</h2>
          <p className="text-neutral-400 mt-2">Histórias reais de quem transformou a vida com o Mestre do Ar.</p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-2 h-full">
                  <Card className="bg-accent border-neutral-800 h-full flex flex-col hover:border-primary transition-colors duration-300">
                    <CardContent className="flex flex-col items-center text-center p-6 flex-grow">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={80}
                        height={80}
                        className="rounded-full mb-4 border-2 border-primary"
                        data-ai-hint="person portrait"
                      />
                      <p className="text-muted-foreground italic mb-4 flex-grow">"{testimonial.quote}"</p>
                      <div className="mt-auto">
                        <p className="font-bold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-neutral-400">{testimonial.city}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-foreground bg-accent hover:bg-primary hover:text-primary-foreground" />
          <CarouselNext className="text-foreground bg-accent hover:bg-primary hover:text-primary-foreground" />
        </Carousel>
      </div>
    </section>
  );
}
