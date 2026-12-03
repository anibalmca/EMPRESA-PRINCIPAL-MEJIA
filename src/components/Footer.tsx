import { CONTACT_INFO } from '../data/ecosystem';
import { FacebookIcon, LinkedInIcon } from './Icons';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04080F] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-bold tracking-tight text-slate-100">
              MCOA SAC — Electricidad Industrial
            </p>
            <p className="mt-1.5 text-sm text-slate-400">
              Herramientas digitales para ingeniería, arquitectura y
              automatización industrial.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <nav
              aria-label="Enlaces del pie de página"
              className="flex flex-wrap items-center gap-5 text-sm text-slate-400"
            >
              <a
                href="#inicio"
                className="transition-colors hover:text-slate-100"
              >
                Inicio
              </a>
              <a
                href="#quienes-somos"
                className="transition-colors hover:text-slate-100"
              >
                Quiénes Somos
              </a>
              <a
                href="#aplicaciones"
                className="transition-colors hover:text-slate-100"
              >
                Aplicaciones
              </a>
              <a
                href="#contacto"
                className="transition-colors hover:text-slate-100"
              >
                Contacto
              </a>
            </nav>

            <div className="flex items-center gap-3 border-l border-slate-800 pl-6">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de MCOA SAC"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de MCOA SAC"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex sm:items-center sm:justify-between">
          <p>© 2026 MCOA SAC. Todos los derechos reservados.</p>
          <p className="mt-2 sm:mt-0">
            Soluciones técnicas y normativas para Electricidad Industrial
          </p>
        </div>
      </div>
    </footer>
  );
}
