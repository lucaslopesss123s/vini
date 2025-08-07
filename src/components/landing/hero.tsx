import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Award, Users, Globe } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative bg-black text-foreground py-20 md:py-32 min-h-screen flex items-center">
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Technician working on an AC unit"
          fill
          objectFit="cover"
          className="opacity-20"
          data-ai-hint="technician ac"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground">
              Torne-se um <span className="text-primary">Especialista</span> em Ar Condicionado
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
              O curso completo para dominar a instalação, manutenção e conserto de ar condicionado split e inverter.
            </p>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-lg py-8 px-10 rounded-full transition-transform duration-300 hover:scale-105 shadow-lg shadow-primary/30">
              Quero Ser Um Mestre do Ar
            </Button>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 pt-4">
              <Badge variant="secondary" className="bg-accent/50 border-none py-1 px-3">
                <Award className="w-4 h-4 mr-2 text-primary" />
                Certificado Reconhecido
              </Badge>
              <Badge variant="secondary" className="bg-accent/50 border-none py-1 px-3">
                <Users className="w-4 h-4 mr-2 text-primary" />
                Mais de 5.000 alunos
              </Badge>
              <Badge variant="secondary" className="bg-accent/50 border-none py-1 px-3">
                <Globe className="w-4 h-4 mr-2 text-primary" />
                100% online e prático
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
