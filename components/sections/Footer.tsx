import { InstagramIcon, LinkedInIcon, GitHubIcon } from "@/components/icons";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/seu_usuario",
    icon: InstagramIcon,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/seu_usuario",
    icon: LinkedInIcon,
  },
  {
    name: "GitHub",
    href: "https://github.com/seu_usuario",
    icon: GitHubIcon,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 border-t border-stone-200 bg-white safe-area-inset-bottom">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
          {/* Copyright e tagline */}
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-4 text-xs sm:text-sm text-dark text-center sm:text-left">
            <span>© {currentYear}</span>
            <span className="hidden sm:inline">·</span>
            <span>ITGRAPH - Soluções digitais com clareza</span>
          </div>

          {/* Redes sociais - com tap targets adequados */}
          <div className="flex items-center gap-1 sm:gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-dark hover:text-accent hover:bg-accent/10 rounded-lg transition-all duration-200 active:scale-95"
                aria-label={social.name}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Link sobre mim - com tap target adequado */}
        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-stone-100 text-center">
          <a
            href="#"
            className="inline-block min-h-[44px] py-2 px-4 text-base sm:text-lg text-dark hover:text-accent transition-colors"
          >
            Sobre mim
          </a>
        </div>
      </div>
    </footer>
  );
}
