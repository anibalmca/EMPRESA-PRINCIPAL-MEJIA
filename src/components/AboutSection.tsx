import { motion } from 'motion/react';
import { Box, Cpu, DraftingCompass, Scale } from 'lucide-react';
import { TECHNICAL_PILLARS, type TechnicalPillar } from '../data/ecosystem';

function PillarIcon({ iconKey }: { iconKey: TechnicalPillar['iconKey'] }) {
  const iconClass = 'h-5 w-5 text-cyan-400';
  switch (iconKey) {
    case 'standards':
      return <Scale className={iconClass} aria-hidden="true" />;
    case 'simulation':
      return <Box className={iconClass} aria-hidden="true" />;
    case 'automation':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'cad':
      return <DraftingCompass className={iconClass} aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section
      id="quienes-somos"
      className="relative border-b border-slate-800/80 bg-[#080F1C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-amber-400">
              Propósito y Enfoque Técnico
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl">
              Quiénes Somos
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-slate-300 sm:text-[17px]">
              Somos una empresa dedicada a impulsar y apoyar a estudiantes y
              profesionales de instituciones técnicas y universitarias del país
              —como SENATI, UCV, entre otras— en sus carreras de Electricidad
              Industrial, Ingeniería y Arquitectura. Desarrollamos un ecosistema
              integral de herramientas digitales enfocadas en instalaciones
              eléctricas, construcción, normativa vigente, memoria de cálculo,
              esquemas unifilares, AutoCAD, inversión de giro, automatización
              industrial, diagramas de control y fuerza, y material visual de
              referencia para facilitar el aprendizaje práctico y la ejecución
              de proyectos.
            </p>
          </div>
        </motion.div>

        {/* 4 Pilares Técnicos */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECHNICAL_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0C1526] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/45 hover:bg-[#0F1B30]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#070D19] transition-colors group-hover:border-cyan-500/50">
                    <PillarIcon iconKey={pillar.iconKey} />
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                    {pillar.index}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-slate-100">
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
