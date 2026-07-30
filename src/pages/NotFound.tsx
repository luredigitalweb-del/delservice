import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <main className="grid min-h-screen place-items-center bg-ink px-6 text-center">
    <div>
      <Logo className="justify-center" />
      <p className="mt-10 font-display text-7xl font-bold text-brand-400">404</p>
      <h1 className="mt-3 text-2xl font-bold text-white">
        Página não encontrada
      </h1>
      <p className="mt-3 text-steel-400">
        O endereço acessado não existe ou foi movido.
      </p>
      <Button asChild variant="brand" className="mt-8">
        <a href="/">Voltar para o início</a>
      </Button>
    </div>
  </main>
);

export default NotFound;
