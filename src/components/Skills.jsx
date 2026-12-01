import { skillsData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section
      id="tecnologias"
      aria-labelledby="tecnologias-titulo"
      className="border-t border-coffee bg-cream"
    >
      <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs font-medium tracking-[0.14em] text-coffee uppercase">
          <span>[ TECNOLOGIAS ]</span>
          <span>[ FERRAMENTAS ]</span>
        </div>

        <h2
          id="tecnologias-titulo"
          className="font-display text-3xl font-semibold tracking-tight text-coffee sm:text-4xl"
        >
          O que eu sei usar
        </h2>

        <div className="mt-8 grid border-t border-coffee md:grid-cols-2">
          {skillsData.map((group, index) => (
            <div
              key={group.category}
              className={`border-b border-coffee py-7 ${
                index % 2 === 0 ? 'md:pr-8' : 'md:border-l md:pl-8'
              }`}
            >
              <h3 className="font-display text-xl font-semibold text-coffee">
                {group.category}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-coffee bg-cream px-3 py-1.5 text-sm font-medium text-coffee"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
