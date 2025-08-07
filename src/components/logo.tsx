import { cn } from "@/lib/utils";

const Logo = ({ className, textClassName }: { className?: string, textClassName?: string }) => {
  return (
    <div className={cn("font-black text-3xl tracking-tighter", className)}>
      <span className={cn("bg-gradient-to-r from-primary via-green-400 to-green-500 bg-clip-text text-transparent animate-gradient-x", textClassName)}>
        Mestre do Ar
      </span>
    </div>
  );
};

export default Logo;
