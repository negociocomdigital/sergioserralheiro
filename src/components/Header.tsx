import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/sergio-logo.png.asset.json";
const logo = logoAsset.url;
import { WHATSAPP } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const links = [
  { label: "Serviços", href: "#servicos" },
  { label: "Trabalhos", href: "#qualidade" },
  { label: "Sobre", href: "#sobre" },

  { label: "Dúvidas", href: "#faq" },
  { label: "Contato", href: "#contato" },
];


export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Em outra página, os atalhos da home precisam voltar para "/" antes do âncora.
  const resolve = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-porto-black shadow-elegant"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 shrink-0">
            <img src={logo} alt="Sérgio Serralheiro" className="h-16 w-auto" />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={resolve(l.href)}
                className="group relative text-sm font-medium text-porto-white/85 hover:text-porto-white transition-colors"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-porto-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              className="hidden sm:inline-flex rounded-full bg-gradient-primary hover:opacity-95 shadow-elegant px-6"
            >
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                Falar no WhatsApp
              </a>
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Abrir menu"
              aria-expanded={open}
              className="lg:hidden rounded-full border border-white/25 p-2 text-white"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden border-t border-white/10 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={resolve(l.href)}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-porto-gold transition-colors"
              >
                {l.label}
              </a>
            ))}
            <Button asChild className="mt-2 rounded-full bg-gradient-primary hover:opacity-95">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                Falar no WhatsApp
              </a>
            </Button>
          </nav>
        )}
      </div>

      {/* Filete nas cores do logo — só quando rolar, para o topo ficar limpo */}
      {scrolled && <div className="h-1 w-full bg-gradient-brand" />}
    </header>
  );
};
