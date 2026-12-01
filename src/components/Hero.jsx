import editorialFrame from '../assets/editorial-frame.svg';
import { profileData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="mx-auto w-full max-w-5xl px-5 pt-8 pb-14 sm:px-8 sm:pt-12 sm:pb-20"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-2 text-xs font-medium tracking-[0.14em] text-coffee uppercase">
        <span>{profileData.editorialTag}</span>
        <span>[ SOBRE MIM ]</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <h1
            id="sobre-titulo"
            className="font-display text-4xl font-semibold tracking-tight text-coffee sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
          >
            {profileData.name}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-coffee sm:text-lg sm:leading-relaxed">
            {profileData.aboutText}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center rounded-lg border border-terracotta bg-terracotta px-5 py-2.5 text-[19px] leading-snug font-semibold text-cream transition-colors hover:border-terracotta-hover hover:bg-terracotta-hover"
            >
              Ver projetos
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-lg border border-coffee bg-cream px-5 py-2.5 text-[19px] leading-snug font-medium text-coffee transition-colors hover:bg-cream-muted"
            >
              Contato
            </a>
          </div>
        </div>

        <aside className="lg:col-span-5" aria-label="Destaque visual do portfólio">
          <figure className="rounded-2xl border border-coffee bg-cream-muted p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between text-[11px] font-medium tracking-[0.14em] text-coffee uppercase">
              <span>[ INTERFACE &amp; CÓDIGO ]</span>
              <span>[ SENAI ]</span>
            </div>

            <img
              src={editorialFrame}
              alt="Ilustração editorial minimalista em tons de creme, marrom-café e terracota representando uma interface web bem estruturada."
              width={400}
              height={320}
              className="h-auto w-full rounded-xl border border-coffee bg-cream"
            />

            <figcaption className="mt-3 text-xs font-medium tracking-wide text-coffee">
              {profileData.highlightCaption}
            </figcaption>
          </figure>
        </aside>
      </div>
    </section>
  );
}
