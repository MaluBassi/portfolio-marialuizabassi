import { contactData, profileData } from '../data/portfolioData';

export default function ContactFooter() {
  return (
    <>
      <section
        id="contato"
        aria-labelledby="contato-titulo"
        className="border-t border-coffee bg-cream"
      >
        <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs font-medium tracking-[0.14em] text-coffee uppercase">
            <span>[ CONTATO ]</span>
            <span>[ OSVALDO CRUZ — SP ]</span>
          </div>

          <h2
            id="contato-titulo"
            className="font-display text-3xl font-semibold tracking-tight text-coffee sm:text-4xl"
          >
            Contato
          </h2>

          <dl className="mt-8 divide-y divide-coffee border-y border-coffee">
            <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-xs font-semibold tracking-[0.12em] text-coffee uppercase">
                E-mail
              </dt>
              <dd>
                <a
                  href={`mailto:${contactData.email}`}
                  className="text-base font-medium break-all text-coffee underline decoration-terracotta decoration-2 underline-offset-4 transition-colors hover:text-terracotta-hover sm:text-lg"
                >
                  {contactData.email}
                </a>
              </dd>
            </div>

            <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-xs font-semibold tracking-[0.12em] text-coffee uppercase">
                GitHub
              </dt>
              <dd>
                <a
                  href={contactData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de Maria Luiza Bassi no GitHub (abre em nova aba)"
                  className="inline-flex items-center gap-1.5 text-base font-medium text-coffee underline decoration-coffee decoration-1 underline-offset-4 transition-colors hover:text-terracotta-hover hover:decoration-terracotta-hover sm:text-lg"
                >
                  {contactData.githubDisplay}
                  <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <footer className="border-t border-coffee bg-cream">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-5 py-6 text-xs font-medium tracking-[0.12em] text-coffee uppercase sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>{profileData.name}</span>
          <span>{profileData.editorialTag}</span>
        </div>
      </footer>
    </>
  );
}
