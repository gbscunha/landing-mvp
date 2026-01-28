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
    <footer className="py-12 px-6 border-t border-stone-200 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          {/* Copyright e tagline */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-sm text-dark">
            <span>© {currentYear}</span>
            <span className="hidden sm:inline">·</span>
            <span>ITGRAPH - Soluções digitais com clareza</span>
          </div>

          {/* Redes sociais */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-dark hover:text-accent hover:bg-accent/10 rounded-lg transition-all duration-200"
                aria-label={social.name}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Link sobre mim */}
        <div className="mt-6 pt-6 border-t border-stone-100 text-center">
          <a
            href="#"
            className="text-lg text-dark hover:text-accent transition-colors"
          >
            Sobre mim
          </a>
        </div>
      </div>
    </footer>
  );
}
