import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Quais regiões vocês atendem?", a: "Atendemos todas as regiões de São Paulo. Chame no WhatsApp e informe o endereço da obra." },
  { q: "A escavadeira vem com operador?", a: "Sim. A locação de escavadeira hidráulica é feita com operador próprio da JMA." },
  { q: "Quais serviços vocês fazem?", a: "Escavação de terrenos, terraplanagem, demolição (inclusive com pição), abertura de valas, limpeza de terrenos e locação de escavadeira hidráulica." },
  { q: "Vocês vendem viga de peroba?", a: "Sim. Viga de 12 cm por R$ 22,00 o metro e viga de 15 cm por R$ 30,00 o metro (valores de 2025, consulte disponibilidade)." },
  { q: "Qual o horário de atendimento?", a: "Segunda a sexta das 8h às 17h, sábado das 8h às 14h. Domingo fechado." },
  { q: "Onde vocês ficam?", a: "Estrada da Roselândia, 3107 – Cotia/SP, próximo à Liquigás. Venha nos visitar!" },
];

export const FAQ = () => (
  <section id="faq" className="py-24 bg-background">
    <div className="container px-4 mx-auto max-w-3xl">
      <div className="text-center mb-12">
        <span className="eyebrow mb-4">Dúvidas</span>
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase">
          Perguntas <span className="text-primary">frequentes</span>
        </h2>
      </div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`i${i}`} className="rounded-2xl border border-border/70 bg-card px-6">
            <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
