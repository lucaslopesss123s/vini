import Logo from '@/components/logo';

export function Header() {
  return (
    <header className="py-6 px-4 md:px-8 absolute top-0 left-0 w-full z-10">
      <div className="container mx-auto">
        <Logo />
      </div>
    </header>
  );
}
