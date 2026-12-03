import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ExternalLink, Lock, Layers } from 'lucide-react';
import { ECOSYSTEM_APPS, type EcosystemApp } from '../data/ecosystem';

function AppCard({ app, index }: { app: EcosystemApp; index: number }) {
  const [imageError, setImageError] = useState(false);
  const isAvailable = app.status === 'available';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group flex flex-col overflow-hidden rounded-xl border transition-all duration-200 ${
        isAvailable
          ? 'border-slate-800 bg-[#0B1324] hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-950/20'
          : 'border-slate-800/60 bg-[#09101D]/80 opacity-85'
      }`}
    >
      {/* Visual Preview Container */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-[#070C17]">
        {!imageError ? (
          <img
            src={app.imageSrc}
            alt={app.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover transition-transform duration-300 ${
              isAvailable
                ? 'group-hover:scale-[1.03]'
                : 'grayscale-[60%] opacity-45'
            }`}
          />
        ) : (
          <div
            aria-hidden="true"
            className="blueprint-grid-fine flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0D172B] to-[#060B14]"
          >
            <Layers className="h-10 w-10 text-slate-600" />
          </div>
        )}

        {/* Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1324] via-transparent to-transparent opacity-70"
        />

        {/* Lock Overlay for Coming Soon Cards */}
        {!isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#060B14]/45 backdrop-blur-[1px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-amber-500/35 bg-[#0B1324]/90 text-amber-400 shadow-lg">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Top Metadata + Status Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="font-mono text-slate-500 tabular-nums">
              {app.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{app.category}</span>
          </div>

          {isAvailable ? (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 whitespace-nowrap shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Disponible</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-400 whitespace-nowrap shrink-0">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Próximamente</span>
            </span>
          )}
        </div>

        <h3
          className={`mt-4 font-display text-xl font-bold leading-snug ${
            isAvailable ? 'text-slate-50' : 'text-slate-200'
          }`}
        >
          {app.title}
        </h3>

        <p
          className={`mt-3 flex-1 text-sm leading-relaxed sm:text-[15px] ${
            isAvailable ? 'text-slate-300' : 'text-slate-400'
          }`}
        >
          {app.description}
        </p>

        {/* Action Footer */}
        <div className="mt-6 border-t border-slate-800/80 pt-5">
          {isAvailable && app.url ? (
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 sm:w-auto"
            >
              <span>{app.actionLabel}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-md border border-slate-700/70 bg-slate-800/40 px-5 py-2.5 text-sm font-medium text-slate-400 whitespace-nowrap sm:w-auto"
            >
              <Lock className="h-4 w-4 text-amber-400/80" aria-hidden="true" />
              <span>{app.actionLabel}</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function EcosystemSection() {
  return (
    <section
      id="aplicaciones"
      className="relative border-b border-slate-800/80 bg-[#060B14] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-medium text-cyan-400">
            Portafolio Interactivo de Ingeniería
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl">
            Ecosistema de Aplicaciones
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Accede directamente a nuestras plataformas activas de cálculo,
            simulación 3D y automatización industrial, y conoce los próximos
            módulos de documentación técnica en desarrollo.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {ECOSYSTEM_APPS.map((app, index) => (
            <AppCard key={app.id} app={app} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
