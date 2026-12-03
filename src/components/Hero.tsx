import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HardHat, ShieldCheck, MapPin, ChevronDown } from "lucide-react";
import { WHATSAPP } from "@/lib/contact";

const highlights = [
  { icon: HardHat, title: "Com operador próprio", text: "Equipe experiente para operar as máquinas" },
  { icon: ShieldCheck, title: "Máquina moderna e eficiente", text: "Serviço de qualidade e segurança em todas as etapas" },
  { icon: MapPin, title: "Todas as regiões de São Paulo", text: "Atendemos obras grandes e pequenas" },
];

export const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const move = () => {
      frame = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.3) return;
      el.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(1.08)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(move);
    };

    move();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-32 md:pt-28">
      <video
        ref={videoRef}
        src="/media/demolicao-predio.mp4"
        poster="/media/demolicao-predio-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{ transform: "translate3d(0, 0, 0) scale(1.08)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-porto-black/95 via-porto-black/80 to-porto-black/45" />

      <div className="container relative z-10 px-4 mx-auto text-center">
        <span className="eyebrow mb-6 rounded-full border border-porto-white/25 bg-porto-black/75 backdrop-blur-md px-5 py-2.5 text-porto-white tracking-[0.2em]">Sua obra em boas mãos</span>
        <h1 className="mb-6 text-[2.4rem] leading-[1.05] md:text-6xl font-extrabold uppercase text-porto-white animate-fade-in">
          Demolição, escavação e terraplanagem<br />
          <span className="text-primary">em São Paulo</span>
        </h1>
        <p className="mb-10 text-lg md:text-xl leading-relaxed text-porto-white/75 max-w-2xl mx-auto">
          Força e compromisso em cada serviço: demolição, abertura de valas, limpeza de terrenos e locação de escavadeira hidráulica com operador.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="hover-lift bg-gradient-primary hover:opacity-95 shadow-elegant rounded-full text-base px-8 py-6" asChild>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="mr-2 h-5 w-5" />
              Solicite seu orçamento
            </a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full border border-porto-white/30 bg-porto-white/10 backdrop-blur-sm hover:bg-accent hover:text-porto-black text-porto-white text-base px-8 py-6" asChild>
            <a href="#servicos">Ver nossos serviços</a>
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className="hover-lift flex flex-col items-center rounded-2xl border border-porto-white/25 bg-porto-white/10 p-7 shadow-card backdrop-blur-md hover:border-primary/40 hover:shadow-elegant">
              <div className="w-14 h-14 rounded-full bg-accent ring-1 ring-porto-black/10 flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-porto-black" />
              </div>
              <h3 className="font-semibold text-base mb-2 text-porto-white">{title}</h3>
              <p className="text-sm text-porto-white/70 text-center leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <a
          href="#servicos"
          aria-label="Rolar para ver os serviços"
          className="mt-12 mx-auto flex flex-col items-center gap-1 text-porto-white/80 hover:text-accent transition-colors"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">Conheça nossos serviços</span>
          <ChevronDown className="w-8 h-8 animate-bounce" strokeWidth={2.5} />
        </a>
      </div>
    </section>
  );
};
