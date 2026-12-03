import hero from "@/assets/hero-demolicao.jpg";
import escavacao from "@/assets/escavacao-terraplanagem.jpg";
import demolicao from "@/assets/demolicao-picao.jpg";
import viga from "@/assets/viga-peroba.jpg";

const photos = [
  { src: hero, alt: "Demolição de imóvel com escavadeira" },
  { src: demolicao, alt: "Demolição com pição hidráulico" },
  { src: escavacao, alt: "Escavação e terraplanagem" },
  { src: viga, alt: "Vigas de peroba de demolição" },
];

export const Testimonials = () => (
  <section id="qualidade" className="py-24 bg-secondary">
    <div className="container px-4 mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="eyebrow mb-4">Nossos trabalhos</span>
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase mb-4">
          Sua obra em <span className="text-primary">boas mãos</span>
        </h2>
        <p className="text-lg text-muted-foreground">
          Máquina moderna e eficiente, serviço de qualidade e segurança em todas as etapas.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {photos.map((p) => (
          <img key={p.alt} src={p.src} alt={p.alt} loading="lazy" className="hover-lift aspect-square w-full rounded-2xl object-cover shadow-card" />
        ))}
      </div>
    </div>
  </section>
);
