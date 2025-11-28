import { motion } from "framer-motion";
import { Link } from "wouter";
import { SiInstagram, SiPinterest, SiLinkedin } from "react-icons/si";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  services: [
    { label: "Interior Design", href: "/#services" },
    { label: "Architecture", href: "/#services" },
    { label: "Space Planning", href: "/#services" },
    { label: "Renovation", href: "/#services" },
    { label: "Furniture Design", href: "/#services" },
  ],
  company: [
    { label: "About Us", href: "/#about" },
    { label: "Our Process", href: "/#process" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

const socialLinks = [
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiPinterest, href: "#", label: "Pinterest" },
  { icon: SiLinkedin, href: "#", label: "LinkedIn" },
];

export function Footer() {
  const handleLinkClick = (href: string) => {
    if (href.startsWith("/#")) {
      const elementId = href.substring(2);
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-foreground text-background" data-testid="section-footer">
      <div className="luxury-container py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link href="/">
              <span className="font-serif text-2xl tracking-wide cursor-pointer" data-testid="link-footer-logo">
                ATELIER
              </span>
            </Link>
            <p className="mt-4 text-background/60 font-light text-sm leading-relaxed">
              Creating timeless spaces that blend elegance with functionality.
              Luxury interior design and architecture studio based in Los Angeles.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-background/20 flex items-center justify-center text-background/60 transition-colors hover:bg-background/10 hover:text-background"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium tracking-wider uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-background/60 font-light text-sm transition-colors hover:text-background"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium tracking-wider uppercase mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-background/60 font-light text-sm transition-colors hover:text-background"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium tracking-wider uppercase mb-6">
              Newsletter
            </h4>
            <p className="text-background/60 font-light text-sm mb-4">
              Subscribe for design inspiration and studio updates.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-background/10 border border-background/20 rounded-md px-4 py-2 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-background/40"
                data-testid="input-newsletter-email"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-background text-foreground text-sm font-medium rounded-md transition-opacity hover:opacity-90"
                data-testid="button-newsletter-subscribe"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <Separator className="my-12 bg-background/10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/40 text-sm font-light">
            {new Date().getFullYear()} Atelier Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-background/40 text-sm font-light transition-colors hover:text-background"
                data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
