import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WHATSAPP } from "@/lib/contact";
import operador from "@/assets/operador-escavadeira.jpg";

export const About = () => (
  <section id="sobre" className="py-24 bg-background">
    <div className="container px-4 mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 items-center">
        <div>
          <span className="eyebrow mb-4">Quem somos</span>
          <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase mb-6">
            Força e compromisso <span className="text-primary">em cada serviço</span>
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              A <strong className="text-foreground">JMA Demolidora</strong> realiza demolição, escavação, terraplanagem, abertura de valas e limpeza de terrenos, além da locação de escavadeira hidráulica com operador próprio. Estamos em <strong className="text-foreground">Cotia/SP</strong> e atendemos todas as regiões de São Paulo.
            </p>
            <p>
              Também vendemos materiais de demolição, como a viga de peroba: resistente, durável e com aquele visual rústico que só a madeira de demolição tem.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 my-8">
            {[["Operador", "próprio"], ["Máquina", "moderna"], ["Segurança", "em tudo"]].map(([a, b]) => (
              <div key={a} className="rounded-2xl border border-porto-black/10 bg-accent p-4 text-center">
                <div className="text-xl font-display font-extrabold uppercase text-porto-black">{a}</div>
                <div className="text-xs text-porto-black/60">{b}</div>
              </div>
            ))}
          </div>
          <Button size="lg" className="rounded-full bg-gradient-primary shadow-elegant px-8" asChild>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="mr-2 h-5 w-5" /> Solicitar orçamento
            </a>
          </Button>
        </div>
        <img
          src={operador}
          alt="Operador da JMA Demolidora ao lado da escavadeira"
          loading="lazy"
          className="w-full max-w-xl mx-auto rounded-3xl shadow-elegant object-cover aspect-square"
        />
      </div>
    </div>
  </section>
);
