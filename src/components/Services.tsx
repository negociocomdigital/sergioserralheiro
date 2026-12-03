import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import escavacao from "@/assets/escavacao-terraplanagem.jpg";
import demolicao from "@/assets/demolicao-picao.jpg";
import viga from "@/assets/viga-peroba.jpg";

const services = [
  {
    title: "Demolição",
    image: demolicao,
    description: "Demolição de casas, muros e estruturas, inclusive com pição hidráulico.",
    items: ["Demolição completa ou parcial", "Demolição com pição", "Limpeza de terrenos", "Segurança em todas as etapas"],
  },
  {
    title: "Escavação e Terraplanagem",
    image: escavacao,
    description: "Preparamos o seu terreno para a obra começar do jeito certo.",
    items: ["Escavação de terrenos", "Terraplanagem", "Abertura de valas", "Locação de escavadeira hidráulica com operador"],
  },
  {
    title: "Materiais de Demolição",
    image: viga,
    description: "Viga de peroba resistente, durável e com aquele visual rústico.",
    items: ["Viga de 12 cm: R$ 22,00 o metro", "Viga de 15 cm: R$ 30,00 o metro", "Retirada em Cotia/SP", "Consulte disponibilidade"],
  },
];

export const Services = () => (
  <section id="servicos" className="relative py-24 bg-secondary texture-soft">
    <div className="container px-4 mx-auto">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow mb-4">Nossos serviços</span>
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase mb-4">
          Demolição, terraplanagem e <span className="text-primary">materiais</span>
        </h2>
        <p className="text-lg text-muted-foreground">
          Máquina moderna, operador próprio e serviço de qualidade para você focar na sua obra.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((s) => (
          <Card key={s.title} className="hover-lift overflow-hidden border border-border/70 bg-card hover:border-primary/40 hover:shadow-elegant">
            <img src={s.image} alt={s.title} loading="lazy" width={1024} height={768} className="h-48 w-full object-cover" />
            <CardHeader>
              <CardTitle className="text-xl font-display font-extrabold uppercase">{s.title}</CardTitle>
              <CardDescription>{s.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start">
                    <span className="mt-[0.45rem] mr-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
