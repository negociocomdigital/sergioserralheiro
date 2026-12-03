import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import { WHATSAPP, PHONE_LABEL, OTHER_PHONES, ADDRESS, MAPS, INSTAGRAM } from "@/lib/contact";

const cards = [
  { icon: MapPin, title: "Endereço", body: ADDRESS, link: MAPS },
  { icon: Phone, title: "WhatsApp e telefones", body: `${PHONE_LABEL} • ${OTHER_PHONES.join(" • ")}`, link: WHATSAPP },
  { icon: Clock, title: "Horário de funcionamento", body: "Seg a sex: 8h às 17h • Sábado: 8h às 14h • Domingo: fechado" },
  { icon: Instagram, title: "Instagram", body: "@jma.demolidora", link: INSTAGRAM },
];

export const Contact = () => (
  <section id="contato" className="relative py-24 bg-secondary texture-soft">
    <div className="container px-4 mx-auto">
      <div className="text-center mb-14">
        <span className="eyebrow mb-4">Atendimento</span>
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase mb-4">
          Solicite seu <span className="text-primary">orçamento</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Atendimento em todas as regiões de São Paulo. Sua obra em boas mãos.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div className="space-y-6">
          {cards.map(({ icon: Icon, title, body, link }) => (
            <div key={title} className="hover-lift rounded-2xl border border-border/70 bg-card p-6 shadow-card hover:border-primary/30 hover:shadow-elegant">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-accent ring-1 ring-porto-black/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-porto-black" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{title}</h3>
                  {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="text-sm text-foreground underline-offset-4 hover:underline">{body}</a>
                  ) : (
                    <p className="text-sm text-muted-foreground">{body}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-border/70 bg-card p-8 shadow-elegant flex flex-col justify-center">
          <h3 className="text-2xl font-extrabold uppercase mb-4">Orçamento rápido</h3>
          <p className="text-muted-foreground mb-6">
            Envie pelo WhatsApp o serviço que precisa, o endereço e, se puder, fotos do local. Respondemos rapidinho.
          </p>
          <Button size="lg" className="w-full bg-gradient-primary hover:opacity-90 shadow-elegant text-lg rounded-full" asChild>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <Phone className="mr-2 h-5 w-5" /> Chamar no WhatsApp
            </a>
          </Button>
          <p className="text-center text-xs text-muted-foreground mt-4">Operador próprio • Sem compromisso • Todas as regiões de SP</p>
        </div>
      </div>
    </div>
  </section>
);
