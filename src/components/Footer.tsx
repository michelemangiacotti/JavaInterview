import React from "react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Github, Twitter, Linkedin, Mail, Heart } from "lucide-react";

interface FooterProps {
  copyrightYear?: number;
  companyName?: string;
  links?: {
    title: string;
    href: string;
  }[];
  socialLinks?: {
    platform: "github" | "twitter" | "linkedin" | "email";
    href: string;
  }[];
}

const Footer = ({
  copyrightYear = new Date().getFullYear(),
  companyName = "Simulatore di Colloquio Java",
  links = [
    { title: "Chi Siamo", href: "#" },
    { title: "Privacy Policy", href: "#" },
    { title: "Termini di Servizio", href: "#" },
    { title: "Contatti", href: "#" },
    { title: "FAQ", href: "#" },
  ],
  socialLinks = [
    { platform: "github", href: "https://github.com" },
    { platform: "twitter", href: "https://twitter.com" },
    { platform: "linkedin", href: "https://linkedin.com" },
    { platform: "email", href: "mailto:contatto@simulatorecolloquiojava.com" },
  ],
}: FooterProps) => {
  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case "github":
        return <Github size={20} />;
      case "twitter":
        return <Twitter size={20} />;
      case "linkedin":
        return <Linkedin size={20} />;
      case "email":
        return <Mail size={20} />;
      default:
        return null;
    }
  };

  return (
    <footer className="w-full py-6 px-4 bg-background border-t border-border">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{companyName}</h3>
            <p className="text-muted-foreground mb-4">
              Aiutiamo gli sviluppatori Java a prepararsi per i colloqui tecnici
              con sessioni di pratica realistiche e feedback personalizzato.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-4">Risorse</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Documentazione Java
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Consigli per Colloqui
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Percorso di Apprendimento
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Supporto</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Centro Assistenza
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Community
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Feedback
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-4 mb-4 md:mb-0">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.title}
              </a>
            ))}
          </div>

          <div className="flex space-x-4">
            {socialLinks.map((link, index) => (
              <Button
                key={index}
                variant="ghost"
                size="icon"
                asChild
                className="rounded-full hover:bg-muted"
              >
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.platform}
                >
                  {getSocialIcon(link.platform)}
                </a>
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center">
            © {copyrightYear} {companyName}. Tutti i diritti riservati.
            <span className="inline-flex items-center ml-1">
              Fatto con <Heart size={14} className="mx-1 text-red-500" /> per
              gli sviluppatori Java
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
