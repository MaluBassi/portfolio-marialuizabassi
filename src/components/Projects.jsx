import { projectsData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="border-t border-coffee bg-cream"
    >
      <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs font-medium tracking-[0.14em] text-coffee uppercase">
          <span>[ PROJETOS ]</span>
          <span>[ DESENVOLVIMENTO ]</span>
        </div>

        <h2
          id="projetos-titulo"
          className="font-display text-3xl font-semibold tracking-tight text-coffee sm:text-4xl"
        >
          Projetos
        </h2>

        <ol className="mt-8 divide-y divide-coffee border-y border-coffee">
          {projectsData.map((project) => (
            <li key={project.title} className="py-8 sm:py-10">
              <article className="grid gap-5 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <span
                    aria-hidden="true"
                    className="block font-display text-2xl font-semibold text-terracotta sm:text-3xl"
                  >
                    {project.number}
                  </span>
                  <h3 className="mt-1 font-display text-2xl leading-snug font-semibold text-coffee">
                    <span className="sr-only">{project.number} </span>
                    {project.title}
                  </h3>
                </div>

                <div className="space-y-4 md:col-span-8">
                  <p className="text-base leading-relaxed text-coffee">
                    <strong className="font-semibold">{project.whatIsLabel}:</strong>{' '}
                    {project.whatIs}
                  </p>

                  <p className="text-base leading-relaxed text-coffee">
                    <strong className="font-semibold">{project.roleLabel}:</strong>{' '}
                    {project.role}
                  </p>

                  <div>
                    <p className="mb-2 text-sm font-semibold text-coffee">
                      Tecnologias:
                    </p>
                    <ul
                      aria-label={`Tecnologias de ${project.title}`}
                      className="flex flex-wrap gap-2"
                    >
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-coffee bg-cream-muted px-2.5 py-1 text-xs font-medium text-coffee"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir site do projeto ${project.title} (abre em nova aba)`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-coffee underline decoration-terracotta decoration-2 underline-offset-4 transition-colors hover:text-terracotta-hover"
                      >
                        Link do projeto
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}

                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver código de ${project.title} no GitHub (abre em nova aba)`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-coffee underline decoration-coffee decoration-1 underline-offset-4 transition-colors hover:text-terracotta-hover hover:decoration-terracotta-hover"
                    >
                      Código no GitHub
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
