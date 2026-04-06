import { Instagram, Facebook, Phone } from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: Instagram,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/",
    icon: Phone,
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: Facebook,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-secondary py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-xl md:text-2xl font-semibold tracking-[0.2em] text-foreground">
            KAIRÓS
          </span>
        </div>

        {/* Contact Info */}
        <div className="text-center mb-8">
          <p className="text-sm text-muted-foreground mb-2">
            Consultá por tu pedido
          </p>
          <a
            href="mailto:contacto@kairos.com"
            className="text-sm text-foreground hover:text-muted-foreground transition-colors"
          >
            contacto@kairos.com
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-6 mb-10">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-foreground hover:text-muted-foreground transition-colors duration-200"
              aria-label={social.name}
            >
              <social.icon size={22} strokeWidth={1.5} />
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <p className="text-center text-xs text-muted-foreground tracking-wide">
            © {currentYear} KAIRÓS. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
