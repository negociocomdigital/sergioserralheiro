import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Quais regiões vocês atendem?", a: "Valinhos e toda a região, como Vinhedo, Campinas e cidades próximas. Chame no WhatsApp e informe o endereço." },
  { q: "Vocês fazem portão sob medida?", a: "Sim. Portões de correr, basculantes, de abrir e sociais, todos sob medida para o seu espaço." },
  { q: "Quais serviços vocês fazem?", a: "Portões, grades, corrimãos, guarda-corpos, escadas, coberturas, estruturas metálicas, solda e consertos em geral." },
  { q: "Vocês fazem conserto?", a: "Sim. Consertamos portões, grades e qualquer peça de ferro, além de solda e pintura." },
  { q: "Qual o horário de atendimento?", a: "Segunda a sexta das 8h às 17h." },
  { q: "Onde vocês ficam?", a: "R. Marcílio Aníbal, 258 – Parque dos Cocais, Valinhos/SP." },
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
