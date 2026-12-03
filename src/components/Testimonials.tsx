import { Star } from "lucide-react";
import hero from "@/assets/serralheria-hero.jpg.asset.json";
import portao from "@/assets/serralheria-portao.jpg.asset.json";
import grades from "@/assets/serralheria-grades.jpg.asset.json";
import estrutura from "@/assets/serralheria-estrutura.jpg.asset.json";

const photos = [
  { src: portao.url, alt: "Portão de ferro de correr" },
  { src: grades.url, alt: "Grades e corrimão de ferro" },
  { src: estrutura.url, alt: "Estrutura metálica de cobertura" },
  { src: hero.url, alt: "Serralheiro soldando na oficina" },
];

const reviews = [
  { name: "Mariana Oliveira", text: "Fez o portão da minha casa e ficou perfeito. Pontual, caprichoso e preço justo. Recomendo demais!" },
  { name: "Carlos Henrique", text: "Instalou as grades das janelas em um dia. Serviço limpo e muito bem acabado." },
  { name: "Patrícia Souza", text: "Precisava consertar o portão com urgência e o Sérgio veio no mesmo dia. Atendimento nota 10." },
];

export const Testimonials = () => (
  <section id="qualidade" className="py-24 bg-secondary">
    <div className="container px-4 mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="eyebrow mb-4">Nossos trabalhos</span>
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase mb-4">
          Feito com <span className="text-primary">capricho</span>
        </h2>
        <p className="text-lg text-muted-foreground">Nota 5,0 no Google. Veja o que nossos clientes dizem.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {photos.map((p) => (
          <img key={p.alt} src={p.src} alt={p.alt} loading="lazy" className="hover-lift aspect-square w-full rounded-2xl object-cover shadow-card" />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="hover-lift rounded-2xl border border-border/70 bg-card p-6 shadow-card">
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-muted-foreground mb-4">"{r.text}"</p>
            <p className="font-semibold">{r.name}</p>
            <p className="text-xs text-muted-foreground">Avaliação no Google</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
