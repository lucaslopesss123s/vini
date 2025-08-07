import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function FinalCtaSection() {
  return (
    <section className="relative py-24 text-foreground text-center">
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Successful technician smiling"
          layout="fill"
          objectFit="cover"
          className="opacity-25"
          data-ai-hint="smiling technician"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold max-w-4xl mx-auto">
          Está pronto para transformar sua vida com uma profissão lucrativa?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">Não espere mais. O mercado de climatização está aquecido e precisa de profissionais qualificados.</p>
        <Button size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xl py-8 px-10 rounded-full transition-transform duration-300 hover:scale-105">
          Comece Agora — Vagas Limitadas
        </Button>
      </div>
    </section>
  );
}
