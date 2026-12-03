import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/ecosystem';
import { WhatsAppIcon } from './Icons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = CONTACT_INFO.email;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contacto"
      className="relative bg-[#080F1C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-amber-400">
            Canales de Atención
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl">
            Contáctanos
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            ¿Tienes dudas sobre nuestras herramientas, proyectos eléctricos o
            deseas colaborar? Comunícate directamente con nosotros.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: WhatsApp Directo */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0C1526] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/45"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <WhatsAppIcon className="h-5 w-5" />
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-slate-50">
                WhatsApp Directo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Conversa directamente con nuestro equipo sobre asesoría técnica,
                consultas académicas o soporte de nuestras aplicaciones.
              </p>
            </div>

            <div className="mt-7">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Escríbenos por WhatsApp</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Card 2: Correo Electrónico + Copiar al portapapeles */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0C1526] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/45"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-slate-50">
                Correo Electrónico
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Envíanos tus requerimientos de proyectos, propuestas de
                colaboración institucional o consultas técnicas.
              </p>

              <p className="mt-4 font-mono text-sm font-medium break-all text-cyan-300">
                {CONTACT_INFO.email}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-cyan-500/40 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-100 whitespace-nowrap transition-colors duration-150 hover:border-cyan-400 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Enviar Correo</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  copied
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-600 hover:text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>¡Correo copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span>Copiar correo</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
