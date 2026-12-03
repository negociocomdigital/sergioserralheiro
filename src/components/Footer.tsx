import logoAsset from "@/assets/sergio-logo.png.asset.json";
const logo = logoAsset.url;
import { WHATSAPP, PHONE_LABEL } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export const Footer = () => (
  <footer className="bg-porto-black text-white">
    {/* Filete nas cores do logo */}
    <div className="h-1 w-full bg-gradient-brand" />

    <div className="container px-4 mx-auto py-12 flex flex-col md:flex-row items-center justify-between gap-8">
      <img src={logo} alt="Sérgio Serralheiro" className="h-28 w-auto" />

      <div className="text-center md:text-right text-sm space-y-2">
        <p className="text-porto-white/85">
          Serralheria em Valinhos/SP e região
        </p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium text-white hover:text-porto-gold transition-colors"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp {PHONE_LABEL}
        </a>
        <p className="text-xs text-porto-white/60">
          © {new Date().getFullYear()} Sérgio Serralheiro. Todos os direitos reservados.
        </p>
      </div>
    </div>

    <div className="border-t border-white/10">
      <p className="container px-4 mx-auto py-4 pb-20 sm:pb-4 text-center text-xs uppercase tracking-[0.18em] text-porto-white/70">
        Ferro, solda e capricho em cada serviço
      </p>
    </div>
  </footer>
);
