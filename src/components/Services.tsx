import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import portao from "@/assets/serralheria-portao.jpg.asset.json";
import grades from "@/assets/serralheria-grades.jpg.asset.json";
import estrutura from "@/assets/serralheria-estrutura.jpg.asset.json";

const services = [
  {
    title: "Portões",
    image: portao.url,
    description: "Portões de correr, basculantes e de abrir, feitos sob medida.",
    items: ["Portão de correr e basculante", "Portão social", "Automatização", "Conserto e reforma"],
  },
  {
    title: "Grades e Corrimãos",
    image: grades.url,
    description: "Mais segurança e beleza para sua casa ou comércio.",
    items: ["Grades de janela e porta", "Corrimãos e guarda-corpos", "Escadas de ferro", "Pintura e acabamento"],
  },
  {
    title: "Estruturas Metálicas",
    image: estrutura.url,
    description: "Estruturas firmes para coberturas, garagens e mezaninos.",
    items: ["Coberturas e telhados", "Garagens e toldos", "Mezaninos", "Solda em geral"],
  },
];

export const Services = () => (
  <section id="servicos" className="relative py-24 bg-secondary texture-soft">
    <div className="container px-4 mx-auto">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow mb-4">Nossos serviços</span>
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase mb-4">
          Serralheria completa <span className="text-primary">sob medida</span>
        </h2>
        <p className="text-lg text-muted-foreground">
          Do projeto à instalação, com material de qualidade e acabamento caprichado.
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
