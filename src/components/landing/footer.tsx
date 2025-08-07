import Logo from '@/components/logo';
import { WhatsappIcon } from '@/components/icons';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-black border-t border-neutral-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 text-neutral-400">
          <div className="space-y-4">
            <Logo textClassName='text-2xl' />
            <p className="text-sm">Transformando iniciantes em especialistas do ar condicionado.</p>
            <p className="text-xs">&copy; {new Date().getFullYear()} Mestre do Ar. Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
          </div>
          <div className="flex flex-col space-y-2">
            <h3 className="font-bold text-foreground mb-2">Links</h3>
            <Link href="#" className="hover:text-primary transition-colors">Sobre</Link>
            <Link href="#" className="hover:text-primary transition-colors">Termos de Uso</Link>
            <Link href="#" className="hover:text-primary transition-colors">Política de Privacidade</Link>
          </div>
          <div className="flex flex-col space-y-2">
            <h3 className="font-bold text-foreground mb-2">Suporte</h3>
            <a href="#" className="flex items-center space-x-2 hover:text-primary transition-colors">
              <WhatsappIcon className="w-5 h-5" />
              <span>Fale com o suporte</span>
            </a>
            <p>contato@mestredoar.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
