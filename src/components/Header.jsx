import { navigationLinks, profileData } from '../data/portfolioData';

export default function Header() {
  return (
    <header className="border-b border-coffee bg-cream">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <a
          href="#sobre"
          className="font-display text-lg font-semibold tracking-tight text-coffee"
        >
          {profileData.name}
        </a>

        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block py-1 text-sm font-medium text-coffee underline-offset-4 transition-colors hover:text-terracotta-hover hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
