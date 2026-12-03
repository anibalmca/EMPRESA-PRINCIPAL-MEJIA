import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/ecosystem';
import { BrandEmblem } from './BrandEmblem';
import { WhatsAppIcon } from './Icons';

export function HeroSection() {
  const [heroImageError, setHeroImageError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-slate-800/80 bg-[#060B14]"
    >
      {/* Subtle Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/[0.04] via-transparent to-[#060B14]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-cyan-400">
              Ingeniería Eléctrica · Arquitectura · Automatización Industrial
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.125rem)] leading-[1.06] font-extrabold tracking-tight text-slate-50 text-balance">
              MCOA SAC
            </h1>

            <p className="mt-2 font-display text-xl font-semibold tracking-tight text-amber-400 sm:text-2xl">
              Electricidad Industrial
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Soluciones digitales, cálculo normativo, simulación 3D y herramientas
              técnicas para la nueva generación de ingenieros, arquitectos y
              técnicos.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#aplicaciones"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <span>Explorar Aplicaciones</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md border border-cyan-500/40 bg-slate-900/75 px-6 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-slate-800/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <WhatsAppIcon className="h-4 w-4 text-cyan-400" />
                <span>Contactar por WhatsApp</span>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-800/80 pt-6 text-xs font-medium text-slate-400 sm:text-sm">
              <span>Normativa RNE / CNE</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>Simulación Fotométrica 3D</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>Esquemas de Control y Fuerza</span>
            </div>
          </motion.div>

          {/* Right Column: Visual Stage & Official Logo Slot */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-5"
          >
            <div className="relative flex min-h-[340px] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-[#0B1324] p-6 sm:p-8 lg:min-h-[430px]">
              {!heroImageError ? (
                <img
                  src="/src/assets/images/hero_industrial_electrical_1796326607569.jpg"
                  alt="Sala técnica de control eléctrico industrial e iluminación arquitectónica"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageError(true)}
                  className="absolute inset-0 h-full w-full object-cover opacity-55"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="blueprint-grid-fine absolute inset-0 bg-gradient-to-br from-[#0B1528] via-[#0E1B33] to-[#060B14]"
                />
              )}

              {/* Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060B14]/90 via-[#060B14]/55 to-[#060B14]/45"
              />

              {/* Dedicated Brand Emblem Container */}
              <BrandEmblem className="relative z-10 w-full max-w-xs shadow-2xl shadow-black/50" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
